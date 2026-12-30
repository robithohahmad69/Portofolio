# DESIGN.md — Style Design Portofolio

Gaya **terinspirasi Apple**: bersih, lega, lembut. Jangan memakai logo, ikon, atau aset resmi Apple.

## 1. Prinsip
1. Jelas, konten utama, dekorasi minim.
2. Putih di light, hitam di dark. **Tanpa gradasi.**
3. Biru hanya untuk aksi. Hijau hanya untuk toggle aktif.
4. Liquid glass hanya pada navigasi dan kontrol, bukan kartu.

## 2. Warna
| Variabel | Light | Dark |
|---|---|---|
| `--bg` | `#ffffff` | `#000000` |
| `--card` | `#f2f2f7` | `#1c1c1e` |
| `--text` | `#000000` | `#ffffff` |
| `--muted` | `#6c6c70` | `#98989f` |
| `--blue` | `#0071e3` | `#0a84ff` |

## 3. Tipografi
`-apple-system, "SF Pro Text/Display", "Inter", "Segoe UI"`. Body `17px`, H1 `2.5–4.5rem`, H2 `2.125–3rem`, H3 `1.375rem`.

## 4. Ukuran dan layout
- Kelipatan 4/8px, lebar konten `860px`
- Area sentuh minimal `44px`, tombol utama `50px`
- Kartu radius `28px`, tombol dan segmented control `999px`
- Hamburger pada `<= 760px`

## 5. Interaksi dan hook
- Beranda: headline pancingan, dua CTA, tiga kartu angka otomatis
- Tiap halaman diakhiri kartu "Selanjutnya"
- Tekan: mengecil `0.95–0.98`. Hover: naik `4px`
- Spring `cubic-bezier(.32,.72,0,1)`, pop `cubic-bezier(.34,1.56,.64,1)`
- Toggle iOS 26: track `64x28`, knob `39x24`
- Hormati `prefers-reduced-motion` dan `prefers-reduced-transparency`
