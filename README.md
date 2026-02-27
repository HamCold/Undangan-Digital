# 💍 Wedding Invitation — Premium Digital (No Backend)

Undangan pernikahan digital premium, fully static — tidak butuh server/PHP, langsung jalan di GitHub Pages.

---

## 📁 File di Folder Ini

```
wedding-invitation/
├── index.html          ← Halaman utama (semua section ada di sini)
├── style.css           ← Seluruh styling: layout, animasi, responsive
├── main.js             ← Logic: countdown, musik, RSVP, lightbox, scroll
├── og-image.png        ← Preview image 1200×630px untuk WhatsApp/FB share
└── README.md           ← Panduan ini
```

> **Catatan:** Tidak ada folder — semua file langsung di root. Pastikan saat upload ke GitHub Pages, semua 4 file ini ada di satu folder yang sama.

---

## ⚙️ Kustomisasi Cepat

### 1. Ubah Nama, Tanggal & Pesan WhatsApp
Buka `main.js`, edit bagian paling atas:

```js
const CONFIG = {
  weddingDate: '2025-06-14T08:00:00',  // ← Format: YYYY-MM-DDTHH:MM:SS
  coupleName:  'Rizki & Amara',
  whatsappMsg: 'Cek undangan kami: ',
};
```

### 2. Ubah Konten di `index.html`
Cari section yang ingin diubah dengan Ctrl+F:

| Mau ubah apa | Cari teks ini |
|---|---|
| Nama & data mempelai | `id="couple"` |
| Jadwal akad & resepsi | `id="event"` |
| Timeline kisah cinta | `id="story"` |
| Lokasi Google Maps | `src="https://www.google.com/maps/embed` |
| Ucapan dummy | `id="wishesList"` |

