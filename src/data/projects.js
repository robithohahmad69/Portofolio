// Halaman Projek (Projects)
// Satu objek = satu projek. Gambar ada di public/projek/
export const projects = [
  {
    title: ["CampusSpace Backend", "CampusSpace Backend"],
    desc: [
      "Layanan REST API reservasi fasilitas kampus berbasis Go, Fiber v2, dan PostgreSQL untuk mencegah double booking lewat transaksi ACID, row-level locking (SELECT ... FOR UPDATE), SHA-256 Idempotency-Key, RBAC, serta audit trail booking_logs.",
      "Campus facility reservation REST API built with Go, Fiber v2, and PostgreSQL to prevent double bookings using ACID transactions, row-level locking (SELECT ... FOR UPDATE), SHA-256 Idempotency-Key, RBAC, and booking_logs audit trails.",
    ],
    image: "projek/campusspace-backend.webp",
    tags: ["Go", "Fiber v2", "PostgreSQL", "REST API"],
    link: "https://github.com/robithohahmad69/CampusSpace-Backend",
  },
  {
    title: ["BABA FARM Surabaya", "BABA FARM Surabaya"],
    desc: [
      "Website katalog dan transaksi untuk penyedia benih, pakan, serta perlengkapan budidaya ikan lele. Dilengkapi halaman pelanggan (katalog, artikel, keranjang, riwayat transaksi) dan dashboard admin dengan desain glassmorphism yang responsif.",
      "Web platform for a catfish farming supplier offering seeds, feed, and equipment. Features customer-facing pages (catalog, blog, cart, transaction history) and an admin dashboard with a responsive glassmorphism UI.",
    ],
    image: "projek/baba-farm.webp",
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    link: "https://baba-farm.vercel.app",
  },
  {
    title: ["Bank Customer Churn Classification", "Bank Customer Churn Classification"],
    desc: [
      "Aplikasi web Flask untuk mempresentasikan pipeline machine learning klasifikasi Decision Tree dengan SMOTE dan RUS pada 10.000 data nasabah bank, lengkap dengan evaluasi dan kurva ROC; saya menangani modul evaluasi.",
      "Flask web app presenting a Decision Tree churn pipeline with SMOTE and RUS on 10,000 bank customer records, including evaluation metrics and ROC curves; I owned the evaluation module.",
    ],
    image: "projek/bank-churn.webp",
    tags: ["Flask", "Python", "Scikit-Learn", "Decision Tree"],
    link: "https://robithohahmad69.github.io/bank-churn-machine-learning/",
  },
  {
    title: ["WisataKita", "WisataKita"],
    desc: [
      "Prototipe aplikasi mobile 19 layar untuk pariwisata lokal Jawa Timur dan tiket digital Pokdarwis, mencakup eksplorasi destinasi, pemesanan tiket, pemandu lokal, hingga dashboard Mitra Pokdarwis (dirancang lewat Stitch & Figma Make).",
      "A 19-screen mobile app prototype for local East Java tourism and Pokdarwis digital ticketing, covering destination exploration, ticketing, local guides, and a Mitra Pokdarwis dashboard (designed with Stitch & Figma Make).",
    ],
    image: "projek/wisatakita.webp",
    tags: ["Figma", "Stitch", "UI/UX", "Mobile Prototype"],
    link: "https://wisatakita.vercel.app",
  },
];
