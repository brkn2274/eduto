"""Storage for consultation requests.

Two backends, same table and same functions:

* PostgreSQL (Supabase) when DATABASE_URL is set, e.g. Supabase → Connect → "Session pooler"
  postgresql://postgres.<project>:<password>@aws-0-<region>.pooler.supabase.com:5432/postgres
  The data then survives restarts and can be viewed and edited in Supabase's Table Editor.
* SQLite (standard library, a file under backend/data/) otherwise: fine for development, but on
  Render's free plan the file is wiped on every restart.
"""

from __future__ import annotations

import os
import sqlite3
from collections.abc import Iterator
from contextlib import closing, contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
DB_PATH = Path(os.environ.get("DATABASE_PATH", Path(__file__).resolve().parents[1] / "data" / "eduto.db"))

COLUMNS = ("name", "email", "phone", "level", "field", "term", "message", "stage", "channel", "contact_time", "package", "source")
ADDED_LATER = ("stage", "channel", "contact_time", "package", "source")

SQLITE_SCHEMA = """
CREATE TABLE IF NOT EXISTS leads (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at  TEXT    NOT NULL,
    name        TEXT    NOT NULL,
    email       TEXT    NOT NULL,
    phone       TEXT    NOT NULL DEFAULT '',
    level       TEXT    NOT NULL,
    field       TEXT    NOT NULL DEFAULT '',
    term        TEXT    NOT NULL DEFAULT '',
    message     TEXT    NOT NULL DEFAULT '',
    stage       TEXT    NOT NULL DEFAULT '',
    channel     TEXT    NOT NULL DEFAULT '',
    contact_time TEXT   NOT NULL DEFAULT '',
    package     TEXT    NOT NULL DEFAULT '',
    source      TEXT    NOT NULL DEFAULT '',
    ip          TEXT    NOT NULL DEFAULT '',
    user_agent  TEXT    NOT NULL DEFAULT ''
);
"""

# Same columns. Row Level Security is switched on with no policies: Supabase's public REST API
# (anon / authenticated keys) then cannot read or write the table at all. This server connects as
# the database owner, which RLS does not restrict, so the site and the admin page keep working.
POSTGRES_SCHEMA = """
CREATE TABLE IF NOT EXISTS leads (
    id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    name         TEXT NOT NULL,
    email        TEXT NOT NULL,
    phone        TEXT NOT NULL DEFAULT '',
    level        TEXT NOT NULL,
    field        TEXT NOT NULL DEFAULT '',
    term         TEXT NOT NULL DEFAULT '',
    message      TEXT NOT NULL DEFAULT '',
    stage        TEXT NOT NULL DEFAULT '',
    channel      TEXT NOT NULL DEFAULT '',
    contact_time TEXT NOT NULL DEFAULT '',
    package      TEXT NOT NULL DEFAULT '',
    source       TEXT NOT NULL DEFAULT '',
    ip           TEXT NOT NULL DEFAULT '',
    user_agent   TEXT NOT NULL DEFAULT ''
);
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE leads IS 'Eduto ön görüşme başvuruları (sitedeki form). Kişisel veri: KVKK kapsamında.';
"""


def backend() -> str:
    """'postgres' or 'sqlite', for the health check and the logs (never the address itself)."""
    return "postgres" if DATABASE_URL else "sqlite"


# ---------------------------------------------------------------- connections


class Unavailable(RuntimeError):
    """The database cannot be reached. The message never contains the address or the password."""


_ready = False


@contextmanager
def _pg() -> Iterator[Any]:
    """A connection to PostgreSQL, with the table created on the first successful one."""
    global _ready
    import psycopg

    try:
        with _pg_connect() as conn:
            if not _ready:
                conn.execute(POSTGRES_SCHEMA)
                for column in ADDED_LATER:
                    conn.execute(f"ALTER TABLE leads ADD COLUMN IF NOT EXISTS {column} TEXT NOT NULL DEFAULT ''")
                conn.commit()
                _ready = True
            yield conn
    except psycopg.OperationalError as exc:  # wrong password, paused project, network
        reason = "şifre yanlış" if "password authentication failed" in str(exc) else type(exc).__name__
        raise Unavailable(f"veritabanına bağlanılamadı ({reason})") from None
    except psycopg.ProgrammingError as exc:  # DATABASE_URL is not a valid address: its text may hold the password
        raise Unavailable(f"DATABASE_URL okunamadı ya da sorgu geçersiz ({type(exc).__name__})") from None


