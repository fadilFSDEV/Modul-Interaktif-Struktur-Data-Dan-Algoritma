# Lab Informatika — Modul Interaktif Struktur Data & Algoritma Pemrograman

Portal praktikum interaktif berbahasa Indonesia untuk dua mata praktikum pemrograman **Java**:
1. **Lab Struktur Data (Modul 1–6):** Generics & Enum, ArrayList & LinkedList, Stack & Queue, Binary Tree & Binary Search Tree, HashMap & Hash Function, serta Graf (BFS & DFS) dengan studi kasus bertahap **Food Ordering System**.
2. **Lab Algoritma Pemrograman (Modul 1–6):** Bubble & Selection Sort, Insertion & Shell Sort, Merge & Quick Sort, Linear/Binary/Interpolation Search, Fibonacci DP & Greedy, serta Array-Based BST & Huffman Coding dengan studi kasus **Z-App Platform**.

## Fitur Utama

- **12 Modul Praktikum Lengkap:** Materi teori mendalam, tabel kompleksitas & API Java, perbandingan kelebihan/batasan, contoh kode Java terstruktur, serta penelusuran algoritma langkah demi langkah.
- **12 Simulator Visual Interaktif:** Tertanam langsung di tengah bacaan setiap modul untuk memvisualisasikan struktur memori, pointer node, traversal pohon/graf, serta pertukaran elemen algoritma.
- **Codelab & Tantangan Praktikum:** Latihan melengkapi kode Java (termasuk dukungan multi-Codelab sesuai modul resmi) serta tantangan proyek dengan pengecekan rubrik otomatis.
- **Kuis Evaluasi & Rekap Nilai:** Soal evaluasi per modul mengikuti skala penilaian resmi masing-masing laboratorium (`A–E` untuk Struktur Data dan `SSS–D` untuk Algoritma Pemrograman).
- **3 Tema Nyaman Mata:** Mendukung tema **Malam** (default gelap), **Zamrud**, dan **Sepia** (kertas hangat bebas latar putih menyilaukan).

## Struktur Proyek

```text
src/
├── components/       # Komponen ruang baca, codelab, kuis, dan simulator visual
│   └── simulators/   # 6 simulator Struktur Data & 6 simulator Algoritma
├── data/             # Kurikulum, materi lengkap, codelab, tantangan, dan soal kuis
├── types/            # Definisi tipe data TypeScript
├── utils/            # Sistem penilaian, penyimpanan localStorage, dan manajemen tema
├── views/            # Halaman utama (Beranda, Ruang Modul, Rekap Nilai)
├── App.tsx           # Navigasi aplikasi utama
├── index.css         # Konfigurasi token tema dan tipografi Tailwind CSS
└── main.tsx          # Titik masuk aplikasi React
```

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

## Build Produksi (Vercel)

```bash
npm run build
```
