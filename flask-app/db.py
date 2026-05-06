import os
import pymysql


def get_db_config():
    return {
        "host": os.environ.get("MYSQL_HOST", "localhost"),
        "port": int(os.environ.get("MYSQL_PORT", "3306")),
        "user": os.environ.get("MYSQL_USER", "root"),
        "password": os.environ.get("MYSQL_PASSWORD", ""),
        "database": os.environ.get("MYSQL_DB", "portfolio_db"),
        "autocommit": True,
        "cursorclass": pymysql.cursors.DictCursor,
    }


def get_connection(with_database=True):
    cfg = get_db_config()
    if not with_database:
        cfg.pop("database", None)
        cfg.pop("cursorclass", None)
    return pymysql.connect(**cfg)


def fetch_all(query, params=None):
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute(query, params or ())
        return cur.fetchall()
    finally:
        try:
            cur.close()
        except Exception:
            pass
        conn.close()


def fetch_one(query, params=None):
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute(query, params or ())
        return cur.fetchone()
    finally:
        try:
            cur.close()
        except Exception:
            pass
        conn.close()


def execute(query, params=None):
    conn = get_connection()
    try:
        cur = conn.cursor()
        cur.execute(query, params or ())
    finally:
        try:
            cur.close()
        except Exception:
            pass
        conn.close()
