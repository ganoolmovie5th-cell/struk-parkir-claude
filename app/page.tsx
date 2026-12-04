import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/session";
import { logout } from "@/lib/actions";
import Generator from "./generator";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cetak Struk Parkir",
  description: "Isi lokasi, jam masuk dan keluar. Durasi dan biaya parkir mobil dihitung otomatis, lalu cetak struk 58 mm.",
  robots: { index: false, follow: false },
};

export default async function Home() {
  if (!(await isLoggedIn())) redirect("/login");
  return (
    <main className="wrap">
      <header className="top no-print">
        <div className="brand"><i aria-hidden>P</i> Struk Parkir</div>
        <form action={logout}><button className="btn ghost">Keluar</button></form>
      </header>
      <Generator />
      <p className="hint no-print"><Link href="/privacy">Kebijakan Privasi</Link></p>
    </main>
  );
}
