import { test, expect } from "bun:test";
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";

test("candidate status rule accepts Cancelled and preserves existing statuses", async () => {
  const db = new PGlite();
  await db.exec(`
    CREATE TABLE public.candidates (
      id integer PRIMARY KEY,
      status text NOT NULL DEFAULT 'Available',
      CONSTRAINT candidates_status_check CHECK (status IN ('Available', 'Reserved', 'Deployed'))
    );
    INSERT INTO public.candidates (id, status)
    VALUES (1, 'Available'), (2, 'Reserved'), (3, 'Deployed');
  `);

  await db.exec(readFileSync("drizzle/migrations/0027_allow_cancelled_candidate_status.sql", "utf8"));
  await db.query("INSERT INTO public.candidates (id, status) VALUES (4, 'Cancelled')");

  const { rows } = await db.query("SELECT status FROM public.candidates ORDER BY id");
  expect(rows).toEqual([
    { status: "Available" },
    { status: "Reserved" },
    { status: "Deployed" },
    { status: "Cancelled" },
  ]);
  await expect(db.query("INSERT INTO public.candidates (id, status) VALUES (5, 'Unknown')")).rejects.toThrow();
  await db.close();
});
