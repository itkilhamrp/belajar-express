# Belajar Express — REST API CRUD Mahasiswa

Implementasi lengkap tugas **Pemrograman Web: Node.js, Express.js & REST API** sesuai materi slide perkuliahan, menggunakan **pnpm** sebagai *package manager* modern. Proyek ini mencakup **Praktik 1** (server dasar Express.js), **Praktik 2** (REST API `GET` & `POST` pada `/mahasiswa`), serta **Tugas** (penambahan endpoint `PUT` dan `DELETE` pada `/mahasiswa`, 10 data awal mahasiswa, validasi input, penanganan status code HTTP, pengujian otomatis, dan koleksi Postman siap pakai).

## Fitur Utama

- **CRUD Lengkap (`/mahasiswa`)**: Mendukung `GET` (semua & by ID), `POST` (tambah data), `PUT` (ubah data), dan `DELETE` (hapus data).
- **10 Data Awal Mahasiswa (Seed Data)**: Sudah berisi 10 data mahasiswa lengkap (`id: 1` sampai `id: 10`) dengan variasi status `aktif` (`true`/`false`) dan daftar `matkul` sehingga langsung siap diuji.
- **Arsitektur Modular & Clean**: Pemisahan tanggung jawab antara *entry point*, *app configuration*, *routes*, *controllers*, *data store*, dan *middlewares*.
- **Manajemen Paket Modern dengan `pnpm`**: Menggunakan `pnpm-lock.yaml` dan field `packageManager` agar instalasi cepat, hemat ruang disk, dan konsisten di semua mesin.
- **Penanganan HTTP Status Code Standar**: Mengembalikan `200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`, dan `500 Internal Server Error` secara akurat.
- **Auto-Increment ID Aman**: Penomoran ID tetap unik dan tidak bertabrakan meskipun data sebelumnya sudah dihapus.
- **Validasi Input & JSON**: Memvalidasi ID numerik positif, field wajib `nama`, tipe data `aktif` (boolean) serta `matkul` (array string), dan menangani body JSON yang rusak.
- **Siap Uji di Postman & Terminal**: Dilengkapi `postman_collection.json` (dengan skrip verifikasi status code otomatis) dan 17 pengujian otomatis berbasis Node.js built-in test runner (`pnpm test`).

## Mengapa Menggunakan `pnpm`? (Kelebihan Dibandingkan `npm`)

Proyek ini menggunakan **pnpm** (*Performant npm*) sebagai pengganti `npm` standar karena lebih efisien untuk pengembangan modern maupun proyek perkuliahan yang jumlahnya terus bertambah:

1. **Hemat Ruang Disk (*Content-Addressable Store*)**: `pnpm` menyimpan setiap paket dan versinya **satu kali saja** di *global store*, lalu menautkannya ke proyek menggunakan *hard link*. Sementara `npm` menyalin ulang seluruh isi `node_modules/` untuk setiap proyek.
2. **Instalasi Jauh Lebih Cepat**: Karena hanya membuat tautan (*hard link*) untuk paket yang sudah pernah diunduh dan memproses resolusi secara paralel, `pnpm install` umumnya 2x–3x lebih cepat dibandingkan `npm install`.
3. **Bebas *Phantom Dependencies* (Lebih Aman & Ketat)**: `pnpm` memakai struktur `node_modules` berbasis *symlink* non-flat (`node_modules/.pnpm`). Kode hanya bisa mengimpor paket yang benar-benar terdaftar di `package.json`, sehingga mencegah bug "jalan di laptop sendiri tapi error saat deploy".
4. **Lockfile Ringkas & Deterministik (`pnpm-lock.yaml`)**: Format YAML lebih bersih, mudah dibaca saat *code review* di GitHub, dan menjamin pohon dependensi yang identik di setiap lingkungan.
5. **Kompatibel Penuh dengan Ekosistem `npm`**: Menggunakan registry `npm` dan struktur `package.json` yang sama persis, ditambah dukungan *monorepo/workspaces* bawaan yang matang.

### Perbandingan Singkat `pnpm` vs `npm`

| Aspek | `pnpm` | `npm` |
| :--- | :--- | :--- |
| Penyimpanan paket | Global *content-addressable store* + *hard link* (sangat hemat disk) | Salin penuh per proyek (duplikasi tinggi) |
| Kecepatan instalasi | Sangat cepat (terutama dengan cache global) | Lebih lambat |
| Struktur `node_modules` | Ketat (*symlink* non-flat), mencegah *phantom dependencies* | Flat (*hoisted*), rawan *phantom dependencies* |
| Lockfile | `pnpm-lock.yaml` (YAML, ringkas & rapi) | `package-lock.json` (JSON, besar) |
| Dukungan monorepo | Bawaan (`pnpm-workspace.yaml`), cepat dan matang | Dasar (`workspaces`), performa lebih lambat |

## Struktur Folder

