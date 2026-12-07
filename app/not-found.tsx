import type { Metadata } from "next";
import Link from "next/link";
import Gtm from "@/app/gtm";
import { getDict } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.nf.metaTitle, description: t.nf.metaDesc, robots: { index: false } };
}

export default async function NotFound() {
  const t = await getDict();
  return (
    <main className="login">
      <div className="card" style={{ textAlign: "center" }}>
        <div className="brand" style={{ justifyContent: "center" }}><i aria-hidden>P</i> {t.brand}</div>
        <h1 style={{ fontSize: 56 }}>404</h1>
        <p className="sub">{t.nf.text}</p>
        <Link className="btn" href="/">{t.nf.home}</Link>
      </div>
      <Gtm />
    </main>
  );
}
