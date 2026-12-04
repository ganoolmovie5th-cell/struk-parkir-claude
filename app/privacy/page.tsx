import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Data apa yang dikumpulkan situs Struk Parkir, bagaimana dipakai, dan pihak ketiga yang terlibat.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <main className="wrap prose">
      <p><Link href="/login">&larr; Kembali</Link></p>
      <h1>Kebijakan Privasi</h1>
      <p>Terakhir diperbarui: 4 Desember 2026.</p>
      <h2>Data yang kami simpan</h2>
      <p>Situs ini adalah sistem internal operator. Data yang Anda isi di formulir (lokasi, jam, nomor kartu, saldo, TID) hanya diproses di browser Anda untuk membuat struk. Data itu tidak dikirim ke server dan tidak disimpan di basis data.</p>
      <h2>Cookie</h2>
      <p>Setelah login, kami memasang satu cookie sesi (<code>sp_session</code>) yang bersifat httpOnly dan berlaku 12 jam. Cookie ini hanya dipakai untuk menjaga status login. Kami tidak memakai cookie iklan dan analitik kami tidak memasang cookie.</p>
      <h2>Pihak ketiga</h2>
      <p>Situs dihosting di Vercel, yang dapat mencatat log akses standar (alamat IP, waktu, halaman) untuk keperluan operasional. Kami memakai Vercel Web Analytics untuk menghitung kunjungan halaman. Layanan ini mencatat alamat halaman, perujuk, jenis browser dan perangkat, serta negara asal kunjungan, tanpa cookie dan tanpa melacak Anda antar situs. Data formulir struk tidak ikut dikirim.</p>
      <h2>Hak Anda</h2>
      <p>Karena formulir tidak disimpan, menutup atau memuat ulang halaman menghapus datanya. Untuk pertanyaan lain, hubungi administrator sistem.</p>
    </main>
  );
}
