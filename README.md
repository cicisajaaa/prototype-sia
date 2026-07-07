# 🎓 Sistem Informasi Akademik UNISKA (SIA UNISKA)

<p align="center">
<img src="src/assets/logo-uniska.jpg" width="120">
</p>

<h3 align="center">
Prototype Sistem Informasi Akademik Berbasis Web
</h3>

<p align="center">
Universitas Islam Kalimantan Muhammad Arsyad Al Banjari
</p>


---

## 📌 Deskripsi Proyek

SIA UNISKA merupakan prototype aplikasi Sistem Informasi Akademik berbasis web yang dirancang untuk membantu proses pengelolaan layanan akademik pada lingkungan perguruan tinggi.

Prototype ini mensimulasikan integrasi layanan akademik antara tiga aktor utama, yaitu:

- Mahasiswa
- Dosen
- Administrator

Sistem ini dibuat sebagai gambaran implementasi digitalisasi layanan akademik yang mencakup pengelolaan data mahasiswa, pengolahan nilai, pengisian KRS, informasi akademik, hingga administrasi kampus.

Aplikasi ini menggunakan konsep **Single Page Application (SPA)** dengan pendekatan frontend modern sehingga seluruh proses dapat berjalan tanpa menggunakan database eksternal. Data pada prototype disimpan menggunakan **dummy data dan Local Storage browser** sebagai simulasi penyimpanan.


---

# 🎯 Tujuan Pengembangan

Tujuan dari pembuatan prototype SIA UNISKA adalah:

1. Membuat gambaran sistem informasi akademik berbasis web yang mudah digunakan.
2. Mengintegrasikan layanan akademik mahasiswa, dosen, dan administrator dalam satu platform.
3. Mensimulasikan proses akademik digital tanpa ketergantungan database.
4. Memberikan prototype yang dapat digunakan sebagai media demonstrasi dan evaluasi sistem.


---

# 🚀 Fitur Sistem


## 👨‍🎓 Modul Mahasiswa

Mahasiswa dapat melakukan:

### Dashboard Akademik
- Melihat informasi akademik mahasiswa
- Melihat IP semester
- Melihat jumlah SKS
- Melihat status UKT
- Melihat aktivitas terbaru


### Pengisian KRS
- Melihat daftar mata kuliah
- Memilih mata kuliah
- Menyimpan KRS


### Jadwal Kuliah
- Melihat jadwal perkuliahan
- Informasi waktu dan ruang


### Kartu Hasil Studi (KHS)
- Melihat daftar nilai
- Menghitung nilai akhir
- Download KHS dalam bentuk PDF


### Surat Akademik
- Pengajuan surat akademik
- Melihat status pengajuan


### Monitoring UKT
- Melihat jumlah tagihan
- Melihat status pembayaran


### Evaluasi Dosen
- Memberikan penilaian terhadap dosen


---

# 👨‍🏫 Modul Dosen


## Dashboard Dosen

Menampilkan:

- Informasi aktivitas dosen
- Statistik akademik


## Input Nilai

Fitur:

- Melihat daftar mahasiswa
- Input nilai tugas
- Input nilai UTS
- Input nilai UAS
- Perhitungan nilai akhir otomatis


## Jadwal Mengajar

Menampilkan:

- Mata kuliah yang diajar
- Jadwal perkuliahan
- Ruang kelas


## Data Mahasiswa

Dosen dapat:

- Melihat mahasiswa yang mengikuti kelas
- Melakukan pencarian mahasiswa


## Rekap Nilai

Fitur:

- Melihat rekap nilai mahasiswa
- Melihat rata-rata kelas
- Monitoring hasil akademik


---

# 🛠 Modul Administrator


## Dashboard Admin

Menampilkan:

- Jumlah mahasiswa
- Jumlah dosen
- Jumlah mata kuliah
- Statistik akademik


## Kelola Data Mahasiswa

Administrator dapat:

- Menambah mahasiswa
- Mengubah data mahasiswa
- Menghapus mahasiswa
- Melakukan pencarian data


