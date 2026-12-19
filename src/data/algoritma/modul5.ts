import type { CodelabExercise, ModuleDefinition } from '../../types';

const fibonacciSearchCodelab: CodelabExercise = {
  title: 'Task 1 — Fibonacci Search',
  fileName: 'FibonacciSearch.java',
  context:
    'Lengkapi implementasi algoritma Fibonacci Search pada array terurut {10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 100} untuk mencari nilai target 100 sesuai Task 1 Codelab Modul 5.',
  instructions:
    'Isi 8 bagian rumpang pada pembangkitan bilangan Fibonacci, offset awal, pergeseran 1 langkah vs 2 langkah turun, serta pemeriksaan elemen sisa terakhir.',
  blanks: {
    t1_b1: {
      id: 't1_b1',
      acceptedAnswers: ['fibMMm2 + fibMMm1', 'fibMMm1 + fibMMm2'],
      placeholder: 'jumlah fib',
      hint: 'Bilangan Fibonacci berikutnya adalah penjumlahan dua bilangan sebelumnya.',
      widthCh: 18,
    },
    t1_b2: {
      id: 't1_b2',
      acceptedAnswers: ['fibM < n', 'fibM<n'],
      placeholder: 'kondisi',
      hint: 'Cari bilangan Fibonacci terkecil yang >= n dengan mengulang selama fibM < n.',
      widthCh: 10,
    },
    t1_b3: {
      id: 't1_b3',
      acceptedAnswers: ['-1'],
      placeholder: '-1',
      hint: 'Inisialisasi penanda bagian kiri yang tereliminasi (offset) dengan -1.',
      widthCh: 5,
    },
    t1_b4: {
      id: 't1_b4',
      acceptedAnswers: ['fibM > 1', 'fibM>1'],
      placeholder: 'kondisi',
      hint: 'Loop utama berjalan selama rentang Fibonacci fibM > 1.',
      widthCh: 10,
    },
    t1_b5: {
      id: 't1_b5',
      acceptedAnswers: ['fibMMm1'],
      placeholder: 'turun 1',
      hint: 'Saat arr[i] < x, geser deret turun 1 tingkat: fibM = fibMMm1.',
      widthCh: 9,
    },
    t1_b6: {
      id: 't1_b6',
      acceptedAnswers: ['i'],
      placeholder: 'idx',
      hint: 'Perbarui batas eliminasi kiri menjadi offset = i.',
      widthCh: 5,
    },
    t1_b7: {
      id: 't1_b7',
      acceptedAnswers: ['fibMMm2'],
      placeholder: 'turun 2',
      hint: 'Saat arr[i] > x, geser deret turun 2 tingkat: fibM = fibMMm2.',
      widthCh: 9,
    },
    t1_b8: {
      id: 't1_b8',
      acceptedAnswers: ['offset + 1', 'offset+1'],
      placeholder: 'indeks sisa',
      hint: 'Jika elemen tunggal terakhir cocok, kembalikan indeks offset + 1.',
      widthCh: 11,
    },
  },
  lines: [
    { lineNumber: 1, parts: [{ type: 'text', value: 'public class FibonacciSearch {' }] },
    { lineNumber: 2, parts: [{ type: 'text', value: '    public static int fibonacciSearch(int[] arr, int x, int n) {' }] },
    {
      lineNumber: 3,
      parts: [
        { type: 'text', value: '        int fibMMm2 = 0, fibMMm1 = 1, fibM = ' },
        { type: 'blank', blankId: 't1_b1' },
        { type: 'text', value: ';' },
      ],
    },
    {
      lineNumber: 4,
      parts: [
        { type: 'text', value: '        while (' },
        { type: 'blank', blankId: 't1_b2' },
        { type: 'text', value: ') { fibMMm2 = fibMMm1; fibMMm1 = fibM; fibM = fibMMm2 + fibMMm1; }' },
      ],
    },
    {
      lineNumber: 5,
      parts: [
        { type: 'text', value: '        int offset = ' },
        { type: 'blank', blankId: 't1_b3' },
        { type: 'text', value: ';' },
      ],
    },
    {
      lineNumber: 6,
      parts: [
        { type: 'text', value: '        while (' },
        { type: 'blank', blankId: 't1_b4' },
        { type: 'text', value: ') {' },
      ],
    },
    { lineNumber: 7, parts: [{ type: 'text', value: '            int i = Math.min(offset + fibMMm2, n - 1);' }] },
    { lineNumber: 8, parts: [{ type: 'text', value: '            if (arr[i] < x) {' }] },
    {
      lineNumber: 9,
      parts: [
        { type: 'text', value: '                fibM = ' },
        { type: 'blank', blankId: 't1_b5' },
        { type: 'text', value: '; fibMMm1 = fibMMm2; fibMMm2 = fibM - fibMMm1;' },
      ],
    },
    {
      lineNumber: 10,
      parts: [
        { type: 'text', value: '                offset = ' },
        { type: 'blank', blankId: 't1_b6' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 11, parts: [{ type: 'text', value: '            } else if (arr[i] > x) {' }] },
    {
      lineNumber: 12,
      parts: [
        { type: 'text', value: '                fibM = ' },
        { type: 'blank', blankId: 't1_b7' },
        { type: 'text', value: '; fibMMm1 = fibMMm1 - fibMMm2; fibMMm2 = fibM - fibMMm1;' },
      ],
    },
    { lineNumber: 13, parts: [{ type: 'text', value: '            } else return i;' }] },
    { lineNumber: 14, parts: [{ type: 'text', value: '        }' }] },
    {
      lineNumber: 15,
      parts: [
        { type: 'text', value: '        if (fibMMm1 == 1 && offset + 1 < n && arr[offset + 1] == x) return ' },
        { type: 'blank', blankId: 't1_b8' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 16, parts: [{ type: 'text', value: '        return -1;' }] },
    { lineNumber: 17, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 18, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 19, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
    { lineNumber: 20, parts: [{ type: 'text', value: '        int[] arr = {10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 100};' }] },
    { lineNumber: 21, parts: [{ type: 'text', value: '        System.out.println("Element found at index: " + fibonacciSearch(arr, 100, arr.length));' }] },
    { lineNumber: 22, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 23, parts: [{ type: 'text', value: '}' }] },
  ],
  expectedOutput: [
    'Element found at index: 10',
    '',
    'Process finished with exit code 0',
  ],
};

const greedyCoinChangeCodelab: CodelabExercise = {
  title: 'Task 2 — Greedy Coin Change',
  fileName: 'GreedyCoinChange.java',
  context:
    'Lengkapi program penukaran koin menggunakan algoritma Greedy dengan denominasi terurut menurun {100, 50, 25, 10, 5, 1} untuk target 286 sesuai Task 2 Codelab Modul 5.',
  instructions:
    'Isi 5 bagian rumpang pada inisialisasi sisa, iterasi array koin, syarat while Greedy, pengurangan sisa, serta validasi solusi tepat.',
  blanks: {
    t2_b1: {
      id: 't2_b1',
      acceptedAnswers: ['amount'],
      placeholder: 'target',
      hint: 'Inisialisasi nilai sisa awal (remaining) sama dengan amount.',
      widthCh: 8,
    },
    t2_b2: {
      id: 't2_b2',
      acceptedAnswers: ['coins'],
      placeholder: 'array',
      hint: 'Iterasi seluruh pecahan dari terbesar ke terkecil pada array coins.',
      widthCh: 7,
    },
    t2_b3: {
      id: 't2_b3',
      acceptedAnswers: ['remaining >= coin', 'remaining>=coin'],
      placeholder: 'syarat greedy',
      hint: 'Ambil koin selama sisa jumlah masih mencukupi (remaining >= coin).',
      widthCh: 17,
    },
    t2_b4: {
      id: 't2_b4',
      acceptedAnswers: ['coin'],
      placeholder: 'pecahan',
      hint: 'Kurangi nilai remaining sebesar denominasi coin yang diambil.',
      widthCh: 7,
    },
    t2_b5: {
      id: 't2_b5',
      acceptedAnswers: ['remaining == 0', 'remaining==0'],
      placeholder: 'cek tuntas',
      hint: 'Solusi tepat tercapai apabila sisa akhir habis (remaining == 0).',
      widthCh: 15,
    },
  },
  lines: [
    { lineNumber: 1, parts: [{ type: 'text', value: 'public class GreedyCoinChange {' }] },
    { lineNumber: 2, parts: [{ type: 'text', value: '    public static void findMinCoins(int[] coins, int amount) {' }] },
    {
      lineNumber: 3,
      parts: [
        { type: 'text', value: '        int remaining = ' },
        { type: 'blank', blankId: 't2_b1' },
        { type: 'text', value: ', totalCoins = 0;' },
      ],
    },
    { lineNumber: 4, parts: [{ type: 'text', value: '        System.out.print("Coins selected: ");' }] },
    {
      lineNumber: 5,
      parts: [
        { type: 'text', value: '        for (int coin : ' },
        { type: 'blank', blankId: 't2_b2' },
        { type: 'text', value: ') {' },
      ],
    },
    {
      lineNumber: 6,
      parts: [
        { type: 'text', value: '            while (' },
        { type: 'blank', blankId: 't2_b3' },
        { type: 'text', value: ') {' },
      ],
    },
    {
      lineNumber: 7,
      parts: [
        { type: 'text', value: '                remaining -= ' },
        { type: 'blank', blankId: 't2_b4' },
        { type: 'text', value: '; totalCoins++;' },
      ],
    },
    { lineNumber: 8, parts: [{ type: 'text', value: '                System.out.print(coin + " ");' }] },
    { lineNumber: 9, parts: [{ type: 'text', value: '            }' }] },
    { lineNumber: 10, parts: [{ type: 'text', value: '        }' }] },
    {
      lineNumber: 11,
      parts: [
        { type: 'text', value: '        if (' },
        { type: 'blank', blankId: 't2_b5' },
        { type: 'text', value: ') System.out.println("\\nTotal coins: " + totalCoins);' },
      ],
    },
    { lineNumber: 12, parts: [{ type: 'text', value: '        else System.out.println("\\nTidak ada solusi tepat!");' }] },
    { lineNumber: 13, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 14, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 15, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
    { lineNumber: 16, parts: [{ type: 'text', value: '        findMinCoins(new int[]{100, 50, 25, 10, 5, 1}, 286);' }] },
    { lineNumber: 17, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 18, parts: [{ type: 'text', value: '}' }] },
  ],
  expectedOutput: [
    'Coins selected: 100 100 50 25 10 1 ',
    'Total coins: 6',
    '',
    'Process finished with exit code 0',
  ],
};

export const algoritmaModul5: ModuleDefinition = {
  labId: 'algoritma',
  id: 5,
  code: 'Modul 05',
  title: 'Fibonacci Search & Greedy Algorithm',
  shortTitle: 'Fibonacci & Greedy',
  subtitle: 'Pencarian Terurut Berbasis Deret Fibonacci O(log n) & Optimasi Lokal Greedy Coin Change',
  keywords: ['Fibonacci Search', 'Offset & Lokalitas Cache', 'Greedy Choice Property', 'Coin Change'],
  learningGoal:
    'Memahami pembagian ruang pencarian menggunakan deret Fibonacci tanpa operasi pembagian, melacak variabel fibM/fibMMm1/fibMMm2/offset, serta menerapkan dan mengevaluasi batas optimalitas Greedy Algorithm.',
  concepts: [
    {
      title: 'Fibonacci Search (Tanpa Pembagian & Ramah Cache)',
      summary:
        'Memanfaatkan tiga bilangan berurutan pada deret Fibonacci (fibM, fibMMm1, fibMMm2) serta offset untuk memeriksa data terurut hanya dengan penjumlahan dan pengurangan dalam O(log n).',
      analogy:
        'Membelah ruang pencarian menurut rasio emas Fibonacci (~38% : 62%) tanpa pernah memakai operasi bagi (/) yang mahal pada perangkat keras tertentu.',
    },
    {
      title: 'Paradigma Greedy & Penerapan Klasiknya',
      summary:
        'Mengambil pilihan lokal terbaik pada tiap langkah tanpa menoleh ke belakang (no backtracking). Menjadi dasar Algoritma Prim & Kruskal (MST), Dijkstra, Activity Selection, dan Huffman Coding.',
      analogy:
        'Kasir selalu menyerahkan lembar uang pecahan terbesar yang masih muat terhadap sisa kembalian saat itu juga.',
    },
    {
      title: 'Syarat Optimalitas & Validasi Solusi Greedy',
      summary:
        'Hanya optimal global bila memenuhi Greedy Choice Property & Optimal Substructure. Wajib memeriksa remaining != 0 untuk mendeteksi kasus "Tidak ada solusi" serta mewaspadai koin non-kanonik.',
      analogy:
        'Pada koin {4, 3, 1} untuk target 6, rakus mengambil koin 4 memaksa 4+1+1 (3 koin), kalah dari solusi Dynamic Programming 3+3 (2 koin).',
    },
  ],
  lessonIntro: [
    {
      id: 'algo-m5-fibo',
      title: 'Fibonacci Search: Deret F(0)..F(8), Lokalitas Memori & Tabel Pelacakan',
      paragraphs: [
        'Deret Fibonacci didefinisikan secara rekurensi sebagai F(0) = 0, F(1) = 1, dan F(k) = F(k - 1) + F(k - 2), menghasilkan barisan awal: F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8, F(7)=13, F(8)=21. Fibonacci Search memilih bilangan Fibonacci terkecil fibM >= n beserta dua bilangan pendahulunya (fibMMm1 dan fibMMm2), serta menginisialisasi offset = -1 sebagai batas elemen kiri yang telah dibuang.',
        'Selain menghindari instruksi pembagian aritmetika (/), Fibonacci Search memeriksa titik-titik yang jaraknya lebih berdekatan di bagian awal sehingga memiliki lokalitas cache CPU dan media penyimpanan sekuensial (disk/pita magnetik) yang sangat baik.',
      ],
      table: {
        caption: 'Pelacakan Lengkap Fibonacci Search Mencari x = 80 pada {10, 22, 35, 40, 45, 50, 80, 100} (n = 8)',
        headers: ['Langkah', 'fibM, fibMMm1, fibMMm2', 'offset', 'Indeks i = min(offset + fibMMm2, 7)', 'Perbandingan & Aksi'],
        rows: [
          ['Inisialisasi', '8, 5, 3 (F(6)=8 >= 8)', '-1', '—', 'Mulai pencarian selama fibM > 1'],
          ['Iterasi 1', '8, 5, 3', '-1', 'min(-1 + 3, 7) = 2', 'arr[2] = 35 < 80 → turun 1 tingkat (5, 3, 2), offset = 2'],
          ['Iterasi 2', '5, 3, 2', '2', 'min(2 + 2, 7) = 4', 'arr[4] = 45 < 80 → turun 1 tingkat (3, 2, 1), offset = 4'],
          ['Iterasi 3', '3, 2, 1', '4', 'min(4 + 1, 7) = 5', 'arr[5] = 50 < 80 → turun 1 tingkat (2, 1, 1), offset = 5'],
          ['Iterasi 4', '2, 1, 1', '5', 'min(5 + 1, 7) = 6', 'arr[6] = 80 == 80 → Ditemukan tepat pada indeks 6!'],
        ],
      },
      codeExample: {
        title: 'Implementasi Lengkap FibonacciSearch.java',
        code: `public class FibonacciSearch {
    public static int fibonacciSearch(int[] arr, int x, int n) {
        int fibMMm2 = 0;
        int fibMMm1 = 1;
        int fibM = fibMMm2 + fibMMm1;

        while (fibM < n) {
            fibMMm2 = fibMMm1;
            fibMMm1 = fibM;
            fibM = fibMMm2 + fibMMm1;
        }

        int offset = -1;
        while (fibM > 1) {
            int i = Math.min(offset + fibMMm2, n - 1);
            if (arr[i] < x) {
                fibM = fibMMm1;
                fibMMm1 = fibMMm2;
                fibMMm2 = fibM - fibMMm1;
                offset = i;
            } else if (arr[i] > x) {
                fibM = fibMMm2;
                fibMMm1 = fibMMm1 - fibMMm2;
                fibMMm2 = fibM - fibMMm1;
            } else {
                return i;
            }
        }
        if (fibMMm1 == 1 && offset + 1 < n && arr[offset + 1] == x) {
            return offset + 1;
        }
        return -1;
    }
}`,
      },
    },
    {
      id: 'algo-m5-greedy',
      title: 'Greedy Algorithm: Penerapan Klasik, Validasi Solusi & Tabel Target 286',
      paragraphs: [
        'Greedy Algorithm memecahkan persoalan optimasi langkah demi langkah dengan selalu mengambil keputusan yang tampak paling menguntungkan saat itu juga (locally optimal choice). Berbeda dari Dynamic Programming atau Backtracking yang meninjau ulang berbagai kombinasi cabang, Greedy tidak pernah membatalkan keputusan yang sudah diambil.',
        'Dalam ilmu komputer, strategi Greedy terbukti menghasilkan solusi optimal pada banyak masalah klasik: Minimum Spanning Tree (Algoritma Prim & Kruskal), jalur terpendek bobot non-negatif (Dijkstra), penjadwalan ruang kelas (Activity Selection), serta pohon kompresi Huffman. Pada Coin Change Problem, setelah loop seluruh pecahan selesai, wajib diperiksa apakah remaining != 0: jika masih bersisa (misalnya hanya punya koin {500, 200} untuk kembalian 300), program harus melaporkan "Tidak ada solusi tepat".',
      ],
      table: {
        caption: 'Pelacakan 6 Langkah Greedy Coin Change untuk Target = 286 dengan Pecahan {100, 50, 25, 10, 5, 1}',
        headers: ['Langkah', 'Sisa Sebelum', 'Koin Terbesar yang Muat', 'Sisa Sesudah', 'Akumulasi Koin'],
        rows: [
          ['Langkah 1', '286', '100', '186', '[100] (1 koin)'],
          ['Langkah 2', '186', '100', '86', '[100, 100] (2 koin)'],
          ['Langkah 3', '86', '50', '36', '[100, 100, 50] (3 koin)'],
          ['Langkah 4', '36', '25', '11', '[100, 100, 50, 25] (4 koin)'],
          ['Langkah 5', '11', '10', '1', '[100, 100, 50, 25, 10] (5 koin)'],
          ['Langkah 6', '1', '1', '0 (Tuntas!)', '[100, 100, 50, 25, 10, 1] (Total 6 koin)'],
        ],
      },
      codeExample: {
        title: 'Implementasi GreedyCoinChange.java (Dengan Pemeriksaan "Tidak Ada Solusi")',
        code: `import java.util.ArrayList;
import java.util.List;

public class GreedyCoinChange {
    public static void solveCoinChange(int[] sortedCoinsDesc, int target) {
        int remaining = target;
        List<Integer> picked = new ArrayList<>();

        for (int coin : sortedCoinsDesc) {
            while (remaining >= coin) {
                remaining -= coin;
                picked.add(coin);
            }
        }

        if (remaining != 0) {
            System.out.println("Tidak ada solusi tepat! Sisa tidak terbayar: " + remaining);
        } else {
            System.out.println("Koin dipilih (" + picked.size() + "): " + picked);
        }
    }
}`,
      },
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Fibonacci Search & Greedy Coin Change',
    description:
      'Lacak pergeseran variabel fibM, fibMMm1, fibMMm2, dan offset secara visual, lalu bandingkan kasus optimal vs kasus jebakan (counterexample) pada Greedy Coin Change.',
    tasks: [
      'Pada tab Fibonacci Search, jalankan pencarian target 80 pada array 8 elemen dan perhatikan pembaruan offset.',
      'Pada tab Greedy Coin Change, uji target 286 serta kalkulator pecahan uang Rupiah.',
      'Uji preset Jebakan Greedy {4, 3, 1} dengan target 6 untuk membuktikan mengapa Greedy memilih 3 koin sedangkan solusi optimalnya 2 koin.',
    ],
  },
  lessonDeepDive: [
    {
      id: 'algo-m5-complexity',
      title: 'Analisis Kompleksitas & Perbandingan dengan Dynamic Programming',
      paragraphs: [
        'Fibonacci Search bekerja dalam kompleksitas waktu O(log n) dan ruang O(1), setara secara asimtotik dengan Binary Search. Sementara Greedy Coin Change bekerja sangat ringan dalam O(d + k) (d = banyaknya jenis denominasi terurut, k = banyaknya koin yang diambil) dengan memori O(1) bila langsung mencetak hasil.',
      ],
      table: {
        caption: 'Ringkasan Kompleksitas Fibonacci Search & Greedy Coin Change',
        headers: ['Algoritma', 'Best Case', 'Average Case', 'Worst Case', 'Space Complexity'],
        rows: [
          ['Fibonacci Search', 'O(1)', 'O(log n)', 'O(log n)', 'O(1)'],
          ['Greedy Coin Change', 'O(d)', 'O(d + k)', 'O(d + k)', 'O(1)'],
        ],
      },
      prosCons: {
        title: 'Kelebihan & Batasan Fibonacci Search serta Greedy Algorithm',
        pros: [
          'Fibonacci Search hanya membutuhkan operasi tambah dan kurang serta ramah terhadap lokalitas memori sekuensial.',
          'Greedy Algorithm sangat cepat, ringkas, dan optimal pada sistem mata uang kanonik resmi ( seperti Rupiah atau US Cent).',
        ],
        cons: [
          'Fibonacci Search memiliki konstanta faktor sedikit lebih banyak langkah dibanding Binary Search (log_φ n ≈ 1.44 log₂ n).',
          'Greedy gagal menjamin solusi optimal global pada masalah tanpa Greedy Choice Property (seperti 0/1 Knapsack atau koin non-kanonik {4, 3, 1}).',
        ],
      },
    },
  ],
  codelab: fibonacciSearchCodelab,
  codelabs: [fibonacciSearchCodelab, greedyCoinChangeCodelab],
  challenge: {
    title: 'Demo Modul 5: Z-App Smart Username Fibonacci Search & Rupiah Payment Optimizer',
    projectName: 'Proyek Z-App Platform (Modul 5)',
    scenario:
      'Sesuai spesifikasi penuh Demo Modul 5, bangun dua fitur pintar Z-App sekaligus dalam satu modul terintegrasi: (Task 1) Pencarian akun pengguna terurut String[] menggunakan Fibonacci Search (memakai compareTo, mencetak status fibM, fibMMm1, fibMMm2, offset di tiap langkah, menghitung jumlah perbandingan, dan menangani akun tidak ditemukan), serta (Task 2) Kalkulator kembalian Z-App Shop berbasis Greedy Algorithm untuk pecahan Rupiah!',
    requirements: [
      'Implementasikan fibonacciSearchUser(String[] users, String target) pada array String terurut memakai compareTo(), cetak fibM, fibMMm1, fibMMm2, offset tiap iterasi, dan hitung comparisons++.',
      'Tangani dengan benar kasus ketika username ditemukan (termasuk pengecekan sisa offset + 1) maupun tidak ditemukan (-1).',
      'Implementasikan calculateRupiahChange(int hargaProduk, int uangDibayar) dengan denominasi {100000, 50000, 20000, 10000, 5000, 2000, 1000}.',
      'Validasi jika uangDibayar < hargaProduk (pembayaran kurang), cetak setiap pecahan yang dipilih beserta sisa saldo per langkah, serta cetak total lembar/koin.',
    ],
    starterCode: `public class ZAppSmartPayment {
    private static final int[] RUPIAH = {100000, 50000, 20000, 10000, 5000, 2000, 1000};

    // Task 1: Fibonacci Search pada String[] username terurut
    public static int fibonacciSearchUser(String[] users, String target) {
        int n = users.length;
        int fibMMm2 = 0, fibMMm1 = 1, fibM = fibMMm2 + fibMMm1;
        while (fibM < n) {
            fibMMm2 = fibMMm1; fibMMm1 = fibM; fibM = fibMMm2 + fibMMm1;
        }
        int offset = -1, comparisons = 0;
        // TODO 1: Lengkapi loop while (fibM > 1) memakai compareTo(), cetak fibM/offset, hitung comparisons++
        return -1;
    }

    // Task 2: Greedy Coin/Note Change Rupiah
    public static int calculateRupiahChange(int hargaProduk, int uangDibayar) {
        // TODO 2: Validasi pembayaran kurang, lalu proses Greedy pecahan RUPIAH & cetak sisa tiap langkah
        return 0;
    }

    public static void main(String[] args) {
        String[] users = {"@adel", "@bima", "@citra", "@fadhil", "@kirana", "@nabila", "@reza", "@zahra"};
        fibonacciSearchUser(users, "@reza");
        calculateRupiahChange(22000, 100000);
    }
}`,
    solutionCode: `public class ZAppSmartPayment {
    private static final int[] RUPIAH = {100000, 50000, 20000, 10000, 5000, 2000, 1000};

    public static int fibonacciSearchUser(String[] users, String target) {
        int n = users.length;
        int fibMMm2 = 0, fibMMm1 = 1, fibM = fibMMm2 + fibMMm1;
        while (fibM < n) {
            fibMMm2 = fibMMm1;
            fibMMm1 = fibM;
            fibM = fibMMm2 + fibMMm1;
        }

        int offset = -1, comparisons = 0;
        while (fibM > 1) {
            int i = Math.min(offset + fibMMm2, n - 1);
            comparisons++;
            System.out.println("[FiboStep " + comparisons + "] fibM=" + fibM + ", fib1=" + fibMMm1
                    + ", fib2=" + fibMMm2 + ", offset=" + offset + " -> cek " + users[i]);
            int cmp = users[i].compareTo(target);
            if (cmp < 0) {
                fibM = fibMMm1;
                fibMMm1 = fibMMm2;
                fibMMm2 = fibM - fibMMm1;
                offset = i;
            } else if (cmp > 0) {
                fibM = fibMMm2;
                fibMMm1 = fibMMm1 - fibMMm2;
                fibMMm2 = fibM - fibMMm1;
            } else {
                System.out.println("User " + target + " ditemukan di indeks " + i + " (" + comparisons + " perbandingan)");
                return i;
            }
        }
        if (fibMMm1 == 1 && offset + 1 < n && users[offset + 1].equals(target)) {
            comparisons++;
            System.out.println("User " + target + " ditemukan di indeks " + (offset + 1) + " (" + comparisons + " perbandingan)");
            return offset + 1;
        }
        System.out.println("User " + target + " tidak ditemukan.");
        return -1;
    }

    public static int calculateRupiahChange(int hargaProduk, int uangDibayar) {
        if (uangDibayar < hargaProduk) {
            System.out.println("Pembayaran tidak mencukupi!");
            return -1;
        }
        int remaining = uangDibayar - hargaProduk;
        int totalNotes = 0;
        System.out.println("=== Kembalian Awal: Rp " + remaining + " ===");
        for (int denom : RUPIAH) {
            while (remaining >= denom) {
                remaining -= denom;
                totalNotes++;
                System.out.println("Ambil Rp " + denom + " -> Sisa: Rp " + remaining);
            }
        }
        if (remaining != 0) {
            System.out.println("Tidak ada pecahan pas untuk sisa Rp " + remaining);
        }
        System.out.println("Total lembar/koin: " + totalNotes);
        return totalNotes;
    }

    public static void main(String[] args) {
        String[] users = {"@adel", "@bima", "@citra", "@fadhil", "@kirana", "@nabila", "@reza", "@zahra"};
        fibonacciSearchUser(users, "@reza");
        calculateRupiahChange(22000, 100000);
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Mengimplementasikan Fibonacci Search pada String[] menggunakan compareTo() & Math.min(offset + fibMMm2, n - 1)',
        anyPatterns: ['Math\\.min\\s*\\(\\s*offset\\s*\\+\\s*fibMMm2[\\s\\S]*\\.compareTo'],
      },
      {
        id: 'r2',
        label: 'Mencetak pelacakan variabel Fibonacci serta menghitung comparisons++',
        anyPatterns: ['comparisons\\s*\\+\\+[\\s\\S]*System\\.out\\.print|System\\.out\\.print[\\s\\S]*comparisons\\s*\\+\\+'],
      },
      {
        id: 'r3',
        label: 'Memvalidasi pembayaran kurang (uangDibayar < hargaProduk)',
        anyPatterns: ['uangDibayar\\s*<\\s*hargaProduk'],
      },
      {
        id: 'r4',
        label: 'Menjalankan Greedy pada array RUPIAH dengan while (remaining >= ...) dan menghitung total lembar',
        anyPatterns: ['for\\s*\\([^)]*RUPIAH[^)]*\\)[\\s\\S]*while\\s*\\([^)]*>=[^)]*\\)[\\s\\S]*totalNotes\\s*\\+\\+'],
      },
    ],
    expectedOutput: [
      '[FiboStep 1] fibM=8, fib1=5, fib2=3, offset=-1 -> cek @citra',
      '[FiboStep 2] fibM=5, fib1=3, fib2=2, offset=2 -> cek @kirana',
      '[FiboStep 3] fibM=3, fib1=2, fib2=1, offset=4 -> cek @nabila',
      '[FiboStep 4] fibM=2, fib1=1, fib2=1, offset=5 -> cek @reza',
      'User @reza ditemukan di indeks 6 (4 perbandingan)',
      '=== Kembalian Awal: Rp 78000 ===',
      'Ambil Rp 50000 -> Sisa: Rp 28000',
      'Ambil Rp 20000 -> Sisa: Rp 8000',
      'Ambil Rp 5000 -> Sisa: Rp 3000',
      'Ambil Rp 2000 -> Sisa: Rp 1000',
      'Ambil Rp 1000 -> Sisa: Rp 0',
      'Total lembar/koin: 5',
    ],
  },
  quiz: [
    {
      id: 'algo-m5-q1',
      question: 'Apa keunggulan teknis Fibonacci Search dibandingkan Binary Search dari segi operasi aritmetika dan akses memori?',
      options: [
        'Dapat dijalankan langsung pada data tidak terurut',
        'Hanya menggunakan operasi penjumlahan & pengurangan (tanpa pembagian) serta memiliki lokalitas akses memori sekuensial yang baik',
        'Memiliki kompleksitas konstan O(1) di semua ukuran array',
        'Tidak memerlukan perbandingan nilai elemen',
      ],
      correctIndex: 1,
      explanation:
        'Fibonacci Search menentukan indeks cek memakai offset + fibMMm2 dan memperbarui rentang hanya lewat pengurangan bilangan Fibonacci tanpa operasi bagi (/).',
    },
    {
      id: 'algo-m5-q2',
      question: 'Apa fungsi variabel offset pada algoritma Fibonacci Search?',
      options: [
        'Menyimpan nilai target yang dicari',
        'Menandai indeks batas akhir bagian kiri array yang telah dieliminasi dari ruang pencarian',
        'Menghitung jumlah koin kembalian',
        'Menyimpan indeks terakhir array (n - 1)',
      ],
      correctIndex: 1,
      explanation:
        'offset (berawal dari -1) menandai batas elemen kiri yang sudah dibuang sehingga titik cek berikutnya dihitung relatif dari offset + fibMMm2.',
    },
    {
      id: 'algo-m5-q3',
      question: 'Dengan denominasi koin {100, 50, 25, 10, 5, 1} dan target 286, berapa jumlah total koin yang dipilih oleh Greedy Algorithm?',
      options: ['4 koin', '5 koin', '6 koin (100, 100, 50, 25, 10, 1)', '8 koin'],
      correctIndex: 2,
      explanation:
        '286 = 100 + 100 + 50 + 25 + 10 + 1, tepat 6 koin.',
    },
    {
      id: 'algo-m5-q4',
      question: 'Mengapa pada diagram alir Greedy Coin Change perlu diperiksa kondisi apakah remaining != 0 setelah seluruh pecahan selesai ditelusuri?',
      options: [
        'Untuk mendeteksi kasus "Tidak ada solusi tepat" ketika kombinasi pecahan yang tersedia tidak mampu membentuk nilai target secara pas',
        'Untuk mengurutkan ulang array koin dari kecil ke besar',
        'Karena variabel remaining selalu bernilai negatif',
        'Agar kompleksitas program menjadi O(n²)',
      ],
      correctIndex: 0,
      explanation:
        'Jika denominasi terkecil tidak habis membagi sisa nilai (mis. pecahan {500, 200} untuk target 300 menyisakan 100), remaining != 0 menandakan tidak ada solusi penukaran yang pas.',
    },
    {
      id: 'algo-m5-q5',
      question: 'Manakah contoh yang membuktikan Greedy Coin Change TIDAK selalu optimal untuk semua himpunan koin?',
      options: [
        'Koin {100, 50, 25, 10, 5, 1} untuk target 286',
        'Koin non-kanonik {4, 3, 1} untuk target 6 — Greedy mengambil 4+1+1 (3 koin), sedangkan solusi optimalnya 3+3 (2 koin)',
        'Koin {10, 5, 1} untuk target 15',
        'Koin {50, 20, 10} untuk target 80',
      ],
      correctIndex: 1,
      explanation:
        'Karena Greedy tidak melakukan backtracking, pilihan awal mengambil koin 4 mengunci sisa menjadi 2 (1+1 = total 3 koin), kalah dari kombinasi 3 + 3 (2 koin).',
    },
  ],
};
