"use client";
import { useActionState } from "react";
import { login } from "@/lib/actions";

type T = { username: string; password: string; submit: string; submitting: string };

export default function LoginForm({ t }: { t: T }) {
  const [err, action, pending] = useActionState(login, null);
  return (
    <form action={action} style={{ display: "grid", gap: 14 }}>
      <label>{t.username}
        <input name="username" autoComplete="username" required autoFocus />
      </label>
      <label>{t.password}
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <p className="err" role="alert">{err}</p>
      <button className="btn" disabled={pending}>
        {pending && <span className="spin" aria-hidden />}{pending ? t.submitting : t.submit}
      </button>
    </form>
  );
}
