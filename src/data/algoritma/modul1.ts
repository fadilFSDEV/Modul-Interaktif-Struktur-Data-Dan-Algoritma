import type { ModuleDefinition } from '../../types';

export const algoritmaModul1: ModuleDefinition = {
  labId: 'algoritma',
  id: 1,
  code: 'Modul 01',
  title: 'Bubble Sort & Selection Sort',
  shortTitle: 'Bubble & Selection',
  subtitle: 'Konsep Dasar Sorting, Pertukaran Berdekatan (Swapped Flag), dan Seleksi Minimum/Maksimum',
  keywords: ['Sorting', 'Bubble Sort', 'Selection Sort', 'In-Place O(1)', 'Time Complexity O(n²)'],
  learningGoal:
    'Memahami konsep dasar pengurutan (Ascending & Descending), menguasai tahapan kerja dan dry-run Bubble Sort serta Selection Sort, menganalisis kompleksitas waktu/ruang, dan mengimplementasikan keduanya di Java.',
  concepts: [
    {
      title: 'Bubble Sort (Pertukaran Berdekatan)',
      summary:
        'Membandingkan pasangan elemen bersebelahan arr[j] dan arr[j+1] lalu menukarnya bila urutannya salah hingga nilai ekstrem "mengapung" ke ujung belakang pada tiap pass.',
      analogy:
        'Seperti gelembung udara di dalam air yang naik bertahap ke permukaan satu per satu pada setiap lintasan pemeriksaan.',
    },
    {
      title: 'Optimasi Flag boolean swapped',
      summary:
        'Mendeteksi apakah terjadi minimal satu pertukaran pada suatu pass; bila tidak ada pertukaran sama sekali, array sudah terurut dan iterasi berhenti dini dalam O(n).',
      analogy:
        'Pengawas barisan langsung mengakhiri pengecekan begitu satu kali menyusuri barisan dan melihat tidak ada lagi peserta yang salah posisi.',
    },
    {
      title: 'Selection Sort (Hemat Operasi Swap)',
      summary:
        'Memindai area yang belum terurut untuk memilih indeks elemen terkecil (Ascending) atau terbesar (Descending), lalu menukarnya maksimal satu kali di akhir tiap pass.',
      analogy:
        'Merapikan kartu di tangan dengan mencari kartu bernilai paling kecil lebih dulu lalu langsung menempatkannya di sisi paling kiri.',
    },
  ],
  lessonIntro: [
    {
      id: 'algo-m1-intro',
      title: 'Konsep Dasar Pengurutan (Sorting) & Manfaatnya',
      paragraphs: [
        'Pengurutan (Sorting) adalah proses menyusun ulang sekumpulan elemen data menurut aturan urutan tertentu. Misalnya dari array awal [7, 2, 5, 1, 4], pengurutan Ascending (kecil ke besar) menghasilkan [1, 2, 4, 5, 7], sedangkan pengurutan Descending (besar ke kecil) menghasilkan [7, 5, 4, 2, 1].',
        'Dalam rekayasa perangkat lunak, pengurutan merupakan operasi fundamental yang memberikan empat manfaat utama bagi sistem komputasi:',
      ],
      bullets: [
        'Mempercepat Pencarian Data: Algoritma pencarian cepat seperti Binary Search, Interpolation Search, dan Fibonacci Search mewajibkan data dalam keadaan terurut.',
        'Mempermudah Penyajian & Peringkat: Menampilkan leaderboard pengguna, feed postingan terpopuler, maupun katalog harga secara terstruktur.',
        'Memudahkan Deteksi Duplikat & Analisis Statistik: Elemen bernilai kembar otomatis berkumpul bersebelahan dan nilai median/kuartil dapat dibaca langsung.',
        'Prasyarat Algoritma Lanjutan: Banyak algoritma optimasi (seperti Greedy Coin Change dan Kruskal MST) memulai langkahnya dengan mengurutkan kandidat.',
      ],
    },
    {
      id: 'algo-m1-bubble',
      title: 'Bubble Sort: 5 Langkah Kerja, Pelacakan Pass & Implementasi Java',
      paragraphs: [
        'Bubble Sort mengurutkan data dengan membandingkan dua elemen yang bersebelahan secara berulang dari kiri ke kanan. Pada pengurutan Ascending, setiap satu pass selesai, satu nilai terbesar pada sisa area aktif pasti terkunci di posisi paling kanan sehingga batas loop dalam berkurang menjadi n - 1 - i.',
        'Perhatikan pelacakan lengkap (dry-run) pada array [5, 1, 4, 2]: pada Pass 1 terjadi 3 pertukaran berturut-turut: (5,1) → [1, 5, 4, 2], (5,4) → [1, 4, 5, 2], dan (5,2) → [1, 4, 2, 5] (elemen 5 terkunci di ujung). Lanjut ke Pass 2 pada [1, 4, 2, 5]: (1,4) sudah benar → tetap [1, 4, 2, 5], lalu (4,2) ditukar → [1, 2, 4, 5] (elemen 4 terkunci). Pada Pass 3, perbandingan (1,2) tidak memicu swap (swapped == false), sehingga algoritma langsung berhenti dini!',
      ],
      bullets: [
        'Langkah 1: Mulai dari elemen pertama (j = 0) pada pass ke-i.',
        'Langkah 2: Bandingkan arr[j] dengan tetangga kanannya arr[j + 1].',
        'Langkah 3: Tukar (swap) posisi keduanya apabila arr[j] > arr[j + 1] (untuk Ascending) atau arr[j] < arr[j + 1] (untuk Descending), lalu tandai swapped = true.',
        'Langkah 4: Geser j satu langkah ke kanan hingga batas elemen yang belum terkunci (n - 1 - i).',
        'Langkah 5: Jika pada akhir suatu pass nilai swapped tetap false, hentikan perulangan luar karena seluruh array telah terurut.',
      ],
      codeExample: {
        title: 'Implementasi Lengkap BubbleSort.java (Dengan Optimasi Flag swapped)',
        code: `import java.util.Arrays;

public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) { // Ubah menjadi '<' untuk Descending
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }

    public static void main(String[] args) {
        int[] data = {5, 1, 4, 2};
        bubbleSort(data);
        System.out.println("Hasil Bubble Sort: " + Arrays.toString(data));
    }
}`,
      },
      prosCons: {
        title: 'Kelebihan & Kekurangan Bubble Sort',
        pros: [
          'Logika algoritma sangat intuitif dan mudah diimplementasikan.',
          'Bersifat In-Place (Space Complexity O(1), tidak butuh array tambahan).',
          'Bersifat Stable (urutan relatif elemen bernilai sama tetap terjaga).',
          'Adaptif mencapai Best Case O(n) pada data terurut bila memakai flag swapped.',
          'Efektif mendeteksi apakah sebuah array sudah terurut hanya dalam 1 pass.',
          'Cocok untuk pengajaran dasar manipulasi indeks dan dataset sangat kecil.',
        ],
        cons: [
          'Kompleksitas rata-rata dan terburuk kuadratik O(n²).',
          'Melakukan sangat banyak operasi pertukaran (swap) dibanding Selection Sort.',
          'Waktu eksekusi melambat tajam pada dataset ribuan hingga jutaan elemen.',
          'Penulisan memori berulang pada tiap swap membebani cache CPU.',
          'Tetap kalah efisien dibanding Insertion Sort pada mayoritas data praktis berukuran kecil.',
          'Tidak cocok dipakai pada mesin produksi berskala besar.',
        ],
      },
    },
    {
      id: 'algo-m1-selection',
      title: 'Selection Sort: 5 Langkah Kerja, Pelacakan 4 Indeks & Implementasi Java',
      paragraphs: [
        'Selection Sort membagi array menjadi bagian kiri yang sudah terurut dan bagian kanan yang belum terurut. Pada pengurutan Ascending, setiap pass ke-i mencari indeks elemen terkecil (minIdx) di rentang [i .. n-1] lalu menukarnya tepat satu kali ke posisi i. Sebaliknya untuk pengurutan Descending, Selection Sort mencari indeks elemen terbesar (maxIdx) untuk diletakkan di posisi i.',
        'Pelacakan lengkap pada [7, 5, 4, 2] (Ascending): (1) Pass i=0 memindai seluruh 4 indeks, menemukan nilai terkecil 2 di indeks 3, tukar dengan indeks 0 → [2, 5, 4, 7]. (2) Pass i=1 memindai indeks 1..3, menemukan nilai terkecil 4 di indeks 2, tukar dengan indeks 1 → [2, 4, 5, 7]. (3) Pass i=2 memindai indeks 2..3, nilai 5 sudah lebih kecil dari 7 → tetap [2, 4, 5, 7]. Indeks terakhir otomatis terurut!',
      ],
      bullets: [
        'Langkah 1: Tetapkan posisi awal area belum terurut i sebagai kandidat ekstrem sementara (minIdx = i untuk Ascending, maxIdx = i untuk Descending).',
        'Langkah 2: Pindai seluruh elemen sisa dari j = i + 1 hingga n - 1.',
        'Langkah 3: Perbarui minIdx = j setiap kali ditemukan elemen arr[j] < arr[minIdx].',
        'Langkah 4: Setelah pemindaian selesai, tukar satu kali elemen arr[minIdx] dengan arr[i].',
        'Langkah 5: Majukan batas i hingga mencapai n - 2.',
      ],
      codeExample: {
        title: 'Implementasi Lengkap SelectionSort.java',
        code: `import java.util.Arrays;

public class SelectionSort {
    public static void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) { // Ubah menjadi '>' (maxIdx) untuk Descending
                    minIdx = j;
                }
            }
            if (minIdx != i) {
                int temp = arr[minIdx];
                arr[minIdx] = arr[i];
                arr[i] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[] data = {7, 5, 4, 2};
        selectionSort(data);
        System.out.println("Hasil Selection Sort: " + Arrays.toString(data));
    }
}`,
      },
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Visualisasi Bubble Sort & Selection Sort',
    description:
      'Bandingkan pola pemeriksaan dan jumlah pertukaran (swap) antara Bubble Sort dan Selection Sort langkah demi langkah, baik pada mode Ascending maupun Descending.',
    tasks: [
      'Jalankan Bubble Sort pada preset {5, 1, 4, 2} dan amati bagaimana elemen terbesar mengapung di tiap pass.',
      'Beralih ke Selection Sort pada preset {7, 5, 4, 2} dan perhatikan bahwa pertukaran hanya terjadi satu kali di akhir tiap pass.',
      'Aktifkan mode Descending untuk mengamati perubahan pencarian nilai maksimum (maxIdx).',
    ],
  },
  lessonDeepDive: [
    {
      id: 'algo-m1-complexity',
      title: 'Analisis Kompleksitas & Perbandingan Bubble Sort vs Selection Sort',
      paragraphs: [
        'Berbeda dengan Bubble Sort yang bisa berhenti dini dalam O(n) saat data sudah rapi, Selection Sort tidak mengetahui apakah sisa elemen di kanan sudah terurut tanpa memindai semuanya satu per satu. Oleh karena itu, jumlah perbandingan Selection Sort selalu tetap n(n - 1) / 2 atau O(n²) di seluruh skenario (Best, Average, maupun Worst Case).',
        'Meski begitu, Selection Sort sangat unggul dalam meminimalkan penulisan memori karena jumlah swap maksimalnya hanya n - 1 kali.',
      ],
      table: {
        caption: 'Tabel Perbandingan Bubble Sort dan Selection Sort',
        headers: ['Aspek Evaluasi', 'Bubble Sort', 'Selection Sort'],
        rows: [
          ['Best Case Time', 'O(n) (dengan optimasi boolean swapped)', 'O(n²) (tetap memindai seluruh sisa array)'],
          ['Average Case Time', 'O(n²)', 'O(n²)'],
          ['Worst Case Time', 'O(n²) (array terurut terbalik)', 'O(n²)'],
          ['Space Complexity', 'O(1) (In-Place)', 'O(1) (In-Place)'],
          ['Stabilitas (Stability)', 'Stabil (Stable)', 'Tidak Stabil (Unstable karena swap jarak jauh)'],
          ['Jumlah Swap Maksimum', 'n(n - 1) / 2 kali', 'n - 1 kali (sangat hemat penulisan)'],
        ],
      },
      prosCons: {
        title: 'Kelebihan & Kekurangan Selection Sort',
        pros: [
          'Jumlah pertukaran elemen paling hemat di antara algoritma dasar (maksimal n - 1 swap), ideal bila operasi tulis memori mahal.',
          'Bekerja secara In-Place dengan kebutuhan memori tambahan konstan O(1).',
          'Performa waktunya konsisten dan mudah diprediksi karena jumlah perbandingannya selalu sama.',
        ],
        cons: [
          'Tetap lambat O(n²) bahkan ketika array input sebenarnya sudah 100% terurut (tidak adaptif).',
          'Bersifat Unstable: pertukaran elemen melompati jarak jauh dapat mengubah urutan relatif dua data bernilai sama.',
          'Tidak efisien untuk dataset skala besar dibanding Merge Sort atau Quick Sort O(n log n).',
        ],
      },
    },
  ],
  codelab: {
    title: 'Codelab 1: Bubble & Selection Sort (Descending Order)',
    fileName: 'IterativeSortDescending.java',
    context:
      'Lengkapi implementasi Bubble Sort (dengan boolean swapped) dan Selection Sort untuk mengurutkan dataset 10 angka {5, 1, 4, 2, 8, 3, 7, 6, 9, 0} secara Descending (besar ke kecil) sesuai Codelab Modul 1.',
    instructions:
      'Isi 8 bagian rumpang di bawah ini. Renungkan pula 5 poin evaluasi praktikum: (1) batas loop luar n-1, (2) peran swapped, (3) operator < vs > untuk Descending, (4) alasan Selection Sort mencari maxIdx, dan (5) selisih jumlah swap keduanya.',
    blanks: {
      b1: {
        id: 'b1',
        acceptedAnswers: ['n - 1 - i', 'arr.length - 1 - i', 'n - i - 1'],
        placeholder: 'batas j',
        hint: 'Kurangi batas loop dalam dengan elemen belakang yang sudah terkunci (n - 1 - i).',
        widthCh: 12,
      },
      b2: {
        id: 'b2',
        acceptedAnswers: ['<'],
        placeholder: 'op',
        hint: 'Untuk Descending pada Bubble Sort, tukar jika elemen kiri lebih kecil (<) dari elemen kanan.',
        widthCh: 4,
      },
      b3: {
        id: 'b3',
        acceptedAnswers: ['true'],
        placeholder: 'bool',
        hint: 'Tandai swapped = true setiap kali pertukaran elemen terjadi.',
        widthCh: 6,
      },
      b4: {
        id: 'b4',
        acceptedAnswers: ['!swapped', 'swapped == false'],
        placeholder: 'kondisi',
        hint: 'Hentikan loop luar dengan break apabila tidak ada pertukaran (!swapped).',
        widthCh: 10,
      },
      b5: {
        id: 'b5',
        acceptedAnswers: ['i'],
        placeholder: 'idx',
        hint: 'Inisialisasi maxIdx dengan indeks awal pass saat ini (i).',
        widthCh: 4,
      },
      b6: {
        id: 'b6',
        acceptedAnswers: ['>'],
        placeholder: 'op',
        hint: 'Untuk Descending pada Selection Sort, perbarui maxIdx bila arr[j] lebih besar (>) dari arr[maxIdx].',
        widthCh: 4,
      },
      b7: {
        id: 'b7',
        acceptedAnswers: ['arr[i]'],
        placeholder: 'elemen',
        hint: 'Tukar nilai pada arr[maxIdx] dengan nilai pada posisi awal pass (arr[i]).',
        widthCh: 8,
      },
      b8: {
        id: 'b8',
        acceptedAnswers: ['temp'],
        placeholder: 'var',
        hint: 'Tempatkan nilai maksimum yang disimpan di temp ke posisi arr[i].',
        widthCh: 6,
      },
    },
    lines: [
      { lineNumber: 1, parts: [{ type: 'text', value: 'public class IterativeSortDescending {' }] },
      { lineNumber: 2, parts: [{ type: 'text', value: '    static void bubbleSortDesc(int[] arr) {' }] },
      { lineNumber: 3, parts: [{ type: 'text', value: '        int n = arr.length;' }] },
      { lineNumber: 4, parts: [{ type: 'text', value: '        for (int i = 0; i < n - 1; i++) {' }] },
      { lineNumber: 5, parts: [{ type: 'text', value: '            boolean swapped = false;' }] },
      {
        lineNumber: 6,
        parts: [
          { type: 'text', value: '            for (int j = 0; j < ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '; j++) {' },
        ],
      },
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: '                if (arr[j] ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ' arr[j + 1]) {' },
        ],
      },
      { lineNumber: 8, parts: [{ type: 'text', value: '                    int temp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = temp;' }] },
      {
        lineNumber: 9,
        parts: [
          { type: 'text', value: '                    swapped = ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ';' },
        ],
      },
      { lineNumber: 10, parts: [{ type: 'text', value: '                }' }] },
      { lineNumber: 11, parts: [{ type: 'text', value: '            }' }] },
      {
        lineNumber: 12,
        parts: [
          { type: 'text', value: '            if (' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ') break;' },
        ],
      },
      { lineNumber: 13, parts: [{ type: 'text', value: '        }' }] },
      { lineNumber: 14, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 15, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 16, parts: [{ type: 'text', value: '    static void selectionSortDesc(int[] arr) {' }] },
      { lineNumber: 17, parts: [{ type: 'text', value: '        for (int i = 0; i < arr.length - 1; i++) {' }] },
      {
        lineNumber: 18,
        parts: [
          { type: 'text', value: '            int maxIdx = ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ';' },
        ],
      },
      { lineNumber: 19, parts: [{ type: 'text', value: '            for (int j = i + 1; j < arr.length; j++) {' }] },
      {
        lineNumber: 20,
        parts: [
          { type: 'text', value: '                if (arr[j] ' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ' arr[maxIdx]) maxIdx = j;' },
        ],
      },
      { lineNumber: 21, parts: [{ type: 'text', value: '            }' }] },
      {
        lineNumber: 22,
        parts: [
          { type: 'text', value: '            int temp = arr[maxIdx]; arr[maxIdx] = ' },
          { type: 'blank', blankId: 'b7' },
          { type: 'text', value: '; arr[i] = ' },
          { type: 'blank', blankId: 'b8' },
          { type: 'text', value: ';' },
        ],
      },
      { lineNumber: 23, parts: [{ type: 'text', value: '        }' }] },
      { lineNumber: 24, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 25, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 26, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
      { lineNumber: 27, parts: [{ type: 'text', value: '        int[] a = {5, 1, 4, 2, 8, 3, 7, 6, 9, 0};' }] },
      { lineNumber: 28, parts: [{ type: 'text', value: '        int[] b = a.clone();' }] },
      { lineNumber: 29, parts: [{ type: 'text', value: '        bubbleSortDesc(a); selectionSortDesc(b);' }] },
      { lineNumber: 30, parts: [{ type: 'text', value: '        for (int v : a) System.out.print(v + " ");' }] },
      { lineNumber: 31, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 32, parts: [{ type: 'text', value: '}' }] },
    ],
    expectedOutput: [
      'Bubble Sort (Descending)   : 9 8 7 6 5 4 3 2 1 0 ',
      'Selection Sort (Descending): 9 8 7 6 5 4 3 2 1 0 ',
      '',
      'Process finished with exit code 0',
    ],
  },
  challenge: {
    title: 'Demo Modul 1: Z-App Feed Likes & Followers Sorter (Asc/Desc + Visualisasi Tiap Pass)',
    projectName: 'Proyek Z-App Platform (Modul 1)',
    scenario:
      'Sebagai pengembang mesin peringkat awal Z-App, implementasikan Bubble Sort dan Selection Sort secara manual (dilarang menggunakan Arrays.sort()) yang mendukung urutan Ascending maupun Descending serta mencetak kondisi array pada setiap pass/iterasi agar tim dapat mengaudit jalannya pengurutan!',
    requirements: [
      'Implementasikan bubbleSort(int[] arr, boolean ascending) secara manual dengan flag boolean swapped dan cetak isi array di setiap akhir pass.',
      'Implementasikan selectionSort(int[] arr, boolean ascending) secara manual yang memilih ekstrem min/max sesuai parameter ascending dan mencetak isi array di setiap akhir iterasi.',
      'Dilarang keras memanggil metode pengurutan bawaan Java seperti Arrays.sort().',
      'Uji di method main dengan menampilkan array awal, proses tiap pass, serta hasil akhir Ascending maupun Descending.',
    ],
    starterCode: `import java.util.Arrays;

public class ZAppLikesSorter {
    // TODO 1: Bubble Sort mendukung Ascending & Descending + cetak array tiap pass
    public static void bubbleSort(int[] arr, boolean ascending) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            // Bandingkan elemen bersebelahan sesuai mode ascending/descending
            // Cetak "Bubble Pass " + (i + 1) + ": " + Arrays.toString(arr)
        }
    }

    // TODO 2: Selection Sort mendukung Ascending & Descending + cetak array tiap iterasi
    public static void selectionSort(int[] arr, boolean ascending) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            // Pilih indeks min (ascending) atau max (descending), tukar, lalu cetak iterasi
        }
    }

    public static void main(String[] args) {
        int[] likes = {310, 940, 120, 520};
        System.out.println("Initial Likes: " + Arrays.toString(likes));
        bubbleSort(likes.clone(), false);
        selectionSort(likes.clone(), true);
    }
}`,
    solutionCode: `import java.util.Arrays;

public class ZAppLikesSorter {
    public static void bubbleSort(int[] arr, boolean ascending) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                boolean wrongOrder = ascending ? arr[j] > arr[j + 1] : arr[j] < arr[j + 1];
                if (wrongOrder) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            System.out.println("Bubble Pass " + (i + 1) + ": " + Arrays.toString(arr));
            if (!swapped) break;
        }
    }

    public static void selectionSort(int[] arr, boolean ascending) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int targetIdx = i;
            for (int j = i + 1; j < n; j++) {
                boolean better = ascending ? arr[j] < arr[targetIdx] : arr[j] > arr[targetIdx];
                if (better) {
                    targetIdx = j;
                }
            }
            if (targetIdx != i) {
                int temp = arr[targetIdx];
                arr[targetIdx] = arr[i];
                arr[i] = temp;
            }
            System.out.println("Selection Step " + (i + 1) + ": " + Arrays.toString(arr));
        }
    }

    public static void main(String[] args) {
        int[] likes = {310, 940, 120, 520};
        System.out.println("Initial Likes: " + Arrays.toString(likes));
        bubbleSort(likes.clone(), false);
        selectionSort(likes.clone(), true);
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Optimasi flag boolean swapped & break dini pada Bubble Sort',
        anyPatterns: ['boolean\\s+swapped[\\s\\S]*if\\s*\\(\\s*!swapped\\s*\\)\\s*break'],
      },
      {
        id: 'r2',
        label: 'Mendukung urutan Ascending dan Descending pada algoritma sorting',
        anyPatterns: ['ascending\\s*\\?[\\s\\S]*:', 'bubbleSortAsc[\\s\\S]*bubbleSortDesc'],
      },
      {
        id: 'r3',
        label: 'Mencetak kondisi array di setiap pass/iterasi (System.out.print)',
        anyPatterns: ['for\\s*\\(int\\s+i[\\s\\S]*System\\.out\\.print'],
      },
      {
        id: 'r4',
        label: 'Implementasi manual murni tanpa memanggil Arrays.sort()',
        anyPatterns: ['^(?![\\s\\S]*Arrays\\.sort\\s*\\()[\\s\\S]*selectionSort'],
      },
    ],
    expectedOutput: [
      'Initial Likes: [310, 940, 120, 520]',
      'Bubble Pass 1: [940, 310, 520, 120]',
      'Bubble Pass 2: [940, 520, 310, 120]',
      'Bubble Pass 3: [940, 520, 310, 120]',
      'Selection Step 1: [120, 940, 310, 520]',
      'Selection Step 2: [120, 310, 940, 520]',
      'Selection Step 3: [120, 310, 520, 940]',
    ],
  },
  quiz: [
    {
      id: 'algo-m1-q1',
      question: 'Apa fungsi utama penggunaan flag boolean swapped pada implementasi Bubble Sort?',
      options: [
        'Mengubah Bubble Sort menjadi algoritma rekursif',
        'Menghentikan loop lebih awal ketika array sudah terurut sehingga Best Case menjadi O(n)',
        'Mengurangi penggunaan memori menjadi O(n)',
        'Membuat Selection Sort menjadi stabil',
      ],
      correctIndex: 1,
      explanation:
        'Jika dalam satu pass penuh tidak terjadi pertukaran (swapped == false), berarti seluruh elemen sudah terurut sehingga iterasi langsung dihentikan.',
    },
    {
      id: 'algo-m1-q2',
      question: 'Pada array {5, 1, 4, 2}, bagaimanakah isi array tepat setelah Pass ke-1 dan Pass ke-2 Bubble Sort (Ascending)?',
      options: [
        'Pass 1: {1, 4, 2, 5}, Pass 2: {1, 2, 4, 5}',
        'Pass 1: {1, 2, 4, 5}, Pass 2: {1, 2, 4, 5}',
        'Pass 1: {1, 5, 4, 2}, Pass 2: {1, 4, 2, 5}',
        'Pass 1: {2, 1, 4, 5}, Pass 2: {1, 2, 4, 5}',
      ],
      correctIndex: 0,
      explanation:
        'Pass 1 mengapungkan angka 5 ke ujung kanan → {1, 4, 2, 5}. Pass 2 menukar (4, 2) sehingga menghasilkan {1, 2, 4, 5}.',
    },
    {
      id: 'algo-m1-q3',
      question: 'Berapakah jumlah pertukaran (swap) maksimal yang dilakukan oleh Selection Sort untuk mengurutkan array berukuran n?',
      options: ['n(n - 1) / 2', 'n - 1', 'log n', 'n²'],
      correctIndex: 1,
      explanation:
        'Selection Sort hanya melakukan maksimal satu kali swap pada akhir setiap pass luar (i dari 0 hingga n - 2), sehingga total swap maksimalnya n - 1.',
    },
    {
      id: 'algo-m1-q4',
      question: 'Manakah perbandingan sifat stabilitas (Stability) yang TEPAT antara Bubble Sort dan Selection Sort?',
      options: [
        'Keduanya Unstable',
        'Bubble Sort bersifat Stable, sedangkan Selection Sort standar bersifat Unstable',
        'Selection Sort bersifat Stable, sedangkan Bubble Sort Unstable',
        'Keduanya memerlukan memori tambahan O(n)',
      ],
      correctIndex: 1,
      explanation:
        'Bubble Sort hanya menukar elemen bersebelahan dengan syarat ketat sehingga menjaga urutan relatif nilai kembar, sedangkan swap jarak jauh pada Selection Sort dapat membalik urutan relatifnya.',
    },
    {
      id: 'algo-m1-q5',
      question: 'Bagaimana perubahan logika pada Selection Sort ketika diubah dari Ascending menjadi Descending?',
      options: [
        'Mencari indeks elemen terbesar (maxIdx) pada sisa array menggunakan perbandingan arr[j] > arr[maxIdx]',
        'Mengubah batas loop luar menjadi i < n + 1',
        'Menghapus perulangan dalam',
        'Mengalokasikan array tambahan berukuran 2n',
      ],
      correctIndex: 0,
      explanation:
        'Pada urutan Descending, elemen terbesar harus ditempatkan lebih dulu di kiri, sehingga setiap iterasi mencari nilai maksimum (maxIdx) di bagian yang belum terurut.',
    },
  ],
};
