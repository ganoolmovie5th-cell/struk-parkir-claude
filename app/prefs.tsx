"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Lang, Theme } from "@/lib/i18n";

const set = (k: string, v: string) => {
  document.cookie = `${k}=${v}; path=/; max-age=31536000; samesite=lax`;
};

export default function Prefs({ lang, theme, label, toLight, toDark }: { lang: Lang; theme: Theme; label: string; toLight: string; toDark: string }) {
  const router = useRouter();
  const [th, setTh] = useState(theme);

  const pickLang = (l: Lang) => {
    if (l === lang) return;
    set("lang", l);
    router.refresh();
  };
  const toggle = () => {
    const n: Theme = th === "dark" ? "light" : "dark";
    set("theme", n);
    document.documentElement.dataset.theme = n;
    setTh(n);
  };

  return (
    <div className="prefs no-print">
      <div role="group" aria-label={label} className="seg">
        {(["id", "en"] as Lang[]).map((l) => (
          <button key={l} onClick={() => pickLang(l)} aria-pressed={lang === l} className={lang === l ? "on" : ""}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <button className="seg-btn" onClick={toggle} aria-label={th === "dark" ? toLight : toDark} title={th === "dark" ? toLight : toDark}>
        {th === "dark" ? (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        )}
      </button>
    </div>
  );
}
