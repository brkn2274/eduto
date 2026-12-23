"""Eduto API — consultation requests from the landing page.

Endpoints
  GET  /api/health          health check
  POST /api/leads           form submissions from the landing page
  GET  /api/leads           list submissions (needs the X-Admin-Token header, ?format=csv for CSV)
  DELETE /api/leads/{id}    delete one submission, e.g. for a KVKK request (X-Admin-Token)

Optional new-lead notifications on Telegram: set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.

In production (`npm run build && npm start`) it also serves frontend/dist.
"""

from __future__ import annotations

import base64
import csv
import hashlib
import io
import json
import logging
import os
import re
import time
import urllib.request
from collections import defaultdict, deque
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal

from fastapi import BackgroundTasks, FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, ConfigDict, Field, field_validator

from . import db

log = logging.getLogger("eduto")
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")

ROOT = Path(__file__).resolve().parents[2]
DIST = ROOT / "frontend" / "dist"
ADMIN_TOKEN = os.environ.get("ADMIN_TOKEN", "").strip()
ALLOWED_ORIGINS = [o.strip() for o in os.environ.get("ALLOWED_ORIGINS", "").split(",") if o.strip()]
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
TELEGRAM_CHAT_ID = os.environ.get("TELEGRAM_CHAT_ID", "").strip()

LEVEL_LABELS = {"lisans": "Lisans", "yuksek-lisans": "Yüksek lisans", "henuz-karar-vermedim": "Karar vermedi"}

@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    # The site must open even when the database is down: Supabase pauses free projects after a quiet week, and
    # Render starts this server again after every sleep. The connection is tried again with every request.
    try:
        db.init()
    except db.Unavailable as exc:
        log.error("Database is not available, applications cannot be saved: %s", exc)
    # Which storage is in use (never the address or password): "postgres" once DATABASE_URL is set.
    print(f"[eduto] başvurular: {'Supabase / PostgreSQL' if db.backend() == 'postgres' else 'SQLite dosyası'}", flush=True)
    yield


app = FastAPI(
    title="Eduto API",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/api/docs",
    redoc_url=None,
    openapi_url="/api/openapi.json",
)

def _inline_script_hashes() -> str:
    """CSP hashes of the small inline scripts in the built pages (e.g. the "js" class switch, the /yonetim script).

    Computed from the files actually served, so editing a page never breaks it. JSON-LD blocks are data, not code.
    """
    hashes: set[str] = set()
    if DIST.is_dir():
        for page in DIST.glob("*.html"):
            for body in re.findall(r"<script>([\s\S]*?)</script>", page.read_text(encoding="utf-8")):
                hashes.add("'sha256-" + base64.b64encode(hashlib.sha256(body.encode()).digest()).decode() + "'")
    return " ".join(sorted(hashes))


# Content Security Policy for the pages: everything comes from this server; nothing can be framed or injected.
# (Not sent on /api/, so the Swagger page at /api/docs can load its files.)
CSP = "; ".join(
    [
        "default-src 'self'",
        f"script-src 'self' {_inline_script_hashes()}".strip(),
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
    ]
)


@app.middleware("http")
async def _headers(request: Request, call_next):  # type: ignore[no-untyped-def]
    response = await call_next(request)
    h = response.headers
    h.setdefault("X-Content-Type-Options", "nosniff")
    h.setdefault("X-Frame-Options", "DENY")
    h.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    h.setdefault("Permissions-Policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()")
    if request.url.scheme == "https":
        h.setdefault("Strict-Transport-Security", "max-age=31536000")
    path = request.url.path
    if not path.startswith("/api/") and response.headers.get("content-type", "").startswith("text/html"):
        h.setdefault("Content-Security-Policy", CSP)
    if path.startswith("/assets/"):  # file names carry a content hash
        h["Cache-Control"] = "public, max-age=31536000, immutable"
    elif path.startswith("/images/") or path.startswith("/brand/"):
        h["Cache-Control"] = "public, max-age=604800"
    elif not path.startswith("/api/"):
        h["Cache-Control"] = "no-cache"
    return response


if ALLOWED_ORIGINS:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=ALLOWED_ORIGINS,
        allow_methods=["GET", "POST"],
        allow_headers=["Content-Type", "X-Admin-Token"],
    )


# ---------------------------------------------------------------- models