```text
belajar-express/
├── .gitignore                        # Mengecualikan node_modules, .pnpm-store, dan log dari Git
├── package.json                      # Metadata proyek, packageManager pnpm, dependensi, dan scripts
├── pnpm-lock.yaml                    # Lockfile pnpm untuk menjamin versi dependensi konsisten
├── server.js                         # Entry point yang menjalankan server di port 3000
├── postman_collection.json           # Koleksi Postman v2.1 siap import
├── README.md                         # Dokumentasi lengkap proyek, pnpm, & REST API
├── src/
│   ├── app.js                        # Konfigurasi Express, middleware, dan mounting route
│   ├── data/
│   │   └── mahasiswa.store.js        # Penyimpanan 10 data awal mahasiswa di memori (in-memory)
│   ├── controllers/
│   │   └── mahasiswa.controller.js   # Logika bisnis CRUD dan validasi payload
│   ├── routes/
│   │   └── mahasiswa.routes.js       # Pemetaan endpoint /mahasiswa dan /mahasiswa/:id
│   └── middlewares/
│       ├── logger.middleware.js      # Pencatat setiap request masuk (method, URL, status, durasi)
│       └── error.middleware.js       # Penanganan 404 route, 400 JSON tidak valid, dan 500 error
└── tests/
    └── api.test.js                   # 17 skenario uji otomatis untuk seluruh endpoint & status code
```

## Prasyarat & Instalasi

Pastikan perangkat sudah terpasang **Node.js v18 atau lebih baru** dan **pnpm**.

```bash
# 1. Periksa versi Node.js dan pnpm
node -v
pnpm -v

# (Jika pnpm belum terpasang, aktifkan via Corepack atau instal lewat npm)
# corepack enable && corepack prepare pnpm@latest --activate
# atau: npm install -g pnpm

# 2. Masuk ke direktori proyek
cd belajar-express

# 3. Instal dependensi (Express.js) menggunakan pnpm
pnpm install
```

## Menjalankan Server & Pengujian

| Perintah | Fungsi |
| :--- | :--- |
| `pnpm start` | Menjalankan server produksi di `http://localhost:3000` |
| `pnpm dev` | Menjalankan server dengan mode *auto-reload* (`node --watch`) |
| `pnpm test` | Menjalankan 17 skenario pengujian otomatis (`node --test`) |

Untuk menghentikan server yang sedang berjalan, tekan `Ctrl + C` di terminal.

## Dokumentasi REST API

Base URL lokal: `http://localhost:3000`

### Ringkasan Endpoint

