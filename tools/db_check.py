"""Postgres health + bulk-insert test.

Usage (password code mein nahi hai, env se aata hai):
    set DATABASE_URL=postgresql://user:pass@host:5432/db?sslmode=require
    python tools/db_check.py                # 200k rows, phir test table drop
    python tools/db_check.py --rows 1000000 # zyada data
    python tools/db_check.py --keep         # test table drop mat karo

Existing tables ko touch nahi karta: sirf apni `zz_loadtest_<ts>` table banata/hataata hai.
"""
import argparse, io, os, random, string, sys, time

import psycopg

p = argparse.ArgumentParser()
p.add_argument("--rows", type=int, default=200_000)
p.add_argument("--keep", action="store_true")
a = p.parse_args()

url = os.environ.get("DATABASE_URL")
if not url:
    sys.exit("DATABASE_URL env variable set karo")

t0 = time.time()
tbl = f"zz_loadtest_{int(t0)}"


def lap(label, since):
    print(f"  {label}: {time.time() - since:.2f}s")


with psycopg.connect(url, connect_timeout=15) as conn:
    cur = conn.cursor()
    print("== CONNECT ==")
    lap("connect", t0)
    cur.execute("select version(), current_database(), current_user, pg_size_pretty(pg_database_size(current_database()))")
    ver, db, usr, size = cur.fetchone()
    print(f"  {ver}\n  db={db} user={usr} size={size}")

    cur.execute("select count(*) from information_schema.tables where table_schema='public'")
    print(f"  public tables (existing, untouched): {cur.fetchone()[0]}")
    cur.execute("select has_database_privilege(current_database(),'CREATE'), has_schema_privilege('public','CREATE')")
    print("  can create (db, public schema):", cur.fetchone())

    print(f"== CREATE {tbl} ==")
    cur.execute(f"create table {tbl} (id bigserial primary key, name text, email text, amount numeric(12,2), payload jsonb, created_at timestamptz default now())")
    conn.commit()

    print(f"== INSERT {a.rows:,} rows via COPY ==")
    s = time.time()
    rnd = random.Random(1)
    with cur.copy(f"copy {tbl} (name,email,amount,payload) from stdin") as cp:
        for i in range(a.rows):
            n = "".join(rnd.choices(string.ascii_lowercase, k=8))
            cp.write_row((n, f"{n}{i}@test.local", round(rnd.uniform(1, 99999), 2), f'{{"i":{i},"tag":"t{i % 50}"}}'))
    conn.commit()
    el = time.time() - s
    print(f"  {el:.2f}s  ({a.rows / el:,.0f} rows/s)")

    print("== VERIFY / QUERY ==")
    s = time.time()
    cur.execute(f"select count(*), sum(amount), min(created_at), max(created_at) from {tbl}")
    print("  count/sum/min/max:", cur.fetchone())
    lap("aggregate", s)
    s = time.time()
    cur.execute(f"select * from {tbl} where id = %s", (a.rows // 2,))
    print("  pk lookup row:", cur.fetchone() is not None)
    lap("pk lookup", s)
    s = time.time()
    cur.execute(f"select payload->>'tag', count(*) from {tbl} group by 1 order by 2 desc limit 3")
    print("  group by:", cur.fetchall())
    lap("group by", s)
    s = time.time()
    cur.execute(f"create index on {tbl} (email)")
    conn.commit()
    lap("create index", s)
    s = time.time()
    cur.execute(f"select id from {tbl} where email = %s", (f"zzz{a.rows - 1}@test.local",))
    lap("indexed lookup", s)

    cur.execute("select pg_size_pretty(pg_total_relation_size(%s::regclass))", (tbl,))
    print("  test table size:", cur.fetchone()[0])

    if a.keep:
        print(f"== KEPT table {tbl} ==")
    else:
        cur.execute(f"drop table {tbl}")
        conn.commit()
        print(f"== DROPPED {tbl} (cleanup done) ==")

print(f"TOTAL {time.time() - t0:.1f}s  -> DB WORKING")
