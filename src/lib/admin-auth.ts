import "server-only";
import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
export const sessionCookie = "bedanie_admin";
const duration = 60 * 60 * 8;
function secret() {
  const key = process.env.ADMIN_SESSION_SECRET;
  if (!key || key.length < 32) throw new Error("ADMIN_NOT_CONFIGURED");
  return key + "|" + (process.env.ADMIN_PASSWORD || "");
}
function signature(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}
export function credentialsMatch(username: string, password: string) {
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD)
    throw new Error("ADMIN_NOT_CONFIGURED");
  const equal = (a: string, b: string) =>
    timingSafeEqual(
      createHash("sha256").update(a).digest(),
      createHash("sha256").update(b).digest(),
    );
  return (
    equal(username, process.env.ADMIN_USERNAME) &&
    equal(password, process.env.ADMIN_PASSWORD)
  );
}
export function makeSession() {
  const payload = Buffer.from(
    JSON.stringify({
      user: process.env.ADMIN_USERNAME,
      exp: Date.now() + duration * 1000,
      nonce: randomBytes(16).toString("hex"),
    }),
  ).toString("base64url");
  return payload + "." + signature(payload);
}
export function validSession(token: string | undefined) {
  if (!token || token.length > 1500) return false;
  try {
    const [payload, signed, ...extra] = token.split(".");
    if (!payload || !signed || extra.length) return false;
    const expected = Buffer.from(signature(payload));
    const actual = Buffer.from(signed);
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected))
      return false;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return (
      data.user === process.env.ADMIN_USERNAME &&
      Number.isFinite(data.exp) &&
      data.exp > Date.now()
    );
  } catch {
    return false;
  }
}
export async function isAdmin() {
  return validSession((await cookies()).get(sessionCookie)?.value);
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const supplied = new URL(origin);
    const target = new URL(request.url);
    const host = request.headers.get("host") || target.host;
    const protocol =
      request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
      target.protocol.replace(":", "");
    return (
      supplied.host.toLowerCase() === host.toLowerCase() &&
      supplied.protocol === protocol + ":"
    );
  } catch {
    return false;
  }
}
export const cookieAge = duration;
export function attemptKey(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  return createHash("sha256")
    .update(ip + "|" + (process.env.ADMIN_SESSION_SECRET || ""))
    .digest("hex");
}
