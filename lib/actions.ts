"use server";
import { redirect } from "next/navigation";
import { createSession, destroySession, safeEq } from "./session";

export async function login(_: string | null, form: FormData) {
  const u = String(form.get("username") ?? "");
  const p = String(form.get("password") ?? "");
  const U = process.env.ADMIN_USER, P = process.env.ADMIN_PASSWORD;
  await new Promise((r) => setTimeout(r, 600)); // redam brute force
  if (!U || !P || !process.env.SESSION_SECRET) return "Server belum dikonfigurasi.";
  if (!(safeEq(u, U) && safeEq(p, P))) return "Username atau password salah.";
  await createSession();
  redirect("/");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}