def _pg_connect() -> Any:
    import psycopg  # only needed when DATABASE_URL is set
    from psycopg.rows import dict_row

    kwargs: dict[str, Any] = {"row_factory": dict_row, "connect_timeout": 10}
    # Supabase's transaction pooler (port 6543) does not keep prepared statements between requests.
    kwargs["prepare_threshold"] = None
    if "sslmode=" not in DATABASE_URL and "localhost" not in DATABASE_URL and "127.0.0.1" not in DATABASE_URL:
        kwargs["sslmode"] = "require"
    return psycopg.connect(DATABASE_URL, **kwargs)


def _sqlite() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


# ---------------------------------------------------------------- operations


def init() -> None:
    if DATABASE_URL:
        ping()
        return
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with closing(_sqlite()) as conn, conn:
        conn.executescript(SQLITE_SCHEMA)
        # Databases created before a column existed get it added in place.
        existing = {row["name"] for row in conn.execute("PRAGMA table_info(leads)")}
        for column in ADDED_LATER:
            if column not in existing:
                conn.execute(f"ALTER TABLE leads ADD COLUMN {column} TEXT NOT NULL DEFAULT ''")


def ping() -> None:
    """Raise Unavailable when the database does not answer."""
    if DATABASE_URL:
        with _pg() as conn:
            conn.execute("SELECT count(*) FROM leads")
        return
    with closing(_sqlite()) as conn:
        conn.execute("SELECT count(*) FROM leads")


def insert_lead(data: dict[str, str], *, ip: str, user_agent: str) -> int:
    values = [data.get(c, "") for c in COLUMNS]
    now = datetime.now(timezone.utc)
    if DATABASE_URL:
        with _pg() as conn:
            row = conn.execute(
                f"INSERT INTO leads (created_at, {', '.join(COLUMNS)}, ip, user_agent) "
                f"VALUES (%s, {', '.join(['%s'] * len(COLUMNS))}, %s, %s) RETURNING id",
                [now, *values, ip, user_agent[:300]],
            ).fetchone()
            return int(row["id"])
    with closing(_sqlite()) as conn, conn:
        cur = conn.execute(
            f"INSERT INTO leads (created_at, {', '.join(COLUMNS)}, ip, user_agent) VALUES (?, {', '.join('?' * len(COLUMNS))}, ?, ?)",
            [now.isoformat(timespec="seconds"), *values, ip, user_agent[:300]],
        )
        return int(cur.lastrowid or 0)


def delete_lead(lead_id: int) -> bool:
    """Remove one request for good (e.g. a KVKK deletion request)."""
    if DATABASE_URL:
        with _pg() as conn:
            return conn.execute("DELETE FROM leads WHERE id = %s", (lead_id,)).rowcount > 0
    with closing(_sqlite()) as conn, conn:
        return conn.execute("DELETE FROM leads WHERE id = ?", (lead_id,)).rowcount > 0


def list_leads() -> list[dict[str, object]]:
    query = f"SELECT id, created_at, {', '.join(COLUMNS)} FROM leads ORDER BY id DESC"
    if DATABASE_URL:
        with _pg() as conn:
            rows = conn.execute(query).fetchall()
        # Same shape as SQLite: ISO 8601 text in UTC, which the admin page and the CSV expect.
        return [
            {**r, "created_at": r["created_at"].astimezone(timezone.utc).isoformat(timespec="seconds")}
            for r in rows
        ]
    with closing(_sqlite()) as conn:
        rows = conn.execute(query).fetchall()
    return [dict(r) for r in rows]
