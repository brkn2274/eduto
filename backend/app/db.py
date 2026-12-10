"""SQLite storage for consultation requests (standard library only)."""

from __future__ import annotations

import os
import sqlite3
from contextlib import closing
from datetime import datetime, timezone
from pathlib import Path

DB_PATH = Path(os.environ.get("DATABASE_PATH", Path(__file__).resolve().parents[1] / "data" / "eduto.db"))

SCHEMA = """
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

COLUMNS = ("name", "email", "phone", "level", "field", "term", "message", "stage", "channel", "contact_time", "package", "source")


def _connect() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init() -> None:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with closing(_connect()) as conn, conn:
        conn.executescript(SCHEMA)
        # Databases created before a column existed get it added in place.
        existing = {row["name"] for row in conn.execute("PRAGMA table_info(leads)")}
        for column in ("stage", "channel", "contact_time", "package", "source"):
            if column not in existing:
                conn.execute(f"ALTER TABLE leads ADD COLUMN {column} TEXT NOT NULL DEFAULT ''")


def insert_lead(data: dict[str, str], *, ip: str, user_agent: str) -> int:
    values = [data.get(c, "") for c in COLUMNS]
    with closing(_connect()) as conn, conn:
        cur = conn.execute(
            f"INSERT INTO leads (created_at, {', '.join(COLUMNS)}, ip, user_agent) VALUES (?, {', '.join('?' * len(COLUMNS))}, ?, ?)",
            [datetime.now(timezone.utc).isoformat(timespec="seconds"), *values, ip, user_agent[:300]],
        )
        return int(cur.lastrowid or 0)


def delete_lead(lead_id: int) -> bool:
    """Remove one request for good (e.g. a KVKK deletion request)."""
    with closing(_connect()) as conn, conn:
        return conn.execute("DELETE FROM leads WHERE id = ?", (lead_id,)).rowcount > 0


def list_leads() -> list[dict[str, object]]:
    with closing(_connect()) as conn:
        rows = conn.execute(
            f"SELECT id, created_at, {', '.join(COLUMNS)} FROM leads ORDER BY id DESC"
        ).fetchall()
    return [dict(r) for r in rows]
