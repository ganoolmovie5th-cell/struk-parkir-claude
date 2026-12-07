import type { Metadata } from "next";
import Link from "next/link";
import Gtm from "@/app/gtm";
import { getDict } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.pv.metaTitle, description: t.pv.metaDesc, alternates: { canonical: "/privacy" } };
}

export default async function Privacy() {
  const t = await getDict();
  return (
    <main className="wrap prose">
      <p><Link href="/login">&larr; {t.back}</Link></p>
      <h1>{t.privacy}</h1>
      <p>{t.pv.updated}</p>
      {t.pv.s.map(([h, p]) => (
        <section key={h}>
          <h2>{h}</h2>
          <p>{p}</p>
        </section>
      ))}
      <Gtm />
    </main>
  );
}