## Kelola Data Dosen

Administrator dapat:

- Menambah dosen
- Mengubah data dosen
- Menghapus data dosen


## Kelola Mata Kuliah

Administrator dapat:

- Menambah mata kuliah
- Mengubah mata kuliah
- Menghapus mata kuliah


---

# 🔔 Sistem Pendukung


## Notifikasi Akademik

Sistem menyediakan notifikasi untuk:

- Informasi KRS
- Informasi nilai
- Informasi akademik


## Dark Mode

Pengguna dapat mengubah tampilan:

- Light Mode
- Dark Mode


## Responsive Design

Tampilan mendukung:

- Desktop
- Tablet
- Mobile


---

# 💻 Teknologi Yang Digunakan


## Frontend

| Teknologi | Fungsi |
|---|---|
| React JS | Framework pembangunan antarmuka |
| Vite | Development environment |
| Tailwind CSS | Styling UI |
| React Router DOM | Navigasi halaman |
| Framer Motion | Animasi UI |
| Lucide React | Icon interface |


## Penyimpanan Data

Prototype menggunakan:

- Dummy Data
- Local Storage Browser

Tidak menggunakan database eksternal karena sistem dibuat sebagai prototype demonstrasi.


---

# 📂 Struktur Folder


```
sia-uniska-prototype

├── public

├── src
│
├── assets
│   ├── logo-uniska.jpg
│   └── gedung-uniska.jpg
│
├── components
│   ├── Sidebar.jsx
│   ├── Navbar.jsx
│   ├── Layout.jsx
│   ├── Notification.jsx
│   └── DemoAccount.jsx
│
├── context
│   └── ThemeContext.jsx
│
├── data
│   ├── dummyData.js
│   └── notifikasi.js
│
├── pages
│
│── admin
│   ├── Dashboard.jsx
│   ├── Mahasiswa.jsx
│   ├── Dosen.jsx
│   └── MataKuliah.jsx
│
│── dosen
│   ├── Dashboard.jsx
│   ├── InputNilai.jsx
│   ├── JadwalMengajar.jsx
│   ├── Mahasiswa.jsx
│   └── RekapNilai.jsx
│
│── mahasiswa
│   ├── Dashboard.jsx
│   ├── KRS.jsx
│   ├── KHS.jsx
│   ├── Jadwal.jsx
│   ├── Surat.jsx
│   ├── UKT.jsx
│   └── Evaluasi.jsx
│
├── App.jsx
├── main.jsx
└── index.css


```

---

# ⚙️ Cara Menjalankan Project


## 1. Clone Repository

```bash
git clone https://github.com/username/sia-uniska-prototype.git
```


## 2. Masuk Folder Project

```bash
cd sia-uniska-prototype
```


## 3. Install Dependency

```bash
npm install
```


## 4. Jalankan Development Server

```bash
npm run dev
```


Aplikasi dapat diakses melalui:

```
http://localhost:5173
```


---

# 🔑 Akun Demo


## Mahasiswa

```
Username:
2310010212

Password:
mahasiswa
```


## Dosen

```
Username:
dosen01

Password:
dosen
```


## Administrator

```
Username:
admin

Password:
admin
```


---

# 📸 Tampilan Sistem

Tambahkan screenshot aplikasi pada folder:

```
screenshots/
```

Contoh:

- Landing Page
- Login
- Dashboard Mahasiswa
- Dashboard Dosen
- Dashboard Admin


---

# 🔮 Pengembangan Selanjutnya

Beberapa pengembangan yang dapat dilakukan:

- Integrasi database MySQL/PostgreSQL
- Sistem autentikasi menggunakan JWT
- Upload dokumen akademik
- Integrasi pembayaran digital
- Sistem presensi mahasiswa
- Integrasi API kampus
- Deployment cloud


---

# 👩‍💻 Developer

Prototype ini dikembangkan sebagai implementasi Sistem Informasi Akademik berbasis web menggunakan React JS.

---

© 2026 SIA UNISKA Prototype
