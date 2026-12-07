"use client";
import { useActionState, useEffect, useState } from "react";
import { login } from "@/lib/actions";

type T = { username: string; password: string; submit: string; submitting: string; show: string; hide: string };

export default function LoginForm({ t }: { t: T }) {
  const [err, action, pending] = useActionState(login, null);
  const [show, setShow] = useState(false);
  const ok = err === "OK";
  useEffect(() => {
    if (ok) window.location.assign("/"); // muat ulang penuh agar GTM tidak terbawa ke halaman struk
  }, [ok]);
  return (
    <form action={action} style={{ display: "grid", gap: 14 }}>
      <label>{t.username}
        <input name="username" autoComplete="username" required autoFocus />
      </label>
      <label>{t.password}
        <span className="pw">
          <input name="password" type={show ? "text" : "password"} autoComplete="current-password" required />
          <button type="button" className="eye" onClick={() => setShow((v) => !v)} aria-label={show ? t.hide : t.show} aria-pressed={show} title={show ? t.hide : t.show}>
            {show ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M17.9 17.9A10.1 10.1 0 0 1 12 20C5 20 1 12 1 12a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M1 1l22 22"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            )}
          </button>
        </span>
      </label>
      <p className="err" role="alert">{ok ? "" : err}</p>
      <button className="btn" disabled={pending || ok}>
        {(pending || ok) && <span className="spin" aria-hidden />}{pending || ok ? t.submitting : t.submit}
      </button>
    </form>
  );
}
