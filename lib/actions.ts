"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, destroySession, safeEq } from "./session";

const MAX_TRIES = 3;
const LOCK_MS = 15 * 60 * 1000;
// In-memory per instance serverless: pembatas sederhana, bukan jaminan global.
const fails = new Map<string, { n: number; until: number }>();

export async function login(_: string | null, form: FormData) {
  const u = String(form.get("username") ?? "");
  const p = String(form.get("password") ?? "");
  const U = process.env.ADMIN_USER, P = process.env.ADMIN_PASSWORD;
  if (!U || !P || !process.env.SESSION_SECRET) return "Server belum dikonfigurasi.";

  const ip = ((await headers()).get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  const rec = fails.get(ip);
  if (rec && rec.until > Date.now()) {
    return `Terlalu banyak percobaan. Coba lagi dalam ${Math.ceil((rec.until - Date.now()) / 60000)} menit.`;
  }

  await new Promise((r) => setTimeout(r, 600));
  if (!(safeEq(u, U) && safeEq(p, P))) {
    const n = (rec && rec.until === 0 ? rec.n : 0) + 1;
    fails.set(ip, { n, until: n >= MAX_TRIES ? Date.now() + LOCK_MS : 0 });
    if (n >= MAX_TRIES) fails.set(ip, { n: 0, until: Date.now() + LOCK_MS });
    return n >= MAX_TRIES
      ? "Terlalu banyak percobaan. Coba lagi dalam 15 menit."
      : `Username atau password salah. Sisa percobaan: ${MAX_TRIES - n}.`;
  }
  fails.delete(ip);
  await createSession();
  redirect("/");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}
