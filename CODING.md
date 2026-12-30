# CODING.md — Panduan Coding Web Portofolio

## 1. Konteks
- Pemilik: Robithoh (Robi), mahasiswa D4 Teknik Informatika, Universitas Airlangga.
- Tujuan: portofolio multi-halaman yang menampilkan profil, perjalanan (metode STAR), projek, skill, dan kontak.
- Tingkat: pemilik masih belajar. Jelaskan kode dalam Bahasa Indonesia yang sederhana.

## 2. Stack
- Vite + React (JavaScript, bukan TypeScript)
- CSS biasa dengan CSS variables. Tanpa Tailwind, tanpa library UI atau animasi.
- Deploy: Vercel atau Netlify (build `npm run build`, output `dist`)

## 3. Struktur folder
```
portofolio/
├── index.html
├── vite.config.js      # base: './'
├── package.json
├── public/             # foto dan gambar projek
└── src/
    ├── main.jsx        # titik masuk React
    ├── App.jsx         # semua komponen dan logika
    ├── data.js         # semua konten
    └── style.css       # semua styling
```

## 4. Halaman (satu bagian = satu halaman)
Routing memakai hash (`#/nama`) dengan event `hashchange`, tanpa library tambahan.

| Alamat | Isi |
|---|---|
| `#/home` | Foto/inisial, nama, tagline, tombol ajakan |
| `#/about` | Chat ala iMessage |
| `#/journey` | Pengalaman, kartu STAR |
| `#/projects` | Grid kartu projek |
| `#/skills` | Ikon ala aplikasi |
| `#/contact` | Tombol kontak |

Navigasi: navbar di layar lebar, hamburger di layar `<= 720px`. Halaman aktif diberi warna aksen.

## 5. Bentuk data (`src/data.js`)
Teks dua bahasa selalu `["Indonesia", "English"]`. Indeks 0 = ID, 1 = EN.

```js
export const DATA = {
  name: "", brand: "", photo: "",
  text: { /* navHome, navAbout, navJourney, navProjects, navSkills, navContact,
             tagline, cta, aboutTitle, journeyTitle, projectsTitle,
             skillsTitle, contactTitle, contactText */ },
  chat:     [{ who: "them" | "me", t: ["", ""] }],
  stories:  [{ title: [], date: "", s: [], t: [], a: [], r: [], tags: [], link: "" }],
  projects: [{ title: [], desc: [], image: "", tags: [], link: "" }],
  skills:   [{ icon: "", color: "", name: "", level: [] }],
  contacts: [{ label: "", url: "" }],
};
```

## 6. Komponen
| Komponen | Tugas |
|---|---|
| `useInView` | Hook: mendeteksi elemen terlihat (IntersectionObserver) |
| `Reveal` | Animasi muncul saat scroll |
| `Chat` | Bubble percakapan |
| `Story` | Kartu STAR, menyimpan state tahap aktif |
| `Project` | Kartu projek |
| `App` | State bahasa, tema, halaman aktif, dan menu |

## 7. Aturan coding
- Mengubah isi `data.js` tidak boleh merusak tata letak: teks panjang harus turun baris, gambar berasio tetap, data kosong tidak boleh error.
- Konten hanya di `data.js`, jangan ditulis langsung di komponen.
- Warna hanya lewat CSS variables. Ikuti `DESIGN.md`.
- Pakai functional component dan hooks.
- `localStorage` selalu dibungkus `try/catch`.
- Link eksternal memakai `rel="noopener noreferrer"`.
- Gambar wajib punya `alt`, tombol ikon wajib punya `aria-label`.
- Jangan mengarang pengalaman, angka, atau pencapaian. Biarkan `[placeholder]`.
- Jangan menambah dependency tanpa bertanya.

## 8. Tahapan kerja
Kerjakan **satu fase saja**, jelaskan perubahannya, lalu **berhenti dan tunggu konfirmasi**.
Kalau file sudah ada, periksa dan perbaiki. Jangan ditimpa dari nol.

| Fase | Pekerjaan | Checkpoint |
|---|---|---|
| 1 | Setup Vite + React dan struktur folder | `npm run dev` berjalan |
| 2 | `data.js` dan variabel warna | Tidak ada error di console |
| 3 | Navbar, hamburger, routing, dark/light, ID/EN | Pilihan tersimpan setelah refresh |
| 4 | Hero dan Chat | Bubble muncul berurutan |
| 5 | Perjalanan (STAR) | Tombol S, T, A, R mengganti isi |
| 6 | Projek, Skill, Kontak | Rapi dengan atau tanpa gambar |
| 7 | Responsif dan aksesibilitas | Aman di 375px, bisa dipakai dengan keyboard |
| 8 | Build dan deploy | `npm run build` sukses |

## 9. Prompt awal
```
Baca CODING.md dan DESIGN.md. Periksa isi project saat ini, lalu kerjakan
Fase 1 saja. Jelaskan dengan bahasa sederhana apa yang kamu lakukan,
kemudian tunggu konfirmasi saya sebelum lanjut.
```
