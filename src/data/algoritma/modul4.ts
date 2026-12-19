import type { CodelabExercise, ModuleDefinition } from '../../types';

const linearSearchCodelab: CodelabExercise = {
  title: 'Task 1 — Linear Search',
  fileName: 'LinearSearch.java',
  context:
    'Lengkapi implementasi Linear Search untuk mencari nilai target 30 pada array acak {10, 12, 55, 30, 27, 44, 39, 77} sesuai Task 1 Codelab Modul 4 hal. 17.',
  instructions:
    'Isi 4 bagian rumpang pada batas perulangan, perbandingan target, nilai balik indeks saat ditemukan, dan nilai balik -1 saat tidak ditemukan.',
  blanks: {
    t1_b1: {
      id: 't1_b1',
      acceptedAnswers: ['data.length'],
      placeholder: 'panjang',
      hint: 'Pindai seluruh elemen dari indeks 0 hingga i < data.length.',
      widthCh: 12,
    },
    t1_b2: {
      id: 't1_b2',
      acceptedAnswers: ['target'],
      placeholder: 'var',
      hint: 'Bandingkan apakah elemen data[i] sama dengan nilai target.',
      widthCh: 8,
    },
    t1_b3: {
      id: 't1_b3',
      acceptedAnswers: ['i'],
      placeholder: 'idx',
      hint: 'Kembalikan indeks posisi ditemukannya elemen (i).',
      widthCh: 5,
    },
    t1_b4: {
      id: 't1_b4',
      acceptedAnswers: ['-1'],
      placeholder: '-1',
      hint: 'Kembalikan -1 apabila seluruh elemen telah diperiksa dan target tidak ada.',
      widthCh: 5,
    },
  },
  lines: [
    { lineNumber: 1, parts: [{ type: 'text', value: 'public class LinearSearch {' }] },
    { lineNumber: 2, parts: [{ type: 'text', value: '    public static int linearSearch(int[] data, int target) {' }] },
    {
      lineNumber: 3,
      parts: [
        { type: 'text', value: '        for (int i = 0; i < ' },
        { type: 'blank', blankId: 't1_b1' },
        { type: 'text', value: '; i++) {' },
      ],
    },
    {
      lineNumber: 4,
      parts: [
        { type: 'text', value: '            if (data[i] == ' },
        { type: 'blank', blankId: 't1_b2' },
        { type: 'text', value: ') {' },
      ],
    },
    {
      lineNumber: 5,
      parts: [
        { type: 'text', value: '                return ' },
        { type: 'blank', blankId: 't1_b3' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 6, parts: [{ type: 'text', value: '            }' }] },
    { lineNumber: 7, parts: [{ type: 'text', value: '        }' }] },
    {
      lineNumber: 8,
      parts: [
        { type: 'text', value: '        return ' },
        { type: 'blank', blankId: 't1_b4' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 9, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 10, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 11, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
    { lineNumber: 12, parts: [{ type: 'text', value: '        int[] arr = {10, 12, 55, 30, 27, 44, 39, 77};' }] },
    { lineNumber: 13, parts: [{ type: 'text', value: '        System.out.println("Element found at index: " + linearSearch(arr, 30));' }] },
    { lineNumber: 14, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 15, parts: [{ type: 'text', value: '}' }] },
  ],
  expectedOutput: [
    'Element found at index: 3',
    '',
    'Process finished with exit code 0',
  ],
};

const binarySearchCodelab: CodelabExercise = {
  title: 'Task 2 — Binary Search',
  fileName: 'BinarySearch.java',
  context:
    'Lengkapi implementasi Binary Search pada array terurut {8, 11, 19, 23, 45, 50, 67, 72} untuk mencari nilai target 67 sesuai Task 2 Codelab Modul 4 hal. 18.',
  instructions:
    'Isi 5 bagian rumpang pada inisialisasi batas low & high, perhitungan middle, perbandingan geser kanan, dan pembaruan batas atas high.',
  blanks: {
    t2_b1: {
      id: 't2_b1',
      acceptedAnswers: ['0'],
      placeholder: '0',
      hint: 'Batas bawah pencarian selalu dimulai dari indeks 0.',
      widthCh: 4,
    },
    t2_b2: {
      id: 't2_b2',
      acceptedAnswers: ['1'],
      placeholder: '1',
      hint: 'Batas atas awal adalah indeks terakhir array: data.length - 1.',
      widthCh: 4,
    },
    t2_b3: {
      id: 't2_b3',
      acceptedAnswers: ['high'],
      placeholder: 'var',
      hint: 'Indeks tengah dihitung dari (low + high) / 2.',
      widthCh: 6,
    },
    t2_b4: {
      id: 't2_b4',
      acceptedAnswers: ['<'],
      placeholder: 'op',
      hint: 'Jika data[middle] lebih kecil (<) dari target, geser batas bawah ke kanan (middle + 1).',
      widthCh: 4,
    },
    t2_b5: {
      id: 't2_b5',
      acceptedAnswers: ['middle - 1', 'middle-1'],
      placeholder: 'batas baru',
      hint: 'Jika data[middle] lebih besar dari target, persempit batas atas menjadi middle - 1.',
      widthCh: 11,
    },
  },
  lines: [
    { lineNumber: 1, parts: [{ type: 'text', value: 'public class BinarySearch {' }] },
    { lineNumber: 2, parts: [{ type: 'text', value: '    public static int binarySearch(int[] data, int target) {' }] },
    {
      lineNumber: 3,
      parts: [
        { type: 'text', value: '        int low = ' },
        { type: 'blank', blankId: 't2_b1' },
        { type: 'text', value: ', high = data.length - ' },
        { type: 'blank', blankId: 't2_b2' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 4, parts: [{ type: 'text', value: '        while (low <= high) {' }] },
    {
      lineNumber: 5,
      parts: [
        { type: 'text', value: '            int middle = (low + ' },
        { type: 'blank', blankId: 't2_b3' },
        { type: 'text', value: ') / 2;' },
      ],
    },
    { lineNumber: 6, parts: [{ type: 'text', value: '            if (data[middle] == target) return middle;' }] },
    {
      lineNumber: 7,
      parts: [
        { type: 'text', value: '            else if (data[middle] ' },
        { type: 'blank', blankId: 't2_b4' },
        { type: 'text', value: ' target) low = middle + 1;' },
      ],
    },
    {
      lineNumber: 8,
      parts: [
        { type: 'text', value: '            else high = ' },
        { type: 'blank', blankId: 't2_b5' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 9, parts: [{ type: 'text', value: '        }' }] },
    { lineNumber: 10, parts: [{ type: 'text', value: '        return -1;' }] },
    { lineNumber: 11, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 12, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 13, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
    { lineNumber: 14, parts: [{ type: 'text', value: '        int[] arr = {8, 11, 19, 23, 45, 50, 67, 72};' }] },
    { lineNumber: 15, parts: [{ type: 'text', value: '        System.out.println("Element found at index: " + binarySearch(arr, 67));' }] },
    { lineNumber: 16, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 17, parts: [{ type: 'text', value: '}' }] },
  ],
  expectedOutput: [
    'Element found at index: 6',
    '',
    'Process finished with exit code 0',
  ],
};

const interpolationSearchCodelab: CodelabExercise = {
  title: 'Task 3 — Interpolation Search',
  fileName: 'InterpolationSearch.java',
  context:
    'Lengkapi rumus estimasi posisi probe pada Interpolation Search sesuai Task 3 Codelab Modul 4 hal. 19.',
  instructions:
    'Isi 5 bagian rumpang pada penjaga rentang while, rumus proporsi pos, pembaruan batas low, serta nilai balik -1.',
  blanks: {
    t3_b1: {
      id: 't3_b1',
      acceptedAnswers: ['data[low]'],
      placeholder: 'batas min',
      hint: 'Pastikan target >= data[low] agar tidak keluar dari batas bawah.',
      widthCh: 10,
    },
    t3_b2: {
      id: 't3_b2',
      acceptedAnswers: ['data[high]'],
      placeholder: 'batas maks',
      hint: 'Pastikan target <= data[high] agar tidak melampaui batas atas.',
      widthCh: 11,
    },
    t3_b3: {
      id: 't3_b3',
      acceptedAnswers: ['high - low', 'high-low'],
      placeholder: 'selisih idx',
      hint: 'Kalikan selisih nilai target dengan lebar rentang indeks (high - low).',
      widthCh: 11,
    },
    t3_b4: {
      id: 't3_b4',
      acceptedAnswers: ['pos + 1', 'pos+1'],
      placeholder: 'low baru',
      hint: 'Jika data[pos] < target, geser batas bawah ke kanan menjadi pos + 1.',
      widthCh: 9,
    },
    t3_b5: {
      id: 't3_b5',
      acceptedAnswers: ['-1'],
      placeholder: '-1',
      hint: 'Kembalikan -1 bila elemen tidak ditemukan.',
      widthCh: 5,
    },
  },
  lines: [
    { lineNumber: 1, parts: [{ type: 'text', value: 'public class InterpolationSearch {' }] },
    { lineNumber: 2, parts: [{ type: 'text', value: '    public static int interpolationSearch(int[] data, int target) {' }] },
    { lineNumber: 3, parts: [{ type: 'text', value: '        int low = 0, high = data.length - 1;' }] },
    {
      lineNumber: 4,
      parts: [
        { type: 'text', value: '        while (low <= high && target >= ' },
        { type: 'blank', blankId: 't3_b1' },
        { type: 'text', value: ' && target <= ' },
        { type: 'blank', blankId: 't3_b2' },
        { type: 'text', value: ') {' },
      ],
    },
    { lineNumber: 5, parts: [{ type: 'text', value: '            if (data[low] == data[high]) return data[low] == target ? low : -1;' }] },
    {
      lineNumber: 6,
      parts: [
        { type: 'text', value: '            int pos = low + ((target - data[low]) * (' },
        { type: 'blank', blankId: 't3_b3' },
        { type: 'text', value: ')) / (data[high] - data[low]);' },
      ],
    },
    { lineNumber: 7, parts: [{ type: 'text', value: '            if (data[pos] == target) return pos;' }] },
    {
      lineNumber: 8,
      parts: [
        { type: 'text', value: '            else if (data[pos] < target) low = ' },
        { type: 'blank', blankId: 't3_b4' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 9, parts: [{ type: 'text', value: '            else high = pos - 1;' }] },
    { lineNumber: 10, parts: [{ type: 'text', value: '        }' }] },
    {
      lineNumber: 11,
      parts: [
        { type: 'text', value: '        return ' },
        { type: 'blank', blankId: 't3_b5' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 12, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 13, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 14, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
    { lineNumber: 15, parts: [{ type: 'text', value: '        int[] arr = {10, 20, 30, 40, 50, 60, 70, 80};' }] },
    { lineNumber: 16, parts: [{ type: 'text', value: '        System.out.println("Element found at index: " + interpolationSearch(arr, 70));' }] },
    { lineNumber: 17, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 18, parts: [{ type: 'text', value: '}' }] },
  ],
  expectedOutput: [
    'Element found at index: 6',
    '',
    'Process finished with exit code 0',
  ],
};

export const algoritmaModul4: ModuleDefinition = {
  labId: 'algoritma',
  id: 4,
  code: 'Modul 04',
  title: 'Linear, Binary & Interpolation Search',
  shortTitle: 'Searching',
  subtitle: 'Pencarian Sekuensial O(n), Pembelahan Biner O(log n), dan Estimasi Probe Interpolasi O(log log n)',
  keywords: ['Linear Search', 'Binary Search', 'Interpolation Search', 'Uniform Distribution'],
  learningGoal:
    'Menguasai cara kerja, pelacakan indeks langkah demi langkah, implementasi Java, serta pemilihan tepat antara Linear Search, Binary Search, dan Interpolation Search berdasarkan keterurutan dan distribusi data.',
  concepts: [
    {
      title: 'Linear Search (Fleksibel Tanpa Syarat Urut)',
      summary:
        'Memindai elemen dari indeks 0 hingga n - 1 satu per satu. Bekerja pada array acak maupun terurut serta mudah mengumpulkan seluruh indeks duplikat, namun berwaktu O(n).',
      analogy:
        'Mencari sebuah berkas di meja yang belum dirapikan dengan memeriksa map satu demi satu dari tumpukan teratas.',
    },
    {
      title: 'Binary Search (Bagi Dua Konsisten O(log n))',
      summary:
        'Wajib pada data terurut. Memeriksa indeks tengah mid = (low + high) / 2 lalu langsung mengeliminasi separuh ruang pencarian di setiap langkah.',
      analogy:
        'Mencari kata di kamus dengan membuka halaman tengah lalu membuang separuh bagian buku yang tidak relevan.',
    },
    {
      title: 'Interpolation Search (Tebakan Proporsional)',
      summary:
        'Menghitung posisi probe proporsional terhadap nilai data[low] dan data[high]. Mencapai O(log(log n)) pada data numerik merata, tetapi turun ke O(n) bila distribusi sangat timpang.',
      analogy:
        'Saat mencari nama berawalan huruf "Y" di buku telepon, kita langsung membuka dekat halaman paling belakang, bukan di tengah buku.',
    },
  ],
  lessonIntro: [
    {
      id: 'algo-m4-linear-binary',
      title: 'Linear Search vs Binary Search: Pelacakan Indeks & Implementasi Lengkap',
      paragraphs: [
        'Linear Search memeriksa setiap elemen berurutan dari indeks 0. Contoh dry-run mencari target = 30 pada array acak {10, 12, 55, 30, 27, 44, 39, 77}: cek indeks 0 (10 ≠ 30) → cek indeks 1 (12 ≠ 30) → cek indeks 2 (55 ≠ 30) → cek indeks 3 (30 == 30, ditemukan pada langkah ke-4!). Kelebihan praktis lainnya adalah Linear Search mudah dimodifikasi untuk mencatat semua posisi kemunculan nilai duplikat.',
        'Sebaliknya, Binary Search menuntut array sudah terurut terlebih dahulu. Contoh dry-run mencari target = 67 pada {8, 11, 19, 23, 45, 50, 67, 72}: (Langkah 1) low=0, high=7 → mid=(0+7)/2=3, nilai data[3]=23 < 67 sehingga geser low=4. (Langkah 2) low=4, high=7 → mid=(4+7)/2=5, nilai data[5]=50 < 67 sehingga geser low=6. (Langkah 3) low=6, high=7 → mid=(6+7)/2=6, nilai data[6]=67 == 67 → ditemukan tepat dalam 3 perbandingan!',
      ],
      codeExamples: [
        {
          title: '1. Implementasi Lengkap LinearSearch.java (Bekerja pada Data Acak)',
          code: `public class LinearSearch {
    public static int linearSearch(int[] data, int target) {
        for (int i = 0; i < data.length; i++) {
            if (data[i] == target) {
                return i; // Mengembalikan indeks kemunculan pertama
            }
        }
        return -1; // Target tidak ditemukan
    }

    public static void main(String[] args) {
        int[] data = {10, 12, 55, 30, 27, 44, 39, 77};
        System.out.println("Indeks nilai 30: " + linearSearch(data, 30)); // 3
    }
}`,
        },
        {
          title: '2. Implementasi Lengkap BinarySearch.java (Wajib Data Terurut)',
          code: `public class BinarySearch {
    public static int binarySearch(int[] data, int target) {
        int low = 0;
        int high = data.length - 1;

        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (data[mid] == target) {
                return mid;
            } else if (data[mid] < target) {
                low = mid + 1;  // Buang separuh kiri
            } else {
                high = mid - 1; // Buang separuh kanan
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] sorted = {8, 11, 19, 23, 45, 50, 67, 72};
        System.out.println("Indeks nilai 67: " + binarySearch(sorted, 67)); // 6
    }
}`,
        },
      ],
    },
    {
      id: 'algo-m4-interpolation',
      title: 'Interpolation Search: Rumus Probe Proporsional & Dry-Run Modul 4',
      paragraphs: [
        'Pada data numerik terurut yang selisih antarelemennya relatif seragam, membelah tepat di tengah seperti Binary Search belum tentu paling cepat. Interpolation Search menaksir lokasi indeks target secara proporsional menggunakan rumus garis lurus:',
        'pos = low + ((target - data[low]) * (high - low)) / (data[high] - data[low])',
        'Dry-run Modul 4 mencari target = 40 pada 15 elemen {1, 2, 3, 4, 5, 6, 7, 8, 9, 15, 18, 40, 50, 55, 60} (low=0, high=14): (Iterasi 1) pos = 0 + ((40 - 1) * 14) / (60 - 1) = 546 / 59 = 9 → data[9] = 15 < 40, maka low = 10. (Iterasi 2) pos = 10 + ((40 - 18) * 4) / (60 - 18) = 10 + 88 / 42 = 12 → data[12] = 50 > 40, maka high = 11. (Iterasi 3) low=10, high=11 → pos = 10 + ((40 - 18) * 1) / (40 - 18) = 11 → data[11] = 40 == 40 (Ditemukan di indeks 11)!',
      ],
      codeExample: {
        title: 'Implementasi Lengkap InterpolationSearch.java',
        code: `public class InterpolationSearch {
    public static int interpolationSearch(int[] data, int target) {
        int low = 0, high = data.length - 1;

        while (low <= high && target >= data[low] && target <= data[high]) {
            if (data[low] == data[high]) {
                return data[low] == target ? low : -1;
            }
            // Gunakan long pada perkalian jika selisih angka sangat besar agar bebas overflow
            int pos = (int) (low + ((long) (target - data[low]) * (high - low))
                    / (data[high] - data[low]));

            if (data[pos] == target) return pos;
            else if (data[pos] < target) low = pos + 1;
            else high = pos - 1;
        }
        return -1;
    }
}`,
      },
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Linear vs Binary vs Interpolation Search',
    description:
      'Uji ketiga algoritma pada dataset Seragam, dataset Miring (Skewed), dan dataset Acak untuk melihat langsung perbedaan jumlah perbandingan dan lompatan indeks probe.',
    tasks: [
      'Pilih preset Data Seragam {10, 20, ..., 150} dan cari 120: bandingkan langkah Binary Search vs Interpolation Search.',
      'Pilih preset Modul 4 {1..60} dan cari 40 untuk mengamati pergerakan pos = 9 → 12 → 11.',
      'Uji preset Data Miring (Skewed) pada Interpolation Search untuk membuktikan mengapa performanya bisa melambat mendekati O(n).',
    ],
  },
  lessonDeepDive: [
    {
      id: 'algo-m4-complexity',
      title: 'Perbandingan Skala 1 Miliar (10⁹) Data & Analisis Kelebihan/Kekurangan',
      paragraphs: [
        'Perbedaan kelas kompleksitas baru terasa dramatis ketika skala data membesar hingga n = 1.000.000.000 (10⁹ elemen): Linear Search O(n) di kasus terburuk harus memeriksa hingga 1.000.000.000 elemen; Binary Search O(log₂ n) memangkasnya menjadi maksimal ~30 perbandingan saja; dan Interpolation Search O(log(log n)) pada distribusi merata mampu menemukan target rata-rata hanya dalam ~5 perbandingan!',
      ],
      table: {
        caption: 'Tabel Perbandingan Komprehensif 3 Algoritma Searching',
        headers: ['Algoritma', 'Prasyarat Data', 'Best', 'Average', 'Worst', 'Maks. Langkah (n = 10⁹)'],
        rows: [
          ['Linear Search', 'Tidak ada (boleh acak / non-numerik)', 'O(1)', 'O(n)', 'O(n)', '1.000.000.000 langkah'],
          ['Binary Search', 'Wajib terurut (angka maupun String)', 'O(1)', 'O(log n)', 'O(log n)', '~30 langkah'],
          ['Interpolation Search', 'Wajib terurut & numerik seragam', 'O(1)', 'O(log(log n))', 'O(n) (data miring)', '~5 langkah (seragam)'],
        ],
      },
      prosCons: {
        title: 'Evaluasi Kritis Ketiga Algoritma Pencarian',
        pros: [
          'Linear Search: Tanpa biaya pra-pengurutan (sorting overhead), mendukung LinkedList maupun data duplikat dengan sangat sederhana.',
          'Binary Search: Jaminan Worst Case O(log n) yang sangat stabil untuk tipe data apa pun yang memiliki urutan (Comparable, termasuk String).',
          'Interpolation Search: Sangat cepat O(log(log n)) pada tabel numerik besar berjarak seragam seperti indeks waktu atau tarif kelipatan tetap.',
        ],
        cons: [
          'Linear Search: Sangat tidak efisien O(n) apabila pencarian dijalankan berulang kali pada koleksi berukuran besar.',
          'Binary Search: Memiliki biaya awal pengurutan O(n log n) jika data mentah belum terurut dan membutuhkan akses acak O(1) (kurang cocok untuk LinkedList).',
          'Interpolation Search: Memiliki overhead operasi perkalian & pembagian aritmetika di tiap langkah, tidak bisa dipakai langsung pada String, dan terdegradasi menjadi O(n) pada distribusi data eksponensial/miring.',
        ],
      },
    },
  ],
  codelab: linearSearchCodelab,
  codelabs: [linearSearchCodelab, binarySearchCodelab, interpolationSearchCodelab],
  challenge: {
    title: 'Demo Modul 4: Z-App Search Engine (Username Binary, Price Binary & Interpolation + Counter)',
    projectName: 'Proyek Z-App Platform (Modul 4)',
    scenario:
      'Bangun mesin pencari internal Z-App secara manual tanpa Arrays.binarySearch()! Implementasikan: (1) Binary Search pada daftar username String[] terurut alfabetis, serta (2) perbandingan langsung Binary Search vs Interpolation Search pada katalog harga Z-App Shop int[] dengan mencetak jejak low, high, mid/pos di setiap langkah dan menghitung total jumlah perbandingan (comparisons).',
    requirements: [
      'Implementasikan binarySearchUsername(String[] users, String target) menggunakan compareTo() dan cetak jejak langkah serta jumlah perbandingan.',
      'Implementasikan binarySearchPrice(int[] prices, int target) untuk harga numerik yang mencetak low, high, mid serta jumlah perbandingan.',
      'Implementasikan interpolationSearchPrice(int[] prices, int target) dengan rumus probe proporsional yang mencetak low, high, pos serta jumlah perbandingan.',
      'Dilarang menggunakan metode pencarian bawaan seperti Arrays.binarySearch() atau List.indexOf().',
    ],
    starterCode: `public class ZAppSearchEngine {
    // 1. Binary Search untuk String[] username terurut (cetak langkah & hitung comparisons)
    public static int binarySearchUsername(String[] users, String target) {
        int low = 0, high = users.length - 1, comparisons = 0;
        while (low <= high) {
            // TODO: Hitung mid, tambah comparisons++, cetak langkah, dan bandingkan via compareTo()
        }
        return -1;
    }

    // 2. Binary Search untuk int[] harga produk (cetak low, high, mid & comparisons)
    public static int binarySearchPrice(int[] prices, int target) {
        int low = 0, high = prices.length - 1, comparisons = 0;
        while (low <= high) {
            // TODO: Lengkapi Binary Search numerik + jejak langkah
        }
        return -1;
    }

    // 3. Interpolation Search untuk int[] harga merata (cetak low, high, pos & comparisons)
    public static int interpolationSearchPrice(int[] prices, int target) {
        int low = 0, high = prices.length - 1, comparisons = 0;
        while (low <= high && target >= prices[low] && target <= prices[high]) {
            // TODO: Hitung pos, tambah comparisons++, cetak langkah, dan perbarui low/high
        }
        return -1;
    }

    public static void main(String[] args) {
        String[] users = {"@andi", "@budi", "@citra", "@fadhil", "@nabila", "@zahra"};
        int[] prices = {10000, 20000, 30000, 40000, 50000, 60000, 70000, 80000};
        binarySearchUsername(users, "@nabila");
        binarySearchPrice(prices, 70000);
        interpolationSearchPrice(prices, 70000);
    }
}`,
    solutionCode: `public class ZAppSearchEngine {
    public static int binarySearchUsername(String[] users, String target) {
        int low = 0, high = users.length - 1, comparisons = 0;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            comparisons++;
            System.out.println("[User Binary] step " + comparisons + " -> low=" + low + ", high=" + high + ", mid=" + mid + " (" + users[mid] + ")");
            int cmp = users[mid].compareTo(target);
            if (cmp == 0) {
                System.out.println("Found " + target + " at index " + mid + " in " + comparisons + " comparisons");
                return mid;
            } else if (cmp < 0) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static int binarySearchPrice(int[] prices, int target) {
        int low = 0, high = prices.length - 1, comparisons = 0;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            comparisons++;
            System.out.println("[Price Binary] step " + comparisons + " -> low=" + low + ", high=" + high + ", mid=" + mid);
            if (prices[mid] == target) {
                System.out.println("Binary found Rp" + target + " at index " + mid + " (" + comparisons + " comparisons)");
                return mid;
            } else if (prices[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static int interpolationSearchPrice(int[] prices, int target) {
        int low = 0, high = prices.length - 1, comparisons = 0;
        while (low <= high && target >= prices[low] && target <= prices[high]) {
            comparisons++;
            if (prices[low] == prices[high]) {
                return prices[low] == target ? low : -1;
            }
            int pos = low + ((target - prices[low]) * (high - low)) / (prices[high] - prices[low]);
            System.out.println("[Price Interp] step " + comparisons + " -> low=" + low + ", high=" + high + ", pos=" + pos);
            if (prices[pos] == target) {
                System.out.println("Interpolation found Rp" + target + " at index " + pos + " (" + comparisons + " comparisons)");
                return pos;
            } else if (prices[pos] < target) low = pos + 1;
            else high = pos - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        String[] users = {"@andi", "@budi", "@citra", "@fadhil", "@nabila", "@zahra"};
        int[] prices = {10000, 20000, 30000, 40000, 50000, 60000, 70000, 80000};
        binarySearchUsername(users, "@nabila");
        binarySearchPrice(prices, 70000);
        interpolationSearchPrice(prices, 70000);
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Binary Search alfabetis pada String[] menggunakan compareTo()',
        anyPatterns: ['\\.compareTo(IgnoreCase)?\\s*\\('],
      },
      {
        id: 'r2',
        label: 'Binary Search numerik pada harga dengan pembaruan low = mid + 1 dan high = mid - 1',
        anyPatterns: ['binarySearchPrice[\\s\\S]*low\\s*=\\s*mid\\w*\\s*\\+\\s*1[\\s\\S]*high\\s*=\\s*mid\\w*\\s*-\\s*1'],
      },
      {
        id: 'r3',
        label: 'Rumus probe Interpolation Search memakai (high - low) / (prices[high] - prices[low])',
        anyPatterns: ['prices\\[\\s*high\\s*\\]\\s*-\\s*prices\\[\\s*low\\s*\\]'],
      },
      {
        id: 'r4',
        label: 'Menghitung jumlah perbandingan (comparisons++) dan mencetak langkah tanpa Arrays.binarySearch()',
        anyPatterns: ['^(?![\\s\\S]*Arrays\\.binarySearch)[\\s\\S]*comparisons\\s*\\+\\+[\\s\\S]*System\\.out\\.print'],
      },
    ],
    expectedOutput: [
      '[User Binary] step 1 -> low=0, high=5, mid=2 (@citra)',
      '[User Binary] step 2 -> low=3, high=5, mid=4 (@nabila)',
      'Found @nabila at index 4 in 2 comparisons',
      '[Price Binary] step 1 -> low=0, high=7, mid=3',
      '[Price Binary] step 2 -> low=4, high=7, mid=5',
      '[Price Binary] step 3 -> low=6, high=7, mid=6',
      'Binary found Rp70000 at index 6 (3 comparisons)',
      '[Price Interp] step 1 -> low=0, high=7, pos=6',
      'Interpolation found Rp70000 at index 6 (1 comparisons)',
    ],
  },
  quiz: [
    {
      id: 'algo-m4-q1',
      question: 'Untuk mencari nilai target 67 pada array terurut {8, 11, 19, 23, 45, 50, 67, 72} menggunakan Binary Search, urutan indeks mid yang diperiksa hingga ditemukan adalah:',
      options: ['3 → 5 → 6', '4 → 6', '0 → 1 → 2 → 3 → 4 → 5 → 6', '3 → 6'],
      correctIndex: 0,
      explanation:
        'Langkah 1: mid=(0+7)/2=3 (23<67 → low=4). Langkah 2: mid=(4+7)/2=5 (50<67 → low=6). Langkah 3: mid=(6+7)/2=6 (67==67 → ditemukan!).',
    },
    {
      id: 'algo-m4-q2',
      question: 'Kapan Interpolation Search mencapai performa terbaik rata-rata O(log(log n))?',
      options: [
        'Ketika array berisi objek String acak',
        'Ketika array numerik sudah terurut dan nilainya terdistribusi merata (seragam)',
        'Ketika data disimpan pada Singly Linked List',
        'Ketika seluruh elemen bernilai 0',
      ],
      correctIndex: 1,
      explanation:
        'Pada data numerik terurut dengan distribusi seragam, estimasi linear langsung menebak posisi sangat dekat dengan lokasi asli target dalam O(log(log n)).',
    },
    {
      id: 'algo-m4-q3',
      question: 'Apa yang terjadi pada performa Interpolation Search jika data numerik terurut sangat timpang (skewed), misalnya {1, 2, 3, 4, 5, 1000000}?',
      options: [
        'Tetap selesai dalam 1 langkah O(1)',
        'Terdegradasi menjadi Worst Case O(n) karena posisi probe meleset berulang ke satu ujung',
        'Menjadi lebih cepat daripada O(1)',
        'Otomatis mengurutkan ulang data',
      ],
      correctIndex: 1,
      explanation:
        'Nilai pencilan ekstrem (1000000) menarik penyebut rumus proporsi sehingga probe hanya bergeser 1 indeks tiap iterasi, menghasilkan kasus terburuk O(n).',
    },
    {
      id: 'algo-m4-q4',
      question: 'Mengapa pencarian username bertipe String pada Z-App menggunakan Binary Search alih-alih Interpolation Search?',
      options: [
        'Binary Search tidak memerlukan data terurut',
        'Interpolation Search membutuhkan operasi selisih & pembagian numerik nilai elemen, sedangkan String dibandingkan secara leksikografis lewat compareTo()',
        'Binary Search selalu berjalan O(1)',
        'String di Java tidak dapat disimpan di dalam array',
      ],
      correctIndex: 1,
      explanation:
        'Rumus interpolasi menghitung (target - data[low]) / (data[high] - data[low]) yang hanya berlaku alami pada besaran numerik.',
    },
    {
      id: 'algo-m4-q5',
      question: 'Pada array 1 miliar (10⁹) angka terurut merata, perbandingan perkiraan langkah antara Linear Search, Binary Search, dan Interpolation Search adalah:',
      options: [
        '1.000.000.000 langkah vs ~30 langkah vs ~5 langkah',
        '1.000 langkah vs 500 langkah vs 250 langkah',
        'Ketiganya membutuhkan sekitar 500 juta langkah',
        '30 langkah vs 1.000.000.000 langkah vs 1.000 langkah',
      ],
      correctIndex: 0,
      explanation:
        'Untuk n = 10⁹: Linear Search butuh hingga 10⁹ langkah, Binary Search butuh log₂(10⁹) ≈ 30 langkah, dan Interpolation Search (seragam) butuh log₂(log₂(10⁹)) ≈ 5 langkah.',
    },
  ],
};
