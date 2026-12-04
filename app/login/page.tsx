import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/session";
import LoginForm from "./form";

export const metadata: Metadata = {
  title: "Masuk",
  description: "Masuk ke sistem internal Struk Parkir untuk operator.",
  alternates: { canonical: "/login" },
};

export default async function Login() {
  if (await isLoggedIn()) redirect("/");
  return (
    <main className="login">
      <div className="card">
        <div>
          <div className="brand"><i aria-hidden>P</i> Struk Parkir</div>
          <h1 style={{ marginTop: 18 }}>Masuk</h1>
          <p className="sub">Khusus operator. Masukkan akun administrator.</p>
        </div>
        <LoginForm />
        <p className="hint" style={{ margin: 0 }}><Link href="/privacy">Kebijakan Privasi</Link></p>
      </div>
    </main>
  );
}