class LeadIn(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    name: str = Field(min_length=2, max_length=120)
    email: str = Field(min_length=5, max_length=160)
    phone: str = Field(default="", max_length=40)
    level: Literal["lisans", "yuksek-lisans", "henuz-karar-vermedim"]
    field: str = Field(default="", max_length=160)
    term: str = Field(default="", max_length=40)
    message: str = Field(default="", max_length=2000)
    stage: str = Field(default="", max_length=60)
    channel: str = Field(default="", max_length=30)
    contact_time: str = Field(default="", max_length=40, alias="contactTime")
    package: str = Field(default="", max_length=80)
    source: str = Field(default="", max_length=60)
    consent: bool
    # Honeypot: real users never see or fill this field.
    website: str = Field(default="", max_length=200)

    @field_validator("name", "email", "phone", "field", "term", "message", "stage", "channel", "contact_time", "package", "source", "website", mode="before")
    @classmethod
    def _strip(cls, v: object) -> object:
        return v.strip() if isinstance(v, str) else v

    @field_validator("email")
    @classmethod
    def _email(cls, v: str) -> str:
        local, _, domain = v.partition("@")
        if not local or "." not in domain or " " in v or domain.startswith(".") or domain.endswith("."):
            raise ValueError("Geçerli bir e-posta adresi girin.")
        return v.lower()

    @field_validator("consent")
    @classmethod
    def _consent(cls, v: bool) -> bool:
        if not v:
            raise ValueError("Devam etmek için aydınlatma metnini onaylamanız gerekir.")
        return v


# ---------------------------------------------------------------- rate limit

_WINDOW = 10 * 60
_MAX_PER_WINDOW = 5
_hits: dict[str, deque[float]] = defaultdict(deque)


def _client_ip(request: Request) -> str:
    return request.client.host if request.client else "unknown"


def _rate_limited(ip: str) -> bool:
    now = time.monotonic()
    q = _hits[ip]
    while q and now - q[0] > _WINDOW:
        q.popleft()
    if len(q) >= _MAX_PER_WINDOW:
        return True
    q.append(now)
    return False


# ---------------------------------------------------------------- notifications


def _notify(lead_id: int, lead: LeadIn) -> None:
    """Send a short Telegram message about a new request. Never raises."""
    if not (TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID):
        return
    lines = [
        f"Yeni ön görüşme talebi #{lead_id}",
        f"{lead.name} · {lead.email}" + (f" · {lead.phone}" if lead.phone else ""),
        " · ".join(x for x in (LEVEL_LABELS.get(lead.level, lead.level), lead.term, lead.field) if x),
    ]
    if lead.stage:
        lines.append(f"Eğitim durumu: {lead.stage}")
    if lead.channel or lead.contact_time:
        lines.append("Ulaşım tercihi: " + " · ".join(x for x in (lead.channel, lead.contact_time) if x))
    if lead.package:
        lines.append(f"Paket: {lead.package}")
    if lead.source:
        lines.append(f"Kaynak: {lead.source}")
    if lead.message:
        lines.append("")
        lines.append(lead.message[:600])
    body = json.dumps({"chat_id": TELEGRAM_CHAT_ID, "text": "\n".join(lines), "disable_web_page_preview": True}).encode()
    req = urllib.request.Request(
        f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage",
        data=body,
        headers={"Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=8):
            pass
    except Exception as exc:  # the request is already saved; a failed ping must not break anything
        log.warning("Telegram notification failed for lead #%s: %s", lead_id, exc)


# ---------------------------------------------------------------- routes


@app.api_route("/api/health", methods=["GET", "HEAD"])
def health() -> dict[str, str]:
    # "storage" shows whether applications go to Supabase ("postgres") or the local file ("sqlite").
    return {"status": "ok", "storage": db.backend()}


_db_check: dict[str, float | bool] = {"at": -1e9, "ok": False}


@app.api_route("/api/health/db", methods=["GET", "HEAD"])
def health_db() -> JSONResponse:
    """Asks the database itself: 200 when it answers, 503 when not. For an uptime monitor (README → Supabase).

    Separate from /api/health on purpose: Render restarts the site when that one fails, which would not help here.
    """
    now = time.monotonic()
    if now - _db_check["at"] > 30:  # public address: at most one question every 30 seconds
        _db_check["at"] = now
        try:
            db.ping()
            _db_check["ok"] = True
        except db.Unavailable as exc:
            log.error("Database check failed: %s", exc)
            _db_check["ok"] = False
    ok = bool(_db_check["ok"])
    return JSONResponse(status_code=200 if ok else 503, content={"database": "ok" if ok else "unavailable", "storage": db.backend()})


@app.post("/api/leads", status_code=201)
def create_lead(lead: LeadIn, request: Request, background: BackgroundTasks) -> dict[str, object]:
    if lead.website:  # bot filled the honeypot: pretend success, store nothing
        return {"ok": True}
    ip = _client_ip(request)
    if _rate_limited(ip):
        raise HTTPException(status_code=429, detail="Çok fazla istek gönderdiniz. Lütfen biraz sonra tekrar deneyin.")
    lead_id = db.insert_lead(lead.model_dump(exclude={"website", "consent"}), ip=ip, user_agent=request.headers.get("user-agent", ""))
    log.info("New lead #%s (%s, %s)", lead_id, lead.level, lead.term or "-")
    background.add_task(_notify, lead_id, lead)
    return {"ok": True, "id": lead_id}


@app.get("/api/leads", response_model=None)
def list_leads(format: Literal["json", "csv"] = "json", x_admin_token: str = Header(default="")) -> Response | dict[str, object]:
    if not ADMIN_TOKEN:
        raise HTTPException(status_code=404)
    if x_admin_token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Yetkisiz.")
    rows = db.list_leads()
    if format == "csv":
        buf = io.StringIO()
        writer = csv.DictWriter(buf, fieldnames=list(rows[0].keys()) if rows else ["id"])
        writer.writeheader()
        writer.writerows(rows)
        return Response(
            content="﻿" + buf.getvalue(),  # BOM so Excel reads Turkish characters correctly
            media_type="text/csv; charset=utf-8",
            headers={"Content-Disposition": 'attachment; filename="eduto-basvurular.csv"'},
        )
    return {"count": len(rows), "items": rows}


@app.delete("/api/leads/{lead_id}")
def delete_lead(lead_id: int, x_admin_token: str = Header(default="")) -> dict[str, object]:
    if not ADMIN_TOKEN:
        raise HTTPException(status_code=404)
    if x_admin_token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Yetkisiz.")
    if not db.delete_lead(lead_id):
        raise HTTPException(status_code=404, detail="Kayıt bulunamadı.")
    log.info("Lead #%s deleted", lead_id)
    return {"ok": True}


@app.exception_handler(db.Unavailable)
async def _db_error(request: Request, exc: db.Unavailable) -> JSONResponse:
    log.error("Request failed, database not available: %s", exc)
    detail = "Talebiniz şu an kaydedilemedi, ama cevaplarınız formda duruyor." if request.method == "POST" else "Veritabanına şu an ulaşılamıyor."
    return JSONResponse(status_code=503, content={"ok": False, "detail": detail})


@app.exception_handler(HTTPException)
async def _http_error(_: Request, exc: HTTPException) -> JSONResponse:
    return JSONResponse(status_code=exc.status_code, content={"ok": False, "detail": exc.detail})


# ---------------------------------------------------------------- frontend (production)

# Short, readable addresses for the stand-alone pages in frontend/public/
PAGE_ALIASES = {"yonetim": "yonetim.html", "kvkk": "kvkk.html", "erisilebilirlik": "erisilebilirlik.html", "rehber": "rehber.html", "planim": "planim.html", "veliler": "veliler.html", "kosullar": "kosullar.html"}

if DIST.is_dir():
    app.mount("/assets", StaticFiles(directory=DIST / "assets"), name="assets")

    # HEAD too: link previews and uptime monitors often check a page with HEAD before (or instead of) GET.
    @app.api_route("/{path:path}", methods=["GET", "HEAD"], include_in_schema=False)
    def spa(path: str) -> FileResponse:
        if path.startswith("api/"):
            raise HTTPException(status_code=404)
        path = PAGE_ALIASES.get(path.strip("/"), path)
        candidate = (DIST / path).resolve()
        if path and candidate.is_file() and DIST.resolve() in candidate.parents:
            return FileResponse(candidate)
        if Path(path).suffix:  # a missing file (e.g. an image not produced yet) is a real 404
            raise HTTPException(status_code=404)
        if path.strip("/") and (DIST / "404.html").is_file():  # one-page site: any other address is unknown
            return FileResponse(DIST / "404.html", status_code=404)
        return FileResponse(DIST / "index.html")
