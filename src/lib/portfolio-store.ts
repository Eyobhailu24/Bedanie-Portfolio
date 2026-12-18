import "server-only";
import { cache } from "react";
import { neon } from "@neondatabase/serverless";
import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import defaults from "./content-defaults.json";
import {
  portfolioSchema,
  type PortfolioContent,
  type ContentSnapshot,
} from "./portfolio-schema";

const initial = () => portfolioSchema.parse(defaults);
let initialization: Promise<void> | undefined;
const dataPath = () =>
  path.resolve(process.env.PORTFOLIO_DATA_DIR || ".data", "content.json");
const database = () => neon(process.env.DATABASE_URL!);
function namespace() {
  const value = process.env.PORTFOLIO_DB_SCHEMA || "bedanie_portfolio";
  if (!/^[a-z][a-z0-9_]*$/.test(value))
    throw new Error("Invalid database namespace.");
  return value;
}
const table = (name: string) => '"' + namespace() + '"."' + name + '"';
async function initialize() {
  if (!process.env.DATABASE_URL) return;
  if (!initialization)
    initialization = (async () => {
      const sql = database();
      await sql.query('CREATE SCHEMA IF NOT EXISTS "' + namespace() + '"');
      await sql.query(
        "CREATE TABLE IF NOT EXISTS " +
          table("content") +
          " (id integer PRIMARY KEY CHECK(id=1), data jsonb NOT NULL, version integer NOT NULL DEFAULT 1, updated_at timestamptz NOT NULL DEFAULT now())",
      );
      await sql.query(
        "CREATE TABLE IF NOT EXISTS " +
          table("history") +
          " (version integer PRIMARY KEY, data jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())",
      );
      await sql.query(
        "CREATE TABLE IF NOT EXISTS " +
          table("assets") +
          " (id text PRIMARY KEY, data text NOT NULL, filename text NOT NULL, mime text NOT NULL)",
      );
      await sql.query(
        "CREATE TABLE IF NOT EXISTS " +
          table("login_attempts") +
          " (key text PRIMARY KEY, attempts integer NOT NULL DEFAULT 1, expires_at timestamptz NOT NULL)",
      );
      await sql.query(
        "INSERT INTO " +
          table("content") +
          " (id,data) VALUES (1,$1::jsonb) ON CONFLICT (id) DO NOTHING",
        [JSON.stringify(initial())],
      );
    })().catch((error) => {
      initialization = undefined;
      throw error;
    });
  return initialization;
}
function normalize(data: PortfolioContent) {
  return portfolioSchema.parse({
    ...defaults,
    ...data,
    copy: Object.fromEntries(
      Object.entries(defaults.copy).map(([key, value]) => [
        key,
        Object.hasOwn(data.copy, key) ? data.copy[key] : value,
      ]),
    ),
    copyGroups: defaults.copyGroups,
  });
}
async function readSnapshot(): Promise<ContentSnapshot> {
  if (process.env.DATABASE_URL) {
    await initialize();
    const rows = await database().query(
      "SELECT data,version,updated_at FROM " + table("content") + " WHERE id=1",
    );
    return {
      data: normalize(rows[0].data),
      version: rows[0].version,
      updatedAt: new Date(rows[0].updated_at).toISOString(),
      storage: "neon",
    };
  }
  try {
    const saved = JSON.parse(await readFile(dataPath(), "utf8"));
    return { ...saved, data: normalize(saved.data), storage: "local" };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return { data: initial(), version: 0, updatedAt: null, storage: "local" };
  }
}
let writeQueue: Promise<unknown> = Promise.resolve();
export async function publishContent(
  data: PortfolioContent,
  version: number,
): Promise<ContentSnapshot> {
  const valid = portfolioSchema.parse(data);
  if (process.env.DATABASE_URL) {
    await initialize();
    const rows = await database().query(
      "WITH changed AS (UPDATE " +
        table("content") +
        " SET data=$1::jsonb,version=version+1,updated_at=now() WHERE id=1 AND version=$2 RETURNING data,version,updated_at) INSERT INTO " +
        table("history") +
        " (version,data,updated_at) SELECT version,data,updated_at FROM changed RETURNING version,updated_at",
      [JSON.stringify(valid), version],
    );
    if (!rows.length) throw new Error("CONFLICT");
    return {
      data: valid,
      version: rows[0].version,
      updatedAt: new Date(rows[0].updated_at).toISOString(),
      storage: "neon",
    };
  }
  if (process.env.VERCEL) throw new Error("DATABASE_REQUIRED");
  const result = writeQueue.then(async () => {
    const current = await getSnapshot();
    if (current.version !== version) throw new Error("CONFLICT");
    const next: ContentSnapshot = {
      data: valid,
      version: version + 1,
      updatedAt: new Date().toISOString(),
      storage: "local",
    };
    await mkdir(path.dirname(dataPath()), { recursive: true });
    const temporary = dataPath() + "." + randomUUID() + ".tmp";
    await writeFile(temporary, JSON.stringify(next), "utf8");
    await rename(temporary, dataPath());
    return next;
  });
  writeQueue = result.catch(() => {});
  return result;
}
export async function storeCv(asset: {
  data: string;
  filename: string;
  mime: string;
}) {
  if (process.env.DATABASE_URL) {
    await initialize();
    await database().query(
      "INSERT INTO " +
        table("assets") +
        " (id,data,filename,mime) VALUES ($1,$2,$3,$4) ON CONFLICT(id) DO UPDATE SET data=EXCLUDED.data,filename=EXCLUDED.filename,mime=EXCLUDED.mime",
      ["cv", asset.data, asset.filename, asset.mime],
    );
    return;
  }
  if (process.env.VERCEL) throw new Error("DATABASE_REQUIRED");
  await mkdir(path.dirname(dataPath()), { recursive: true });
  await writeFile(
    path.join(path.dirname(dataPath()), "cv.json"),
    JSON.stringify(asset),
  );
}
export async function getCv() {
  if (process.env.DATABASE_URL) {
    await initialize();
    const rows = await database().query(
      "SELECT data,filename,mime FROM " + table("assets") + " WHERE id=$1",
      ["cv"],
    );
    if (rows.length)
      return rows[0] as { data: string; filename: string; mime: string };
  } else {
    try {
      return JSON.parse(
        await readFile(path.join(path.dirname(dataPath()), "cv.json"), "utf8"),
      ) as { data: string; filename: string; mime: string };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }
  return {
    data: (
      await readFile(path.resolve("public/bedanie-bulty-cv.docx"))
    ).toString("base64"),
    filename: "bedanie-bulty-cv.docx",
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  };
}
const attempts = new Map<string, { count: number; until: number }>();
export async function loginAttempt(key: string) {
  if (process.env.DATABASE_URL) {
    await initialize();
    const rows = await database().query(
      "INSERT INTO " +
        table("login_attempts") +
        " (key,attempts,expires_at) VALUES ($1,1,now()+interval '15 minutes') ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN " +
        table("login_attempts") +
        ".expires_at<now() THEN 1 ELSE " +
        table("login_attempts") +
        ".attempts+1 END,expires_at=CASE WHEN " +
        table("login_attempts") +
        ".expires_at<now() THEN now()+interval '15 minutes' ELSE " +
        table("login_attempts") +
        ".expires_at END RETURNING attempts",
      [key],
    );
    return rows[0].attempts <= 10;
  }
  const now = Date.now();
  if (attempts.size > 5000)
    for (const [k, v] of attempts) if (v.until < now) attempts.delete(k);
  const current = attempts.get(key);
  const next =
    current && current.until > now
      ? { count: current.count + 1, until: current.until }
      : { count: 1, until: now + 900000 };
  attempts.set(key, next);
  return next.count <= 10;
}

export const getSnapshot = cache(readSnapshot);
