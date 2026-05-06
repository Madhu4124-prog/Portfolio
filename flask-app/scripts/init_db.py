import os
from pathlib import Path

import pymysql
from dotenv import load_dotenv

load_dotenv()


def main():
    host = os.environ.get("MYSQL_HOST", "localhost")
    port = int(os.environ.get("MYSQL_PORT", "3306"))
    user = os.environ.get("MYSQL_USER", "root")
    password = os.environ.get("MYSQL_PASSWORD", "")

    sql_path = Path(__file__).resolve().parents[1] / "database" / "init.sql"
    sql_text = sql_path.read_text(encoding="utf-8")

    try:
        conn = pymysql.connect(host=host, port=port, user=user, password=password, autocommit=True)
    except pymysql.err.OperationalError as e:
        raise SystemExit(
            f"Could not connect to MySQL at {host}:{port}. "
            "Make sure MySQL is installed and running, then verify MYSQL_HOST/MYSQL_PORT/MYSQL_USER/MYSQL_PASSWORD in .env.\n"
            f"Original error: {e}"
        )
    try:
        cur = conn.cursor()
        # MySQL init scripts are easiest to run statement-by-statement.
        statements = [s.strip() for s in sql_text.split(";") if s.strip()]
        for stmt in statements:
            cur.execute(stmt)
        cur.close()
    finally:
        conn.close()

    print("Database initialized successfully.")


if __name__ == "__main__":
    main()

