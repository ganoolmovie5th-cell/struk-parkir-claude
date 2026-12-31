# Struk Parkir

Sistem internal operator untuk membuat dan mencetak struk parkir mobil (58 mm). Next.js, deploy di Vercel.

Tarif mobil: Rp 5.000 jam pertama, +Rp 4.000 tiap jam berikutnya.

## Environment variable (Vercel)

`ADMIN_USER`, `ADMIN_PASSWORD`, `SESSION_SECRET` (string acak panjang, mis. `openssl rand -hex 32`). Lihat `.env.example`.

## Jalankan lokal

```
npm i
npm run dev
```

## QA

```bash
npm test
./node_modules/.bin/tsc --noEmit
npm run build
```

Tes (vitest): tarif parkir, login (kunci 3 percobaan gagal selama 15 menit, per IP) dan cookie sesi (tanda tangan HMAC, kedaluwarsa 12 jam).
