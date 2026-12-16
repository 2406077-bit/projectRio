# Rio Store

Rio Store adalah aplikasi toko online (e-commerce) berbasis web yang dibangun dengan Next.js App Router. Aplikasi ini mendukung katalog produk, pencarian dan filter produk, keranjang belanja, checkout, riwayat pesanan, autentikasi pengguna, serta dashboard admin untuk mengelola produk dan pesanan.

## Live Deployment

Aplikasi dapat diakses secara online melalui Vercel:

**https://project-rio-seven.vercel.app/**

## Fitur

- **Katalog produk** — daftar produk dengan pencarian, filter kategori, dan pengurutan harga/terbaru.
- **Detail produk** — halaman produk lengkap dengan gambar, deskripsi, harga, dan stok.
- **Keranjang belanja** — tambah, ubah jumlah, dan hapus produk (disimpan di `localStorage`).
- **Checkout** — pengisian data pengiriman dan pembuatan pesanan.
- **Autentikasi** — registrasi, login, logout, dan session berbasis cookie.
- **Riwayat pesanan** — pengguna dapat melihat daftar dan detail pesanan.
- **Dashboard admin** — kelola produk (tambah, ubah, hapus) serta melihat dan memperbarui status pesanan.
- **Responsif** — tampilan dioptimalkan untuk desktop dan mobile.

## Tech Stack

| Kategori | Teknologi |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, React Server Components) |
| Bahasa | [TypeScript](https://www.typescriptlang.org/) |
| UI | [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/) |
| Database ORM | [Prisma 6](https://www.prisma.io/) |
| Database | SQLite (pengembangan lokal & deploy) / PostgreSQL (skema opsional) |
| Autentikasi | Session cookie kustom + [bcryptjs](https://github.com/dcodeIO/bcrypt.js) |
| Tooling | ESLint, tsx |
| Deployment | [Vercel](https://vercel.com/) |

## Prasyarat

Pastikan sudah terpasang di komputer Anda:

- [Node.js](https://nodejs.org/) versi **20** atau lebih baru
- npm (biasanya sudah termasuk dalam Node.js)
- Git

## Instalasi Lokal (Langkah demi Langkah)

1. **Clone repositori**

   ```bash
   git clone https://github.com/2406077-bit/Rio-Store.git
   cd Rio-Store
   ```

2. **Install dependency**

   ```bash
   npm install
   ```

3. **Siapkan environment variable**

   Salin berkas contoh lalu sesuaikan bila perlu.

   ```bash
   # Windows (PowerShell)
   Copy-Item .env.example .env
   ```

   ```bash
   # macOS / Linux
   cp .env.example .env
   ```

   Isi `.env` untuk pengembangan lokal:

   ```env
   DATABASE_URL_SQLITE="file:./dev.db"
   ```

4. **Buat database dan isi data awal (seed)**

   Perintah ini membuat tabel pada SQLite dan mengisi data produk, kategori, serta akun demo.

   ```bash
   npm run db:push
   npm run db:seed
   ```

5. **Jalankan server pengembangan**

   ```bash
   npm run dev
   ```

6. **Buka aplikasi**

   Akses [http://localhost:3000](http://localhost:3000) melalui browser.

### Akun Demo

Data seed menyediakan dua akun untuk mencoba aplikasi:

| Peran | Email | Password |
|---|---|---|
| Admin | `admin@riostore.com` | `admin123` |
| Pengguna | `user@riostore.com` | `user123` |

Dashboard admin tersedia di [http://localhost:3000/admin](http://localhost:3000/admin).

## Perintah yang Tersedia

| Perintah | Deskripsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan (termasuk `prisma generate`) |
| `npm run build` | Build aplikasi untuk produksi |
| `npm start` | Menjalankan hasil build produksi |
| `npm run lint` | Menjalankan ESLint |
| `npm run db:push` | Menyinkronkan skema SQLite ke database lokal |
| `npm run db:seed` | Mengisi database dengan data awal |
| `npm run db:push:deploy` | Menyinkronkan skema PostgreSQL (opsional) |
| `npm run db:seed:deploy` | Seed database PostgreSQL (opsional) |

## Struktur Proyek

```text
.
├── prisma/
│   ├── schema.prisma          # Skema PostgreSQL (deploy opsional)
│   ├── schema.sqlite.prisma   # Skema SQLite (lokal & deploy)
│   ├── seed.ts                # Data awal produk & akun demo
│   └── dev.db                 # Database SQLite lokal
├── public/
│   ├── products/              # Gambar produk
│   └── ...                    # Aset statis lainnya
├── src/
│   ├── actions/               # Server Actions (auth, produk, pesanan)
│   ├── app/                   # Halaman & routing App Router
│   │   ├── admin/             # Dashboard admin
│   │   ├── cart/              # Keranjang belanja
│   │   ├── checkout/          # Checkout
│   │   ├── login/             # Login
│   │   ├── orders/            # Riwayat pesanan
│   │   ├── products/          # Katalog & detail produk
│   │   └── register/          # Registrasi
│   ├── components/            # Komponen UI (produk, keranjang)
│   └── lib/                   # Utilitas (prisma, auth, cart, format)
├── TESTING.md                 # Hasil pengujian fitur
└── package.json
```

## Deployment ke Vercel

Aplikasi ini sudah dikonfigurasi agar dapat berjalan di Vercel menggunakan database SQLite yang ikut dibundel saat build (`prisma/dev.db` disalin ke direktori temporer saat runtime), sehingga tidak memerlukan database eksternal.

1. Push repositori ke GitHub.
2. Buka [Vercel](https://vercel.com/) lalu pilih **Add New → Project**.
3. Import repositori GitHub `2406077-bit/Rio-Store`.
4. Biarkan pengaturan build default (`npm run build`) lalu klik **Deploy**.
5. Setelah selesai, aplikasi tersedia di https://project-rio-seven.vercel.app/.

Jika ingin menggunakan PostgreSQL (misalnya Neon) sebagai database deploy, gunakan skema `prisma/schema.prisma` dan tambahkan environment variable `DATABASE_URL` pada **Project Settings → Environment Variables**, lalu jalankan `npm run db:push:deploy` dan `npm run db:seed:deploy`.

## Pengujian

Ringkasan hasil pengujian fitur aplikasi dapat dilihat pada berkas [TESTING.md](./TESTING.md).
