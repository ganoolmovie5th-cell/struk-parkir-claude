import { cookies } from "next/headers";

export type Lang = "id" | "en";
export type Theme = "dark" | "light";

export async function getLang(): Promise<Lang> {
  return (await cookies()).get("lang")?.value === "en" ? "en" : "id";
}
export async function getTheme(): Promise<Theme> {
  return (await cookies()).get("theme")?.value === "light" ? "light" : "dark";
}

const id = {
  brand: "Struk Parkir",
  logout: "Keluar",
  privacy: "Kebijakan Privasi",
  back: "Kembali",
  prefs: { lang: "Bahasa", toLight: "Ganti ke mode terang", toDark: "Ganti ke mode gelap" },
  login: {
    metaTitle: "Masuk",
    metaDesc: "Masuk ke sistem internal Struk Parkir untuk operator.",
    title: "Masuk",
    sub: "Khusus operator. Masukkan akun administrator.",
    username: "Username",
    password: "Password",
    submit: "Masuk",
    submitting: "Masuk...",
    show: "Tampilkan password",
    hide: "Sembunyikan password",
    notConfigured: "Server belum dikonfigurasi.",
    wrong: (left: number) => `Username atau password salah. Sisa percobaan: ${left}.`,
    locked: (min: number) => `Terlalu banyak percobaan. Coba lagi dalam ${min} menit.`,
  },
  app: {
    metaTitle: "Cetak Struk Parkir",
    metaDesc: "Isi lokasi, jam masuk dan keluar. Durasi dan biaya parkir mobil dihitung otomatis, lalu cetak struk 58 mm.",
    heading: "Data struk",
    location: "Lokasi parkir",
    ticket: "Kode tiket",
    inGate: "Gate masuk",
    inDate: "Tanggal masuk (In)",
    inTime: "Jam masuk (HH:MM:SS)",
    outDate: "Tanggal keluar",
    outTime: "Jam keluar (HH:MM:SS)",
    outGate: "Gate keluar",
    duration: "Durasi (otomatis)",
    fee: "Biaya parkir (otomatis)",
    balance: "Tapcash balance (Rp)",
    cardNo: "Tapcash CardNo",
    tid: "Tapcash TID",
    outBeforeIn: "Waktu keluar harus setelah waktu masuk.",
    invalidTime: "Isi tanggal dan jam yang valid (format jam HH:MM:SS, 24 jam).",
    preview: "Pratinjau & cetak",
    hint: "Tarif mobil: Rp 5.000 jam pertama, tambah Rp 4.000 untuk tiap jam berikutnya. Ukuran cetak 58 mm.",
    modal: "Pratinjau struk",
    zoom: "Zoom",
    zoomOut: "Perkecil",
    zoomIn: "Perbesar",
    print: "Cetak",
    close: "Tutup",
  },
  nf: {
    metaTitle: "Halaman Tidak Ditemukan",
    metaDesc: "Halaman yang Anda cari tidak ada atau sudah dipindahkan.",
    text: "Halaman tidak ditemukan. Mungkin tiketnya sudah keluar gerbang.",
    home: "Kembali ke beranda",
  },
  pv: {
    metaTitle: "Kebijakan Privasi",
    metaDesc: "Data apa yang dikumpulkan situs Struk Parkir, bagaimana dipakai, dan pihak ketiga yang terlibat.",
    updated: "Terakhir diperbarui: 5 Desember 2026.",
    s: [
      ["Data yang kami simpan", "Situs ini adalah sistem internal operator. Data yang Anda isi di formulir (lokasi, jam, nomor kartu, saldo, TID) hanya diproses di browser Anda untuk membuat struk. Data itu tidak dikirim ke server dan tidak disimpan di basis data."],
      ["Cookie", "Setelah login, kami memasang cookie sesi (sp_session) yang bersifat httpOnly dan berlaku 12 jam, hanya untuk menjaga status login. Kami juga menyimpan pilihan bahasa dan tema Anda (lang, theme) selama 1 tahun. Kami tidak memakai cookie iklan. Vercel Web Analytics tidak memasang cookie, tetapi tag yang dimuat lewat Google Tag Manager (lihat bagian Pihak ketiga) dapat memasang cookie sendiri."],
      ["Pihak ketiga", "Situs dihosting di Vercel, yang dapat mencatat log akses standar (alamat IP, waktu, halaman) untuk keperluan operasional. Kami memakai Vercel Web Analytics untuk menghitung kunjungan halaman. Layanan ini mencatat alamat halaman, perujuk, jenis browser dan perangkat, serta negara asal kunjungan, tanpa cookie dan tanpa melacak Anda antar situs. Data formulir struk tidak ikut dikirim. Di halaman login, kebijakan privasi, dan 404 kami juga memasang Google Tag Manager (Google). Layanan ini memuat tag pihak ketiga yang dapat mengirim data kunjungan (alamat IP, halaman, perangkat) ke penyedia tag tersebut. Google Tag Manager tidak dimuat di halaman pembuatan struk setelah login, sehingga isi formulir tidak dikirim ke Google."],
      ["Hak Anda", "Karena formulir tidak disimpan, menutup atau memuat ulang halaman menghapus datanya. Untuk pertanyaan lain, hubungi administrator sistem."],
    ],
  },
  siteDesc: "Sistem internal operator untuk membuat dan mencetak struk parkir mobil dengan durasi dan biaya otomatis.",
  ogDesc: "Buat dan cetak struk parkir mobil dengan durasi dan biaya otomatis.",
};