### 3. Ganti Link Google Maps
Di `index.html`, cari iframe Maps dan ganti `src`-nya:
1. Buka [google.com/maps](https://maps.google.com)
2. Cari lokasi venue
3. Klik **Share → Embed a map → Copy HTML**
4. Ambil nilai `src="..."` dan tempel ke iframe di `index.html`

### 4. Tambah Foto Nyata ke Galeri
Taruh foto di folder yang sama, lalu di `index.html` ganti elemen galeri:

```html
<!-- Sebelum (placeholder gradient) -->
<div class="gallery__img" style="background: linear-gradient(...)"></div>

<!-- Sesudah (foto nyata) -->
<img src="foto-1.jpg" alt="Foto 1" style="width:100%;height:100%;object-fit:cover;" />
```

Lalu di `main.js`, update caption galeri:

```js
galleryItems: [
  { caption: 'First Date · 2021', bg: '' },
  // tambah sesuai jumlah foto
],
```

### 5. Foto Mempelai
Di `index.html`, cari `couple__photo-inner` dan ganti kontennya:

```html
<div class="couple__photo-inner">
  <img src="foto-pengantin-pria.jpg" alt="Rizki"
       style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />
</div>
```

### 6. Ganti OG Image
Buka `og-image.png` di Canva/Figma → edit nama & tanggal → export PNG 1200×630px → simpan dengan nama yang sama.

---

## 🎵 Tombol Musik

- Default: **Musik OFF** (tombol redup di pojok kanan bawah)
- Klik → **Musik ON** (tombol berubah emas, icon berdenyut)
- Musik otomatis coba nyala saat tamu klik "Buka Undangan"
- Tombol selalu tampil di semua halaman (tidak hilang saat cover ditutup)

Ganti lagu di `index.html`:

```html
<audio id="bgMusic" loop preload="none">
  <source src="URL_LAGU_ANDA.mp3" type="audio/mpeg" />
</audio>
```

> Tips: Upload file `.mp3` ke Google Drive → ambil direct link, atau gunakan link dari server hosting.

---

## 📋 RSVP — Tanpa Backend

Data RSVP disimpan ke **localStorage** browser tamu — tidak butuh PHP atau database.

- Form tetap berfungsi penuh di GitHub Pages
- Ucapan yang dikirim langsung tampil di halaman tanpa reload
- Ucapan tersimpan dan muncul kembali saat halaman dibuka ulang

Jika ingin data RSVP dikirim ke email/spreadsheet, integrasikan dengan layanan gratis:
- [Formspree.io](https://formspree.io) — paling mudah, cukup ganti endpoint di `main.js`
- [Google Forms](https://forms.google.com) — embed form Google ke section RSVP

---

## 🔗 Link Undangan dengan Nama Tamu

Tambahkan `?to=NamaTamu` di akhir URL, nama tamu otomatis tampil di cover:

```
https://username.github.io/wedding/?to=Bapak+Budi+Santoso
https://username.github.io/wedding/?to=Keluarga+Ahmad
```

---

## 🚀 Cara Upload ke GitHub Pages

**1. Buat repository baru di GitHub**
- Buka [github.com](https://github.com) → klik **New**
- Nama repo: `wedding` (atau nama lain)
- Visibility: **Public**
- Klik **Create repository**

**2. Upload file**
- Di halaman repo, klik **Add file → Upload files**
- Drag & drop keempat file: `index.html`, `style.css`, `main.js`, `og-image.png`
- Scroll bawah → klik **Commit changes**

**3. Aktifkan GitHub Pages**
- Klik tab **Settings**
- Sidebar kiri → klik **Pages**
- Source: pilih **Deploy from a branch**
- Branch: **main** → folder: **/ (root)**
- Klik **Save**

**4. Akses website**
Tunggu 1–2 menit, URL akan aktif di:
```
https://USERNAME.github.io/NAMA-REPO/
```

---

## 🌐 Cara Upload ke Shared Hosting (Niagahoster/Rumahweb)

1. Login ke cPanel → buka **File Manager**
2. Masuk ke folder `public_html/`
3. Buat folder baru, misal: `undangan/`
4. Upload keempat file ke folder tersebut
5. Akses via: `https://domainanda.com/undangan/`

---

## ✅ Checklist Sebelum Kirim ke Klien

- [ ] Nama mempelai & orang tua sudah diganti
- [ ] Tanggal di `CONFIG.weddingDate` sudah benar
- [ ] Link Google Maps menuju venue yang benar
- [ ] Foto mempelai sudah dipasang (opsional)
- [ ] Foto galeri sudah diganti (opsional)
- [ ] `og-image.png` sudah diedit dengan nama klien
- [ ] Lagu background sudah diganti (opsional)
- [ ] Test buka di HP dan laptop
- [ ] Test share ke WhatsApp — cek preview muncul

---

## 💡 Fitur Lengkap

| Fitur | Keterangan |
|---|---|
| Cover animasi fade | Teks muncul bertahap saat halaman pertama dibuka |
| Nama tamu dari URL | `?to=NamaTamu` tampil otomatis di cover |
| Background music | Toggle ON/OFF, tombol selalu tampil di semua halaman |
| Countdown dinamis | Hitung mundur otomatis ke tanggal pernikahan |
| Profil mempelai | Foto + nama + nama orang tua |
| Detail acara | Akad & Resepsi dengan ikon |
| Google Maps embed | Peta lokasi venue langsung di halaman |
| Timeline kisah cinta | 5 momen penting dengan desain vertikal |
| Galeri + lightbox | 6 foto, klik buka full, navigasi keyboard ← → Esc |
| Form RSVP | Validasi JS, simpan ke localStorage, ucapan tampil live |
| Bagikan via WhatsApp | Tombol share dengan pesan otomatis |
| Animasi scroll | Elemen muncul smooth saat di-scroll (IntersectionObserver) |
| OG Image 1200×630 | Preview elegan saat link dibagikan di WA/FB/Twitter |
| Responsive 100% | Tampil optimal di HP, tablet, dan desktop |
| Tanpa backend | Fully static, jalan di GitHub Pages gratis |

---

## 💰 Rekomendasi Harga Jual

| Paket | Harga | Termasuk |
|---|---|---|
| Basic | Rp 150.000 | Template + ganti nama & tanggal |
| Standard | Rp 300.000 | + Pasang foto + hosting GitHub Pages |
| Premium | Rp 500.000 | + Domain custom + foto + lagu + revisi 2x |

---

*Template Wedding Digital Premium — Fully Static, No Backend Required*
