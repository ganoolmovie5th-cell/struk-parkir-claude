"use client";
import { useActionState } from "react";
import { login } from "@/lib/actions";

export default function LoginForm() {
  const [err, action, pending] = useActionState(login, null);
  return (
    <form action={action} style={{ display: "grid", gap: 14 }}>
      <label>Username
        <input name="username" autoComplete="username" required autoFocus />
      </label>
      <label>Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <p className="err" role="alert">{err}</p>
      <button className="btn" disabled={pending}>
        {pending && <span className="spin" aria-hidden />}{pending ? "Masuk..." : "Masuk"}
      </button>
    </form>
  );
}