export type Dict = typeof id;

const en: Dict = {
  brand: "Parking Receipt",
  logout: "Log out",
  privacy: "Privacy Policy",
  back: "Back",
  prefs: { lang: "Language", toLight: "Switch to light mode", toDark: "Switch to dark mode" },
  login: {
    metaTitle: "Log in",
    metaDesc: "Log in to the internal Parking Receipt system for operators.",
    title: "Log in",
    sub: "Operators only. Enter the administrator account.",
    username: "Username",
    password: "Password",
    submit: "Log in",
    submitting: "Logging in...",
    show: "Show password",
    hide: "Hide password",
    notConfigured: "Server is not configured.",
    wrong: (left: number) => `Wrong username or password. Attempts left: ${left}.`,
    locked: (min: number) => `Too many attempts. Try again in ${min} minutes.`,
  },
  app: {
    metaTitle: "Print Parking Receipt",
    metaDesc: "Enter the location, entry and exit time. Duration and car parking fee are calculated automatically, then print a 58 mm receipt.",
    heading: "Receipt data",
    location: "Parking location",
    ticket: "Ticket code",
    inGate: "Entry gate",
    inDate: "Entry date (In)",
    inTime: "Entry time (HH:MM:SS)",
    outDate: "Exit date",
    outTime: "Exit time (HH:MM:SS)",
    outGate: "Exit gate",
    duration: "Duration (auto)",
    fee: "Parking fee (auto)",
    balance: "Tapcash balance (Rp)",
    cardNo: "Tapcash CardNo",
    tid: "Tapcash TID",
    outBeforeIn: "Exit time must be after entry time.",
    invalidTime: "Enter a valid date and time (time format HH:MM:SS, 24-hour).",
    preview: "Preview & print",
    hint: "Car rate: Rp 5,000 for the first hour, plus Rp 4,000 for each additional hour. Print size 58 mm.",
    modal: "Receipt preview",
    zoom: "Zoom",
    zoomOut: "Zoom out",
    zoomIn: "Zoom in",
    print: "Print",
    close: "Close",
  },
  nf: {
    metaTitle: "Page Not Found",
    metaDesc: "The page you are looking for does not exist or has been moved.",
    text: "Page not found. Maybe the ticket already left the gate.",
    home: "Back to home",
  },
  pv: {
    metaTitle: "Privacy Policy",
    metaDesc: "What data the Parking Receipt site collects, how it is used, and which third parties are involved.",
    updated: "Last updated: December 5, 2026.",
    s: [
      ["Data we store", "This site is an internal operator system. The data you enter in the form (location, times, card number, balance, TID) is processed only in your browser to build the receipt. It is not sent to the server and not stored in a database."],
      ["Cookies", "After login we set a session cookie (sp_session) that is httpOnly and lasts 12 hours, used only to keep you logged in. We also store your language and theme choice (lang, theme) for 1 year. We use no advertising cookies. Vercel Web Analytics sets no cookies, but tags loaded through Google Tag Manager (see Third parties) may set their own cookies."],
      ["Third parties", "The site is hosted on Vercel, which may keep standard access logs (IP address, time, page) for operations. We use Vercel Web Analytics to count page visits. It records the page address, referrer, browser and device type, and country of the visit, without cookies and without tracking you across sites. Receipt form data is not sent. On the login, privacy policy, and 404 pages we also install Google Tag Manager (Google). It loads third-party tags that may send visit data (IP address, page, device) to the tag providers. Google Tag Manager is not loaded on the receipt page after login, so the form contents are never sent to Google."],
      ["Your rights", "Because the form is not stored, closing or reloading the page erases its data. For other questions, contact the system administrator."],
    ],
  },
  siteDesc: "Internal operator system to create and print car parking receipts with automatic duration and fee.",
  ogDesc: "Create and print car parking receipts with automatic duration and fee.",
};

export const dicts = { id, en };
export const getDict = async () => dicts[await getLang()];
