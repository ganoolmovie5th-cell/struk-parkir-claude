import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const NAME = "sp_session";
const TTL = 60 * 60 * 12; // 12 jam

const sign = (v: string) =>
  createHmac("sha256", process.env.SESSION_SECRET ?? "").update(v).digest("hex");

export const safeEq = (a: string, b: string) => {
  const x = createHmac("sha256", "k").update(a).digest();
  const y = createHmac("sha256", "k").update(b).digest();
  return timingSafeEqual(x, y);
};

export async function createSession() {
  const exp = String(Math.floor(Date.now() / 1000) + TTL);
  (await cookies()).set(NAME, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TTL,
  });
}

export async function destroySession() {
  (await cookies()).delete(NAME);
}

export async function isLoggedIn() {
  if (!process.env.SESSION_SECRET) return false;
  const v = (await cookies()).get(NAME)?.value;
  if (!v) return false;
  const [exp, sig] = v.split(".");
  if (!exp || !sig || !safeEq(sig, sign(exp))) return false;
  return Number(exp) > Date.now() / 1000;
}
