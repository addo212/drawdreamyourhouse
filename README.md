# 🏠 Draw Dream Your House

Aplikasi web untuk **menggambar denah rumah** secara interaktif langsung di browser.
Dibuat dengan **React + Vite** dan kanvas gambar **Konva**. Tidak perlu install software desain — cukup buka di browser.

![Tampilan aplikasi](docs/screenshot.png)

## ✨ Fitur

- **Tembok** — gambar dinding dengan klik-tahan-seret, panjangnya otomatis tampil dalam meter.
- **Ruangan** — buat kotak ruangan, beri nama, warna, dan ukurannya (lebar × tinggi + luas m²).
- **Pintu & Jendela** — taruh simbol pintu/jendela, atur lebar dan arah putarannya.
- **Teks/Label** — tambahkan catatan atau nama area.
- **Grid & Snap** — garis bantu (1 kotak besar = 1 meter) dan penempatan rapi otomatis.
- **Zoom & Geser** — roda mouse untuk zoom, alat ✋ untuk menggeser kanvas.
- **Undo / Redo** — batalkan atau ulangi perubahan (Ctrl+Z / Ctrl+Y).
- **Simpan otomatis** ke browser, plus **Ekspor PNG** (gambar) dan **Ekspor/Impor JSON** (file proyek).

## 🚀 Cara menjalankan (untuk pemula)

Kamu hanya butuh **Node.js** (versi 20 atau lebih baru). Unduh di https://nodejs.org bila belum ada.

1. Buka **Terminal** / **Command Prompt** di folder proyek ini.
2. Pasang kebutuhan aplikasi (cukup sekali):
   ```bash
   npm install
   ```
3. Jalankan aplikasi:
   ```bash
   npm run dev
   ```
4. Buka alamat yang muncul di terminal (biasanya **http://localhost:5173**) di browser.

Selesai! Aplikasi siap dipakai.

## 🖱️ Cara memakai

1. Pilih alat di **rail kiri** (Tembok, Ruangan, Pintu, dll).
2. Untuk **Tembok/Ruangan**: klik-tahan lalu seret di kanvas, lepaskan untuk selesai.
3. Untuk **Pintu/Jendela/Teks**: klik di kanvas untuk menaruhnya.
4. Pilih alat **Pilih / Geser** (↖) untuk memindahkan objek atau mengubah ukurannya.
5. Klik sebuah objek → atur detailnya di **panel kanan** (nama, ukuran, warna, dll).
6. Tekan **Delete** untuk menghapus objek yang terpilih.
7. Simpan dengan tombol **Simpan**, atau unduh hasilnya lewat **Ekspor PNG / Ekspor JSON**.

## 📦 Perintah lain

| Perintah          | Fungsi                                   |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Menjalankan aplikasi (mode pengembangan) |
| `npm run build`   | Membuat versi siap-publish di folder `dist/` |
| `npm run preview` | Mencoba hasil `build` secara lokal       |
| `npm run lint`    | Memeriksa kualitas kode                  |

## 🗂️ Struktur kode (ringkas)

```
src/
├─ App.jsx                  Komponen utama: state, layout, aksi file & keyboard
├─ constants.js             Pengaturan: skala meter, grid, warna, daftar alat
├─ hooks/useHistory.js      Logika undo/redo
├─ utils/
│  ├─ geometry.js           Snap grid, hitung jarak, konversi piksel↔meter
│  └─ storage.js            Simpan/muat, ekspor PNG & JSON, impor JSON
└─ components/
   ├─ Toolbar.jsx           Bar atas (file, undo/redo, pengaturan)
   ├─ ToolRail.jsx          Rail alat di kiri
   ├─ Sidebar.jsx           Panel properti di kanan
   ├─ FloorPlanCanvas.jsx   Kanvas gambar (zoom, pan, menggambar)
   ├─ Grid.jsx              Garis grid latar
   └─ shapes.jsx            Bentuk: tembok, ruangan, pintu, jendela, teks
```

## 📏 Skala

1 meter = 40 piksel. Kotak grid besar (lebih gelap) = **1 meter**, kotak kecil = **0,5 meter**.

---

Dibuat untuk membantu kamu mewujudkan rumah impian. Selamat menggambar! 🏡
