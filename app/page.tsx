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
        <div className="brand"><i aria-hidden>P</i> {t.brand}</div>
        <form action={logout}><button className="btn ghost">{t.logout}</button></form>
      </header>
      <Generator t={t.app} />
      <p className="hint no-print"><Link href="/privacy">{t.privacy}</Link></p>
    </main>
  );
}