| Method | Endpoint | Operasi CRUD | Fungsi | Status Code |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/` | - | Halaman root / cek status server | `200` |
| `GET` | `/mahasiswa` | Read | Mengambil seluruh data mahasiswa (10 data awal) | `200` |
| `GET` | `/mahasiswa/:id` | Read | Mengambil satu data mahasiswa berdasarkan ID | `200`, `400`, `404` |
| `POST` | `/mahasiswa` | Create | Menambahkan data mahasiswa baru | `201`, `400` |
| `PUT` | `/mahasiswa/:id` | Update | Memperbarui data mahasiswa berdasarkan ID | `200`, `400`, `404` |
| `DELETE` | `/mahasiswa/:id` | Delete | Menghapus data mahasiswa berdasarkan ID | `200`, `400`, `404` |

### Daftar HTTP Status Code

| Status Code | Arti | Kondisi Penggunaan |
| :--- | :--- | :--- |
| `200 OK` | Berhasil | `GET`, `PUT`, atau `DELETE` berhasil diproses |
| `201 Created` | Data dibuat | `POST /mahasiswa` berhasil menambahkan data baru |
| `400 Bad Request` | Request salah | ID bukan angka positif, field `nama` kosong, tipe data salah, body kosong, atau JSON rusak |
| `404 Not Found` | Tidak ditemukan | ID mahasiswa tidak ada di memori atau endpoint tidak terdaftar |
| `500 Server Error` | Kesalahan server | Terjadi error internal tak terduga di sisi server |

### Detail Request & Response

#### 1. `GET /`
Mengembalikan teks sederhana sesuai Praktik 1.

- **Status:** `200 OK`
- **Response:**
```text
Halo, Mahasiswa!
```

#### 2. `GET /mahasiswa`
Mengambil daftar seluruh mahasiswa (tersedia 10 data awal dari ID `1` sampai `10`).

- **Status:** `200 OK`
- **Response (cuplikan):**
```json
{
  "status": "sukses",
  "jumlah": 10,
  "data": [
    {
      "id": 1,
      "nama": "Sari",
      "aktif": true,
      "matkul": ["Web", "Basis Data"]
    },
    {
      "id": 2,
      "nama": "Budi Santoso",
      "aktif": true,
      "matkul": ["Pemrograman Web", "Struktur Data", "Jaringan Komputer"]
    },
    {
      "id": 10,
      "nama": "Joko Susilo",
      "aktif": true,
      "matkul": ["Sistem Operasi", "Keamanan Siber"]
    }
  ]
}
```

#### 3. `GET /mahasiswa/:id`
Mengambil satu mahasiswa berdasarkan `id`.

- **Status:** `200 OK`
```json
{
  "status": "sukses",
  "data": {
    "id": 1,
    "nama": "Sari",
    "aktif": true,
    "matkul": ["Web", "Basis Data"]
  }
}
```
- **Status:** `404 Not Found` (jika ID tidak ditemukan)
```json
{
  "status": "gagal",
  "pesan": "Mahasiswa dengan ID 999 tidak ditemukan"
}
```

#### 4. `POST /mahasiswa`
Menambahkan data mahasiswa baru. Field `nama` wajib diisi; `aktif` (default `true`) dan `matkul` (default `[]`) bersifat opsional.

- **Header:** `Content-Type: application/json`
- **Request Body:**
```json
{
  "nama": "Rina Kartika",
  "aktif": true,
  "matkul": ["Pemrograman Web", "Basis Data"]
}
```
- **Status:** `201 Created`
```json
{
  "status": "sukses",
  "pesan": "Data mahasiswa berhasil ditambahkan",
  "data": {
    "id": 11,
    "nama": "Rina Kartika",
    "aktif": true,
    "matkul": ["Pemrograman Web", "Basis Data"]
  }
}
```

#### 5. `PUT /mahasiswa/:id`
Memperbarui data mahasiswa berdasarkan `id`. Minimal satu field valid (`nama`, `aktif`, atau `matkul`) harus dikirim.

- **Header:** `Content-Type: application/json`
- **Request Body:**
```json
{
  "nama": "Sari Dewi",
  "aktif": true,
  "matkul": ["Pemrograman Web", "Basis Data", "Jaringan Komputer"]
}
```
- **Status:** `200 OK`
```json
{
  "status": "sukses",
  "pesan": "Data mahasiswa berhasil diperbarui",
  "data": {
    "id": 1,
    "nama": "Sari Dewi",
    "aktif": true,
    "matkul": ["Pemrograman Web", "Basis Data", "Jaringan Komputer"]
  }
}
```

#### 6. `DELETE /mahasiswa/:id`
Menghapus data mahasiswa berdasarkan `id`.

- **Status:** `200 OK`
```json
{
  "status": "sukses",
  "pesan": "Data mahasiswa berhasil dihapus",
  "data": {
    "id": 11,
    "nama": "Rina Kartika",
    "aktif": true,
    "matkul": ["Pemrograman Web", "Basis Data"]
  }
}
```

## Cara Pengujian

### 1. Menggunakan Postman (Direkomendasikan Sesuai Tugas)

1. Jalankan server terlebih dahulu:
   ```bash
   pnpm start
   ```
2. Buka aplikasi **Postman**, klik **Import**, lalu pilih file `postman_collection.json` dari folder proyek.
3. Jalankan setiap request secara berurutan (1 sampai 10) atau gunakan **Run collection** untuk mengeksekusi seluruh skenario otomatis.
4. Periksa **Status Code** pada sudut kanan atas panel Response dan tab **Test Results** untuk memastikan seluruh assertion lulus.

### 2. Menggunakan `curl` di Terminal

```bash
# GET semua mahasiswa — 10 data awal (200 OK)
curl -i http://localhost:3000/mahasiswa

# GET satu mahasiswa (200 OK)
curl -i http://localhost:3000/mahasiswa/1

# POST tambah mahasiswa baru — ID 11 (201 Created)
curl -i -X POST http://localhost:3000/mahasiswa \
  -H "Content-Type: application/json" \
  -d '{"nama":"Rina Kartika","aktif":true,"matkul":["Pemrograman Web"]}'

# PUT ubah data mahasiswa ID 1 (200 OK)
curl -i -X PUT http://localhost:3000/mahasiswa/1 \
  -H "Content-Type: application/json" \
  -d '{"nama":"Sari Dewi","aktif":true,"matkul":["Web","Basis Data"]}'

# DELETE hapus mahasiswa ID 11 (200 OK)
curl -i -X DELETE http://localhost:3000/mahasiswa/11
```

### 3. Pengujian Otomatis (`pnpm test`)

Seluruh 17 skenario pengujian (termasuk validasi 10 data awal, `200`, `201`, `400`, `404`, JSON rusak, dan keunikan ID setelah penghapusan) dapat diverifikasi kapan saja dengan:

```bash
pnpm test
```

## Cara Push Proyek ke GitHub

1. **Ekstrak arsip ZIP** dan masuk ke folder proyek:
   ```bash
   unzip belajar-express.zip
   cd belajar-express
   ```
2. **Inisialisasi repository Git** dan buat commit awal (pastikan `.gitignore` ada agar `node_modules/` tidak ikut ter-upload, sementara `pnpm-lock.yaml` tetap ikut di-commit):
   ```bash
   git init -b main
   git add .
   git status
   git commit -m "feat: implementasi REST API CRUD Mahasiswa dengan pnpm dan 10 data awal"
   ```
3. **Buat repository kosong di GitHub** (misalnya `belajar-express` tanpa mencentang *Add a README file*), lalu hubungkan dan push:
   ```bash
   git remote add origin https://github.com/itkilhamrp/belajar-express.git
   git push -u origin main
   ```
   Jika menggunakan **GitHub CLI (`gh`)**, langkah 3 cukup dijalankan dengan satu perintah:
   ```bash
   gh repo create belajar-express --public --source=. --remote=origin --push
   ```
