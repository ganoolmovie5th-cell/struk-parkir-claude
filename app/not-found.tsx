import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  description: "Halaman yang Anda cari tidak ada atau sudah dipindahkan.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="login">
      <div className="card" style={{ textAlign: "center" }}>
        <div className="brand" style={{ justifyContent: "center" }}><i aria-hidden>P</i> Struk Parkir</div>
        <h1 style={{ fontSize: 56 }}>404</h1>
        <p className="sub">Halaman tidak ditemukan. Mungkin tiketnya sudah keluar gerbang.</p>
        <Link className="btn" href="/">Kembali ke beranda</Link>
      </div>
    </main>
  );
}
