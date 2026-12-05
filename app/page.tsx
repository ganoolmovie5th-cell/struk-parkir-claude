import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getDict } from "@/lib/i18n";
import { isLoggedIn } from "@/lib/session";
import { logout } from "@/lib/actions";
import Generator from "./generator";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.app.metaTitle, description: t.app.metaDesc, robots: { index: false, follow: false } };
}

export default async function Home() {
  if (!(await isLoggedIn())) redirect("/login");
  const t = await getDict();
  return (
    <main className="wrap">
      <header className="top no-print">
        <div className="brand"><i aria-hidden>P</i> <span className="bt">{t.brand}</span></div>
        <form action={logout}><button className="btn ghost" aria-label={t.logout} title={t.logout}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
            <span className="lbl">{t.logout}</span>
          </button></form>
      </header>
      <Generator t={t.app} />
      <p className="hint no-print"><Link href="/privacy">{t.privacy}</Link></p>
    </main>
  );
}
