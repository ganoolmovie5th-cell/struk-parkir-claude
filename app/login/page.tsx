import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getDict } from "@/lib/i18n";
import { isLoggedIn } from "@/lib/session";
import LoginForm from "./form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.login.metaTitle, description: t.login.metaDesc, alternates: { canonical: "/login" } };
}

export default async function Login() {
  if (await isLoggedIn()) redirect("/");
  const t = await getDict();
  return (
    <main className="login">
      <div className="card">
        <div>
          <div className="brand"><i aria-hidden>P</i> {t.brand}</div>
          <h1 style={{ marginTop: 18 }}>{t.login.title}</h1>
          <p className="sub">{t.login.sub}</p>
        </div>
        <LoginForm t={{ username: t.login.username, password: t.login.password, submit: t.login.submit, submitting: t.login.submitting, show: t.login.show, hide: t.login.hide }} />
        <p className="hint" style={{ margin: 0 }}><Link href="/privacy">{t.privacy}</Link></p>
      </div>
    </main>
  );
}
