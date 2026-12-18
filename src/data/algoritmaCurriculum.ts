import type { ModuleDefinition } from '../types';

export const ALGORITMA_MODULES: ModuleDefinition[] = [
  // =========================================================================
  // MODUL 1 - BUBBLE SORT & SELECTION SORT
  // =========================================================================
  {
    labId: 'algoritma',
    id: 1,
    code: 'Modul 01',
    title: 'Bubble Sort & Selection Sort',
    shortTitle: 'Bubble & Selection',
    subtitle: 'Pengurutan Iteratif Dasar, Pertukaran Elemen Berdekatan, dan Seleksi Ekstrem',
    keywords: ['Bubble Sort', 'Selection Sort', 'In-Place', 'Time Complexity O(n²)'],
    learningGoal:
      'Memahami cara kerja pengurutan iteratif Bubble Sort dan Selection Sort (Ascending maupun Descending), menganalisis jumlah perbandingan serta pertukaran (swap), dan mengimplementasikannya pada Java.',
    concepts: [
      {
        title: 'Bubble Sort (Pertukaran Berdekatan)',
        summary:
          'Membandingkan pasangan elemen yang bersebelahan dan menukarnya jika urutannya salah hingga nilai terbesar "mengapung" ke ujung belakang pada tiap pass.',
        analogy:
          'Seperti gelembung udara di dalam air yang secara bertahap naik ke permukaan satu per satu pada setiap lintasan.',
      },
      {
        title: 'Optimasi Flag Swapped',
        summary:
          'Menambahkan boolean swapped memungkinkan Bubble Sort berhenti lebih awal dalam O(n) jika dalam satu pass penuh tidak terjadi pertukaran apa pun (data sudah terurut).',
        analogy:
          'Pemeriksa barisan langsung selesai bertugas begitu melihat seluruh peserta sudah berdiri urut tanpa perlu mengulang pengecekan.',
      },
      {
        title: 'Selection Sort (Seleksi Minimum/Maksimum)',
        summary:
          'Mencari nilai terkecil (atau terbesar untuk Descending) di bagian array yang belum terurut, lalu menukarnya tepat satu kali dengan posisi awal area belum terurut.',
        analogy:
          'Seperti merapikan kartu di tangan dengan mencari kartu terkecil terlebih dahulu lalu langsung memindahkannya ke paling kiri.',
      },
    ],
    lessonIntro: [
      {
        id: 'algo-m1-bubble',
        title: '1. Pengenalan Bubble Sort & Alur Pertukarannya',
        paragraphs: [
          'Pengurutan (Sorting) adalah proses menyusun sekumpulan data dalam urutan tertentu — menaik (Ascending) maupun menurun (Descending). Data yang terurut mempercepat pencarian, pelaporan peringkat, hingga analisis tren.',
          'Bubble Sort bekerja dengan memindai array secara berulang dari kiri ke kanan, membandingkan dua elemen bersebelahan arr[j] dan arr[j + 1]. Jika keduanya berada pada urutan yang salah, posisinya ditukar. Setelah pass ke-1 selesai, elemen terbesar (untuk Ascending) pasti berada pada indeks paling kanan.',
        ],
        analogy:
          'Bayangkan barisan buku acak {5, 1, 4, 2}. Pada Pass 1: (5,1) ditukar → {1, 5, 4, 2}, (5,4) ditukar → {1, 4, 5, 2}, (5,2) ditukar → {1, 4, 2, 5}. Angka 5 kini terkunci di posisi akhir seperti gelembung yang mencapai permukaan.',
        codeExample: {
          title: 'Implementasi Bubble Sort Ascending dengan Optimasi Flag Swapped',
          code: `static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break; // Berhenti dini jika sudah terurut
    }
}`,
          caption: 'Untuk mengurutkan Descending (besar ke kecil), cukup ubah tanda perbandingan menjadi arr[j] < arr[j + 1].',
        },
      },
      {
        id: 'algo-m1-selection',
        title: '2. Cara Kerja Selection Sort',
        paragraphs: [
          'Selection Sort membagi array menjadi dua zona: zona terurut di sebelah kiri dan zona belum terurut di sebelah kanan. Pada setiap iterasi i, algoritma memindai seluruh zona belum terurut untuk menemukan indeks nilai minimum (minIndex) lalu menukarnya satu kali dengan arr[i].',
          'Keunggulan utama Selection Sort dibanding Bubble Sort adalah jumlah operasi pertukaran (swap) yang jauh lebih sedikit — maksimal hanya n - 1 kali swap, sangat bermanfaat bila biaya penulisan memori mahal.',
        ],
        analogy:
          'Pada {7, 5, 4, 2}: Pass 1 menemukan nilai minimum 2 (indeks 3) dan menukarnya dengan 7 → {2, 5, 4, 7}. Pass 2 menemukan 4 (indeks 2) dan menukarnya dengan 5 → {2, 4, 5, 7}.',
        codeExample: {
          title: 'Implementasi Selection Sort Ascending di Java',
          code: `static void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        int temp = arr[minIdx];
        arr[minIdx] = arr[i];
        arr[i] = temp;
    }
}`,
        },
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Visualisasi Bubble Sort & Selection Sort',
      description:
        'Amati perbedaan pola perbandingan dan jumlah pertukaran (swap) antara Bubble Sort dan Selection Sort secara langsung langkah demi langkah.',
      tasks: [
        'Jalankan Bubble Sort (Ascending) pada preset {5, 1, 4, 2} dan hitung jumlah swap yang terjadi.',
        'Beralih ke Selection Sort pada preset {7, 5, 4, 2} dan perhatikan bahwa pertukaran hanya terjadi di akhir tiap pass.',
        'Ubah mode menjadi Descending untuk melihat bagaimana kondisi perbandingan dibalik.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'algo-m1-complexity',
        title: '3. Analisis Kompleksitas & Perbandingan Bubble vs Selection Sort',
        paragraphs: [
          'Kedua algoritma bersifat In-Place (Space Complexity O(1)) karena hanya membutuhkan variabel sementara temp. Namun keduanya memiliki kompleksitas kuadratik O(n²) pada kasus rata-rata dan terburuk sehingga kurang ideal untuk jutaan data.',
        ],
        table: {
          caption: 'Perbandingan Bubble Sort dan Selection Sort',
          headers: ['Aspek', 'Bubble Sort', 'Selection Sort'],
          rows: [
            ['Best Case Time', 'O(n) (dengan flag swapped)', 'O(n²) (selalu memindai sisa array)'],
            ['Average / Worst Time', 'O(n²)', 'O(n²)'],
            ['Space Complexity', 'O(1) (In-Place)', 'O(1) (In-Place)'],
            ['Stabilitas (Stable)', 'Ya (Stable)', 'Tidak (Unstable pada swap jarak jauh)'],
            ['Jumlah Swap Maksimal', 'Hingga n(n - 1) / 2 swap', 'Maksimal n - 1 swap (jauh lebih hemat)'],
          ],
        },
        prosCons: {
          title: 'Ringkasan Kelebihan & Keterbatasan Sorting O(n²)',
          pros: [
            'Sangat mudah dipahami dan diimplementasikan tanpa rekursi.',
            'Tidak memerlukan alokasi memori array tambahan (Space Complexity O(1)).',
            'Bubble Sort adaptif terhadap data yang hampir terurut jika memakai flag swapped.',
          ],
          cons: [
            'Waktu eksekusi melonjak drastis O(n²) ketika jumlah data n membesar.',
            'Selection Sort tetap melakukan n(n-1)/2 perbandingan walau array sudah terurut.',
          ],
        },
      },
    ],
    codelab: {
      title: 'Codelab 1: Bubble & Selection Sort Descending',
      fileName: 'IterativeSortDescending.java',
      context:
        'Lengkapi implementasi Bubble Sort dan Selection Sort untuk mengurutkan array {5, 1, 4, 2, 8, 3, 7, 6, 9, 0} secara Descending (terbesar ke terkecil).',
      instructions:
        'Isi 6 bagian kosong pada kondisi pertukaran Bubble Sort dan pencarian indeks maksimum Selection Sort, lalu klik Periksa & Jalankan.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['<'],
          placeholder: 'op',
          hint: 'Untuk Descending, tukar jika elemen kiri lebih kecil (<) daripada elemen kanan.',
          widthCh: 4,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['arr[j + 1]', 'arr[j+1]'],
          placeholder: 'elemen',
          hint: 'Pindahkan nilai elemen sebelah kanan (arr[j + 1]) ke posisi arr[j].',
          widthCh: 11,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['temp'],
          placeholder: 'var',
          hint: 'Masukkan nilai sementara yang disimpan di temp ke arr[j + 1].',
          widthCh: 6,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['i'],
          placeholder: 'idx',
          hint: 'Asumsikan indeks awal iterasi (i) sebagai lokasi elemen terbesar sementara.',
          widthCh: 4,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['>'],
          placeholder: 'op',
          hint: 'Cari elemen yang lebih besar (>) dari arr[maxIdx] untuk urutan Descending.',
          widthCh: 4,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['j'],
          placeholder: 'idx',
          hint: 'Perbarui maxIdx menjadi indeks j ketika ditemukan nilai yang lebih besar.',
          widthCh: 4,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'public class IterativeSortDescending {' }] },
        { lineNumber: 2, parts: [{ type: 'text', value: '    static void bubbleSortDesc(int[] arr) {' }] },
        { lineNumber: 3, parts: [{ type: 'text', value: '        for (int i = 0; i < arr.length - 1; i++) {' }] },
        { lineNumber: 4, parts: [{ type: 'text', value: '            for (int j = 0; j < arr.length - 1 - i; j++) {' }] },
        {
          lineNumber: 5,
          parts: [
            { type: 'text', value: '                if (arr[j] ' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: ' arr[j + 1]) {' },
          ],
        },
        { lineNumber: 6, parts: [{ type: 'text', value: '                    int temp = arr[j];' }] },
        {
          lineNumber: 7,
          parts: [
            { type: 'text', value: '                    arr[j] = ' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: ';' },
          ],
        },
        {
          lineNumber: 8,
          parts: [
            { type: 'text', value: '                    arr[j + 1] = ' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 9, parts: [{ type: 'text', value: '                }' }] },
        { lineNumber: 10, parts: [{ type: 'text', value: '            }' }] },
        { lineNumber: 11, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 12, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 13, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 14, parts: [{ type: 'text', value: '    static void selectionSortDesc(int[] arr) {' }] },
        { lineNumber: 15, parts: [{ type: 'text', value: '        for (int i = 0; i < arr.length - 1; i++) {' }] },
        {
          lineNumber: 16,
          parts: [
            { type: 'text', value: '            int maxIdx = ' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 17, parts: [{ type: 'text', value: '            for (int j = i + 1; j < arr.length; j++) {' }] },
        {
          lineNumber: 18,
          parts: [
            { type: 'text', value: '                if (arr[j] ' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: ' arr[maxIdx]) {' },
          ],
        },
        {
          lineNumber: 19,
          parts: [
            { type: 'text', value: '                    maxIdx = ' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 20, parts: [{ type: 'text', value: '                }' }] },
        { lineNumber: 21, parts: [{ type: 'text', value: '            }' }] },
        { lineNumber: 22, parts: [{ type: 'text', value: '            int temp = arr[maxIdx]; arr[maxIdx] = arr[i]; arr[i] = temp;' }] },
        { lineNumber: 23, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 24, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 25, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        'Original Array : [5, 1, 4, 2, 8, 3, 7, 6, 9, 0]',
        'Bubble Sort    : [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]',
        'Selection Sort : [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]',
        '',
        'Process finished with exit code 0',
      ],
    },
    challenge: {
      title: 'Tantangan Praktikum 1: Z-App Post Likes Sorter',
      projectName: 'Z-App Social Platform',
      scenario:
        'Sebagai engineer Z-App, bangun modul pengurutan jumlah likes postingan pengguna menggunakan Bubble Sort (dengan flag swapped) dan Selection Sort agar feed dapat diurutkan dari postingan paling viral ke paling sepi (Descending).',
      requirements: [
        'Buat method bubbleSortLikes(int[] likes) dengan optimasi boolean swapped untuk urutan Descending.',
        'Buat method selectionSortLikes(int[] likes) yang mencari maxIdx lalu menukar satu kali per pass.',
        'Hitung dan cetak jumlah pertukaran (swaps) pada masing-masing algoritma.',
      ],
      starterCode: `public class ZAppLikesSorter {
    // TODO 1: Lengkapi bubbleSortLikes (Descending + flag swapped + hitung swap)
    public static int bubbleSortLikes(int[] likes) {
        int swaps = 0;
        for (int i = 0; i < likes.length - 1; i++) {
            // Tulis logika bubble sort di sini
        }
        return swaps;
    }

    // TODO 2: Lengkapi selectionSortLikes (Descending + maxIdx + hitung swap)
    public static int selectionSortLikes(int[] likes) {
        int swaps = 0;
        for (int i = 0; i < likes.length - 1; i++) {
            // Tulis logika selection sort di sini
        }
        return swaps;
    }
}`,
      solutionCode: `public class ZAppLikesSorter {
    public static int bubbleSortLikes(int[] likes) {
        int swaps = 0;
        for (int i = 0; i < likes.length - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < likes.length - 1 - i; j++) {
                if (likes[j] < likes[j + 1]) {
                    int temp = likes[j];
                    likes[j] = likes[j + 1];
                    likes[j + 1] = temp;
                    swaps++;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
        return swaps;
    }

    public static int selectionSortLikes(int[] likes) {
        int swaps = 0;
        for (int i = 0; i < likes.length - 1; i++) {
            int maxIdx = i;
            for (int j = i + 1; j < likes.length; j++) {
                if (likes[j] > likes[maxIdx]) {
                    maxIdx = j;
                }
            }
            if (maxIdx != i) {
                int temp = likes[maxIdx];
                likes[maxIdx] = likes[i];
                likes[i] = temp;
                swaps++;
            }
        }
        return swaps;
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
          label: 'Perbandingan Descending pada Bubble Sort (likes[j] < likes[j + 1])',
          anyPatterns: ['likes\\[\\s*j\\s*\\]\\s*<\\s*likes\\[\\s*j\\s*\\+\\s*1\\s*\\]'],
        },
        {
          id: 'r3',
          label: 'Variabel maxIdx / minIdx dan pencarian ekstrem pada Selection Sort',
          anyPatterns: ['int\\s+maxIdx\\s*=\\s*i[\\s\\S]*likes\\[\\s*j\\s*\\]\\s*>\\s*likes\\[\\s*maxIdx\\s*\\]'],
        },
        {
          id: 'r4',
          label: 'Menghitung total pertukaran (swaps++)',
          anyPatterns: ['swaps\\s*\\+\\+', 'swaps\\s*\\+=\\s*1'],
        },
      ],
      expectedOutput: [
        '=== Z-APP VIRAL FEED SORTER ===',
        'Bubble Sort Desc    : [940, 520, 310, 120, 45] (swaps: 7)',
        'Selection Sort Desc : [940, 520, 310, 120, 45] (swaps: 3)',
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
          'Jika dalam satu pass tidak ada satu pun pertukaran (swapped == false), berarti seluruh elemen sudah terurut sehingga iterasi dihentikan dengan break.',
      },
      {
        id: 'algo-m1-q2',
        question: 'Pada array {5, 1, 4, 2}, bagaimanakah isi array tepat setelah Pass ke-1 Bubble Sort (Ascending) selesai?',
        options: ['{1, 2, 4, 5}', '{1, 4, 2, 5}', '{1, 5, 4, 2}', '{2, 1, 4, 5}'],
        correctIndex: 1,
        explanation:
          'Pass 1 membandingkan (5,1)→{1,5,4,2}, (5,4)→{1,4,5,2}, dan (5,2)→{1,4,2,5}. Nilai terbesar 5 mengapung ke indeks terakhir.',
      },
      {
        id: 'algo-m1-q3',
        question: 'Berapakah jumlah pertukaran (swap) maksimal yang dilakukan oleh Selection Sort untuk mengurutkan array berukuran n?',
        options: ['n(n - 1) / 2', 'n - 1', 'log n', 'n²'],
        correctIndex: 1,
        explanation:
          'Selection Sort hanya melakukan maksimal satu kali swap pada akhir setiap pass luar (i dari 0 hingga n - 2), sehingga total swap maksimal adalah n - 1.',
      },
      {
        id: 'algo-m1-q4',
        question: 'Manakah perbandingan sifat stabilitas (Stability) yang TEPAT antara Bubble Sort dan Selection Sort?',
        options: [
          'Keduanya Unstable',
          'Bubble Sort Stable, sedangkan Selection Sort standar bersifat Unstable',
          'Selection Sort Stable, sedangkan Bubble Sort Unstable',
          'Keduanya memerlukan memori tambahan O(n)',
        ],
        correctIndex: 1,
        explanation:
          'Bubble Sort hanya menukar elemen berdekatan saat syarat ketat (> atau <) terpenuhi sehingga menjaga urutan relatif nilai sama (Stable), sedangkan swap jarak jauh Selection Sort dapat membalik urutan relatif.',
      },
      {
        id: 'algo-m1-q5',
        question: 'Jika ingin mengubah Bubble Sort dari Ascending menjadi Descending di Java, perubahan kondisi perbandingan yang benar adalah:',
        options: [
          'Mengubah arr[j] > arr[j + 1] menjadi arr[j] < arr[j + 1]',
          'Mengubah loop luar i < n - 1 menjadi i < n',
          'Menghapus variabel temp',
          'Mengubah j++ menjadi j += 2',
        ],
        correctIndex: 0,
        explanation:
          'Untuk urutan Descending (besar ke kecil), elemen di kiri harus lebih besar dari kanan; maka pertukaran dilakukan jika arr[j] < arr[j + 1].',
      },
    ],
  },

  // =========================================================================
  // MODUL 2 - INSERTION SORT & SHELL SORT
  // =========================================================================
  {
    labId: 'algoritma',
    id: 2,
    code: 'Modul 02',
    title: 'Insertion Sort & Shell Sort',
    shortTitle: 'Insertion & Shell',
    subtitle: 'Penyisipan Terurut (Shift) dan Pengurutan Berjarak (Gap Sequence)',
    keywords: ['Insertion Sort', 'Shell Sort', 'Gap Sequence', 'Adaptive & Shift'],
    learningGoal:
      'Memahami mekanisme penyisipan elemen (key & shift) pada Insertion Sort serta bagaimana Shell Sort mempercepatnya menggunakan interval jarak (gap = n/2, n/4, ..., 1).',
    concepts: [
      {
        title: 'Insertion Sort (Analogi Kartu Remi)',
        summary:
          'Mengambil satu elemen (key) dari sisi kanan belum terurut, menggeser elemen sisi kiri yang lebih besar ke kanan, lalu menyisipkan key ke celah yang tepat.',
        analogy:
          'Seperti menyusun kartu remi di tangan kiri: tiap mengambil kartu baru, Anda menggeser kartu yang lebih besar ke kanan untuk menyelipkannya di posisi pas.',
      },
      {
        title: 'Adaptif & Efisien pada Data Hampir Terurut',
        summary:
          'Pada array yang sudah atau hampir terurut, kondisi while langsung berhenti sehingga Insertion Sort berjalan sangat cepat dalam O(n).',
        analogy:
          'Jika hampir semua kartu sudah rapi, kartu baru cukup ditaruh di ujung tanpa menggeser banyak kartu lain.',
      },
      {
        title: 'Shell Sort (Gapped Insertion Sort)',
        summary:
          'Menyempurnakan Insertion Sort dengan membandingkan dan menggeser elemen yang berjarak gap (dimulai dari n/2 lalu dibagi 2 hingga gap = 1) agar elemen jauh cepat mendekati posisi akhirnya.',
        analogy:
          'Menyusun rak buku panjang dengan merapikan lompatan besar per 4 rak terlebih dahulu sebelum melakukan penyisipan halus bersebelahan di akhir.',
      },
    ],
    lessonIntro: [
      {
        id: 'algo-m2-insertion',
        title: '1. Cara Kerja Insertion Sort (Key & Pergeseran)',
        paragraphs: [
          'Insertion Sort menganggap elemen pertama (indeks 0) sudah membentuk zona terurut. Mulai dari indeks i = 1 hingga n - 1, elemen arr[i] disimpan ke variabel key, lalu dibandingkan mundur ke kiri (j = i - 1).',
          'Selama elemen arr[j] lebih besar dari key (untuk Ascending), elemen tersebut digeser satu langkah ke kanan (arr[j + 1] = arr[j]). Ketika posisi tepat ditemukan, key disisipkan pada arr[j + 1]. Perhatikan bahwa Insertion Sort menggunakan pergeseran (shift), bukan pertukaran 3-baris berulang.',
        ],
        analogy:
          'Pada {12, 11, 13, 5, 6}: saat key = 5 (i = 3), angka 13, 12, dan 11 masing-masing bergeser satu slot ke kanan sehingga 5 langsung diselipkan di indeks 0 → {5, 11, 12, 13, 6}.',
        codeExample: {
          title: 'Implementasi Insertion Sort Ascending di Java',
          code: `static void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j]; // Geser ke kanan
            j--;
        }
        arr[j + 1] = key; // Sisipkan key
    }
}`,
        },
      },
      {
        id: 'algo-m2-shell',
        title: '2. Shell Sort & Peran Gap Sequence',
        paragraphs: [
          'Kelemahan Insertion Sort muncul ketika elemen terkecil berada di ujung paling kanan — elemen itu harus digeser satu per satu sebanyak n - 1 langkah. Donald Shell mengatasi hal ini dengan membandingkan elemen yang terpisah jarak gap terlebih dahulu.',
          'Shell Sort memulai dengan gap = n / 2, melakukan gapped insertion sort pada setiap sub-daftar berjarak gap, lalu memperkecil gap /= 2 hingga gap == 1. Saat mencapai gap == 1, array sudah hampir terurut sehingga pass Insertion Sort terakhir selesai dalam sekejap!',
        ],
        codeExample: {
          title: 'Implementasi Shell Sort Ascending di Java',
          code: `static void shellSort(int[] arr) {
    int n = arr.length;
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
    }
}`,
          caption: 'Saat gap == 1, perulangan dalam Shell Sort identik dengan Insertion Sort standar.',
        },
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Insertion Sort vs Shell Sort (Gap)',
      description:
        'Bandingkan bagaimana Insertion Sort menggeser elemen satu-per-satu vs bagaimana Shell Sort melompat sejauh gap untuk mempercepat penyusunan array.',
      tasks: [
        'Jalankan Insertion Sort pada preset {12, 11, 13, 5, 6} dan amati bagaimana key = 5 menggeser 3 elemen sekaligus.',
        'Beralih ke Shell Sort pada preset {22, 34, 25, 12, 67, 11, 90, 88, 45} dan perhatikan perubahan nilai gap (4 → 2 → 1).',
        'Bandingkan jumlah pergeseran (shifts) antara Insertion Sort dan Shell Sort pada dataset yang sama.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'algo-m2-complexity',
        title: '3. Analisis Kompleksitas Insertion Sort & Shell Sort',
        paragraphs: [
          'Pemilihan antara Insertion Sort dan Shell Sort sangat dipengaruhi ukuran data dan kebutuhan stabilitas urutan elemen bernilai sama.',
        ],
        table: {
          caption: 'Perbandingan Insertion Sort dan Shell Sort',
          headers: ['Aspek', 'Insertion Sort', 'Shell Sort (gap = n/2)'],
          rows: [
            ['Best Case Time', 'O(n) (sudah terurut)', 'O(n log n)'],
            ['Average Case Time', 'O(n²)', 'Sekitar O(n^1.3) – O(n log² n)'],
            ['Worst Case Time', 'O(n²) (terbalik penuh)', 'O(n²) (dengan gap standar n/2)'],
            ['Space Complexity', 'O(1) (In-Place)', 'O(1) (In-Place)'],
            ['Stabilitas (Stable)', 'Ya (Stable)', 'Tidak (Unstable karena lompatan gap)'],
          ],
        },
        prosCons: {
          title: 'Kelebihan & Kekurangan Insertion dan Shell Sort',
          pros: [
            'Insertion Sort sangat cepat untuk dataset kecil atau data yang datang bertahap (online sorting).',
            'Shell Sort jauh lebih cepat dari Insertion Sort pada dataset menengah tanpa memerlukan memori ekstra O(n).',
          ],
          cons: [
            'Insertion Sort lambat O(n²) saat data besar dan terbalik (reverse-sorted).',
            'Shell Sort bersifat Unstable dan kompleksitas pastinya sangat bergantung pada pemilihan rumus gap.',
          ],
        },
      },
    ],
    codelab: {
      title: 'Codelab 2: Insertion & Shell Sort Descending',
      fileName: 'InsertionShellDescending.java',
      context:
        'Lengkapi algoritma Insertion Sort dan Shell Sort agar mengurutkan data secara Descending (besar ke kecil) sesuai latihan Modul 2.',
      instructions:
        'Isi 6 bagian kosong pada kondisi while, penggeseran elemen, dan penyusutan gap, lalu klik Periksa & Jalankan.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['<'],
          placeholder: 'op',
          hint: 'Untuk Descending, geser elemen kiri yang lebih kecil (<) daripada key.',
          widthCh: 4,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['arr[j]'],
          placeholder: 'elemen',
          hint: 'Geser nilai arr[j] satu langkah ke kanan menuju arr[j + 1].',
          widthCh: 8,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['key'],
          placeholder: 'var',
          hint: 'Sisipkan nilai key yang tadi disimpan pada posisi arr[j + 1].',
          widthCh: 6,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['gap /= 2', 'gap = gap / 2'],
          placeholder: 'update',
          hint: 'Perkecil jarak gap menjadi setengahnya di setiap iterasi (gap /= 2).',
          widthCh: 10,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['<'],
          placeholder: 'op',
          hint: 'Untuk Descending pada Shell Sort, geser elemen arr[j - gap] yang lebih kecil (<) dari temp.',
          widthCh: 4,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['j -= gap', 'j = j - gap'],
          placeholder: 'update',
          hint: 'Mundurkan indeks j sejauh gap (j -= gap).',
          widthCh: 10,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'public class InsertionShellDescending {' }] },
        { lineNumber: 2, parts: [{ type: 'text', value: '    static void insertionSortDesc(int[] arr) {' }] },
        { lineNumber: 3, parts: [{ type: 'text', value: '        for (int i = 1; i < arr.length; i++) {' }] },
        { lineNumber: 4, parts: [{ type: 'text', value: '            int key = arr[i];' }] },
        { lineNumber: 5, parts: [{ type: 'text', value: '            int j = i - 1;' }] },
        {
          lineNumber: 6,
          parts: [
            { type: 'text', value: '            while (j >= 0 && arr[j] ' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: ' key) {' },
          ],
        },
        {
          lineNumber: 7,
          parts: [
            { type: 'text', value: '                arr[j + 1] = ' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 8, parts: [{ type: 'text', value: '                j--;' }] },
        { lineNumber: 9, parts: [{ type: 'text', value: '            }' }] },
        {
          lineNumber: 10,
          parts: [
            { type: 'text', value: '            arr[j + 1] = ' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 11, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 12, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 13, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 14, parts: [{ type: 'text', value: '    static void shellSortDesc(int[] arr) {' }] },
        {
          lineNumber: 15,
          parts: [
            { type: 'text', value: '        for (int gap = arr.length / 2; gap > 0; ' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: ') {' },
          ],
        },
        { lineNumber: 16, parts: [{ type: 'text', value: '            for (int i = gap; i < arr.length; i++) {' }] },
        { lineNumber: 17, parts: [{ type: 'text', value: '                int temp = arr[i];' }] },
        { lineNumber: 18, parts: [{ type: 'text', value: '                int j = i;' }] },
        {
          lineNumber: 19,
          parts: [
            { type: 'text', value: '                while (j >= gap && arr[j - gap] ' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: ' temp) {' },
          ],
        },
        { lineNumber: 20, parts: [{ type: 'text', value: '                    arr[j] = arr[j - gap];' }] },
        {
          lineNumber: 21,
          parts: [
            { type: 'text', value: '                    ' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 22, parts: [{ type: 'text', value: '                }' }] },
        { lineNumber: 23, parts: [{ type: 'text', value: '                arr[j] = temp;' }] },
        { lineNumber: 24, parts: [{ type: 'text', value: '            }' }] },
        { lineNumber: 25, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 26, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 27, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        'Input          : [22, 34, 25, 12, 67, 11, 90, 88, 45]',
        'Insertion Desc : [90, 88, 67, 45, 34, 25, 22, 12, 11]',
        'Shell Desc     : [90, 88, 67, 45, 34, 25, 22, 12, 11]',
        '',
        'Process finished with exit code 0',
      ],
    },
    challenge: {
      title: 'Tantangan Praktikum 2: Z-App Top Influencer Ranking',
      projectName: 'Z-App Social Platform',
      scenario:
        'Z-App meluncurkan leaderboard "Top 100 Influencers" berdasarkan jumlah followers. Implementasikan Insertion Sort dan Shell Sort untuk mengurutkan array followers secara Descending sekaligus mencatat jumlah pergeseran (shifts).',
      requirements: [
        'Buat method insertionSortFollowers(int[] followers) secara Descending dengan pergeseran key.',
        'Buat method shellSortFollowers(int[] followers) menggunakan loop gap = n / 2 hingga gap > 0.',
        'Hitung dan kembalikan jumlah operasi shift agar performa kedua algoritma dapat dibandingkan.',
      ],
      starterCode: `public class ZAppInfluencerRank {
    // TODO 1: Implementasikan Insertion Sort Descending + hitung shifts
    public static int insertionSortFollowers(int[] followers) {
        int shifts = 0;
        for (int i = 1; i < followers.length; i++) {
            // Simpan key dan geser elemen yang lebih kecil
        }
        return shifts;
    }

    // TODO 2: Implementasikan Shell Sort Descending + hitung shifts
    public static int shellSortFollowers(int[] followers) {
        int shifts = 0;
        for (int gap = followers.length / 2; gap > 0; gap /= 2) {
            // Lakukan gapped insertion sort Descending
        }
        return shifts;
    }
}`,
      solutionCode: `public class ZAppInfluencerRank {
    public static int insertionSortFollowers(int[] followers) {
        int shifts = 0;
        for (int i = 1; i < followers.length; i++) {
            int key = followers[i];
            int j = i - 1;
            while (j >= 0 && followers[j] < key) {
                followers[j + 1] = followers[j];
                j--;
                shifts++;
            }
            followers[j + 1] = key;
        }
        return shifts;
    }

    public static int shellSortFollowers(int[] followers) {
        int shifts = 0;
        for (int gap = followers.length / 2; gap > 0; gap /= 2) {
            for (int i = gap; i < followers.length; i++) {
                int temp = followers[i];
                int j = i;
                while (j >= gap && followers[j - gap] < temp) {
                    followers[j] = followers[j - gap];
                    j -= gap;
                    shifts++;
                }
                followers[j] = temp;
            }
        }
        return shifts;
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Menyimpan elemen key dan loop while mundur pada Insertion Sort',
          anyPatterns: ['int\\s+key\\s*=\\s*followers\\[\\s*i\\s*\\][\\s\\S]*while\\s*\\(\\s*j\\s*>=\\s*0'],
        },
        {
          id: 'r2',
          label: 'Pergeseran Descending pada Insertion Sort (followers[j] < key)',
          anyPatterns: ['followers\\[\\s*j\\s*\\]\\s*<\\s*key'],
        },
        {
          id: 'r3',
          label: 'Loop gap mengecil pada Shell Sort (gap /= 2)',
          anyPatterns: ['gap\\s*=\\s*followers\\.length\\s*/\\s*2[\\s\\S]*gap\\s*/=\\s*2'],
        },
        {
          id: 'r4',
          label: 'Pergeseran berjarak gap Descending pada Shell Sort (followers[j - gap] < temp)',
          anyPatterns: ['followers\\[\\s*j\\s*-\\s*gap\\s*\\]\\s*<\\s*temp'],
        },
      ],
      expectedOutput: [
        '=== Z-APP TOP INFLUENCER LEADERBOARD ===',
        'Insertion Sort Desc : [98000, 74500, 51200, 32000, 12400] (shifts: 8)',
        'Shell Sort Desc     : [98000, 74500, 51200, 32000, 12400] (shifts: 4)',
      ],
    },
    quiz: [
      {
        id: 'algo-m2-q1',
        question: 'Kapan Insertion Sort mencapai kinerja terbaiknya (Best Case O(n))?',
        options: [
          'Ketika data tersusun terbalik sepenuhnya (Descending ke Ascending)',
          'Ketika data sudah terurut atau hampir terurut',
          'Ketika semua nilai array bernilai negatif',
          'Insertion Sort tidak pernah bisa mencapai O(n)',
        ],
        correctIndex: 1,
        explanation:
          'Saat data sudah terurut, kondisi while (arr[j] > key) langsung bernilai false pada setiap iterasi sehingga hanya terjadi 1 perbandingan per elemen (total O(n)).',
      },
      {
        id: 'algo-m2-q2',
        question: 'Mengapa Shell Sort pada umumnya jauh lebih cepat daripada Insertion Sort biasa pada dataset acak berukuran sedang?',
        options: [
          'Karena Shell Sort membuat salinan array baru sebanyak log n kali',
          'Karena Shell Sort memindahkan elemen yang jauh dari posisi akhirnya dalam lompatan besar (gap) sebelum penyisipan akhir di gap = 1',
          'Karena Shell Sort menghapus elemen duplikat secara otomatis',
          'Karena Shell Sort tidak pernah membandingkan dua elemen',
        ],
        correctIndex: 1,
        explanation:
          'Lompatan gap memungkinkan elemen kecil di belakang berpindah jauh ke depan dalam sedikit langkah sehingga array sudah hampir terurut saat gap mencapai 1.',
      },
      {
        id: 'algo-m2-q3',
        question: 'Pada array berukuran 9 elemen menggunakan gap awal n / 2 (pembagian integer), berapakah urutan nilai gap yang dijalankan Shell Sort?',
        options: ['9 → 3 → 1', '4 → 2 → 1', '5 → 2 → 1', '4 → 3 → 2 → 1'],
        correctIndex: 1,
        explanation:
          'Dalam pembagian integer Java: 9 / 2 = 4, lalu 4 / 2 = 2, lalu 2 / 2 = 1, dan berhenti saat 1 / 2 = 0.',
      },
      {
        id: 'algo-m2-q4',
        question: 'Pada tahap terakhir Shell Sort (ketika gap == 1), perilaku perulangan dalamnya identik dengan algoritma apa?',
        options: ['Selection Sort', 'Insertion Sort', 'Bubble Sort', 'Quick Sort'],
        correctIndex: 1,
        explanation:
          'Ketika gap bernilai 1, perbandingan j - gap menjadi j - 1 dan pengurangan j -= 1 sama persis dengan Insertion Sort biasa.',
      },
      {
        id: 'algo-m2-q5',
        question: 'Berapakah Space Complexity (kompleksitas ruang tambahan) dari Insertion Sort dan Shell Sort?',
        options: ['O(n) dan O(n)', 'O(1) dan O(n)', 'O(1) dan O(1) karena keduanya In-Place', 'O(log n) dan O(n log n)'],
        correctIndex: 2,
        explanation:
          'Baik Insertion Sort maupun Shell Sort mengurutkan elemen langsung di dalam array asal hanya dengan beberapa variabel lokal (key/temp, i, j, gap) sehingga Space Complexity keduanya O(1).',
      },
    ],
  },

  // =========================================================================
  // MODUL 3 - MERGE SORT & QUICK SORT
  // =========================================================================
  {
    labId: 'algoritma',
    id: 3,
    code: 'Modul 03',
    title: 'Merge Sort & Quick Sort',
    shortTitle: 'Merge & Quick',
    subtitle: 'Rekursi, Paradigma Divide & Conquer, Penggabungan Subarray, dan Partisi Pivot',
    keywords: ['Divide & Conquer', 'Recursion', 'Merge Sort', 'Quick Sort & Pivot'],
    learningGoal:
      'Menguasai prinsip Rekursi dan Divide & Conquer melalui implementasi Merge Sort (Stable O(n log n)) serta Quick Sort (In-Place Pivot Partitioning).',
    concepts: [
      {
        title: 'Rekursi & Divide and Conquer',
        summary:
          'Memecah masalah besar menjadi submasalah lebih kecil (Divide), menyelesaikannya secara rekursif hingga Base Case (Conquer), lalu menggabungkan hasilnya (Combine).',
        analogy:
          'Menghitung tumpukan 1.000 lembar formulir ujian dengan membaginya ke 2 asisten, masing-masing membagi lagi, lalu menggabungkan hasil hitungan yang sudah rapi.',
      },
      {
        title: 'Merge Sort (Belah Dua & Gabung Terurut)',
        summary:
          'Selalu membelah array tepat di tengah (mid = left + (right - left) / 2) hingga tersisa 1 elemen, lalu menggabungkan dua subarray terurut dalam waktu O(n log n) secara konsisten.',
        analogy:
          'Seperti menggabungkan dua tumpukan kartu yang masing-masing sudah urut dengan selalu mengambil kartu terdepan yang lebih kecil ke meja baru.',
      },
      {
        title: 'Quick Sort (Partisi Berbasis Pivot)',
        summary:
          'Memilih satu elemen sebagai Pivot (misal arr[high]), lalu mempartisi elemen lebih kecil ke kiri pivot dan lebih besar ke kanan pivot secara In-Place sebelum merekursi kedua sisi.',
        analogy:
          'Menunjuk satu mahasiswa dengan tinggi rata-rata sebagai patokan: yang lebih pendek berdiri di kirinya, yang lebih tinggi di kanannya, lalu ulangi di masing-masing kelompok.',
      },
    ],
    lessonIntro: [
      {
        id: 'algo-m3-merge',
        title: '1. Divide & Conquer pada Merge Sort',
        paragraphs: [
          'Untuk dataset ribuan hingga jutaan elemen, algoritma O(n²) terlalu lambat. Paradigma Divide and Conquer memangkas kompleksitas menjadi O(n log n). Setiap fungsi rekursif wajib memiliki Base Case (kondisi berhenti, misalnya left >= right saat subarray hanya 1 elemen) agar tidak terjadi StackOverflowError.',
          'Merge Sort terdiri dari dua bagian: fungsi mergeSort(arr, left, right) untuk membelah array secara rekursif, dan fungsi merge(arr, left, mid, right) yang menyalin belahan kiri & kanan ke array sementara lalu menggabungkannya kembali secara terurut.',
        ],
        analogy:
          'Perhatikan {38, 27, 43, 3}: dibelah menjadi {38, 27} dan {43, 3}, lalu {38}, {27}, {43}, {3}. Saat fase Combine, {38} & {27} bergabung menjadi {27, 38}; {43} & {3} menjadi {3, 43}; akhirnya digabung menjadi {3, 27, 38, 43}.',
        codeExample: {
          title: 'Struktur Rekursi Merge Sort di Java',
          code: `static void mergeSort(int[] arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);       // Divide kiri
        mergeSort(arr, mid + 1, right);  // Divide kanan
        merge(arr, left, mid, right);    // Combine terurut
    }
}`,
        },
      },
      {
        id: 'algo-m3-quick',
        title: '2. Partisi Pivot (Lomuto) pada Quick Sort',
        paragraphs: [
          'Berbeda dengan Merge Sort yang bekerja keras pada fase Combine, Quick Sort melakukan pekerjaan utamanya pada fase Divide lewat fungsi partition(). Kita memilih pivot = arr[high] dan memelihara batas i untuk zona elemen yang memenuhi syarat di sisi kiri pivot.',
          'Setelah loop partisi selesai, pivot ditukar ke posisi arr[i + 1]. Posisi tersebut kini final dan tidak perlu disentuh lagi; Quick Sort lalu merekursi subarray kiri (low .. pi - 1) dan kanan (pi + 1 .. high).',
        ],
        codeExample: {
          title: 'Fungsi Partition (Lomuto) Ascending pada Quick Sort',
          code: `static int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
        }
    }
    int temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp;
    return i + 1;
}`,
          caption: 'Untuk mengurutkan Descending, ubah syarat partisi menjadi arr[j] > pivot.',
        },
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Visualisasi Merge Sort & Quick Sort',
      description:
        'Telusuri pembelahan & penggabungan subarray pada Merge Sort serta pergerakan pointer i, j, dan Pivot pada Quick Sort.',
      tasks: [
        'Jalankan Merge Sort pada preset {38, 27, 43, 3, 19, 10} dan lihat rentang [left..mid] dan [mid+1..right] yang digabungkan.',
        'Beralih ke Quick Sort pada preset {10, 7, 8, 9, 1, 5} dan amati penempatan Pivot pada posisi finalnya.',
        'Coba mode Descending dan perhatikan perbedaan arah perbandingan.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'algo-m3-complexity',
        title: '3. Analisis Kompleksitas Merge Sort vs Quick Sort',
        paragraphs: [
          'Merge Sort menjamin O(n log n) bahkan di kasus terburuk namun butuh memori tambahan O(n). Quick Sort hemat memori (In-Place, stack rekursi O(log n)) dan sangat cepat di praktik, namun dapat melambat menjadi O(n²) jika pivot selalu dipilih dari elemen ekstrem pada data yang sudah terurut.',
        ],
        table: {
          caption: 'Perbandingan Merge Sort dan Quick Sort',
          headers: ['Aspek', 'Merge Sort', 'Quick Sort'],
          rows: [
            ['Best / Average Time', 'O(n log n)', 'O(n log n)'],
            ['Worst Case Time', 'O(n log n) (Dijamin stabil)', 'O(n²) (Pivot selalu min/max)'],
            ['Space Complexity', 'O(n) (Array sementara)', 'O(log n) (Call Stack rekursi, In-Place)'],
            ['Stabilitas (Stable)', 'Ya (Stable)', 'Tidak (Unstable)'],
            ['Penggunaan Ideal', 'LinkedList, data sangat besar/eksternal', 'Array di RAM dengan cache locality tinggi'],
          ],
        },
        prosCons: {
          title: 'Trade-off Merge Sort dan Quick Sort',
          pros: [
            'Jauh lebih cepat dari algoritma O(n²) — untuk 1 juta data, n log n hanya ~20 juta operasi vs 1 triliun operasi.',
            'Merge Sort stabil dan punya jaminan worst-case O(n log n).',
            'Quick Sort tidak memerlukan alokasi array sementara sebesar n.',
          ],
          cons: [
            'Merge Sort memakan memori tambahan O(n) untuk buffer penggabungan.',
            'Quick Sort dengan pivot ujung (arr[high]) rentan O(n²) pada array yang sudah terurut.',
          ],
        },
      },
    ],
    codelab: {
      title: 'Codelab 3: MergeSort & QuickSort Descending',
      fileName: 'DivideConquerDescending.java',
      context:
        'Lengkapi fungsi Merge Sort dan Quick Sort Descending sesuai tugas Codelab Modul 3 untuk mengurutkan array dari nilai terbesar ke terkecil.',
      instructions:
        'Isi 6 bagian kosong pada kondisi merge Descending, pemanggilan rekursi, dan partisi pivot Quick Sort.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['>='],
          placeholder: 'op',
          hint: 'Untuk Merge Sort Descending yang stabil, pilih leftArray[i] jika >= rightArray[j].',
          widthCh: 5,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['left < right', 'left<right'],
          placeholder: 'kondisi',
          hint: 'Base case rekursi berhenti jika subarray tinggal 1 elemen; lanjutkan selama left < right.',
          widthCh: 13,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['left + (right - left) / 2', '(left + right) / 2'],
          placeholder: 'rumus mid',
          hint: 'Hitung titik tengah subarray: left + (right - left) / 2.',
          widthCh: 24,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['arr[high]'],
          placeholder: 'pivot',
          hint: 'Pilih elemen paling kanan subarray (arr[high]) sebagai pivot.',
          widthCh: 10,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['>', '>='],
          placeholder: 'op',
          hint: 'Untuk Quick Sort Descending, pindahkan elemen yang lebih besar (>) dari pivot ke sisi kiri.',
          widthCh: 4,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['partition(arr, low, high)'],
          placeholder: 'panggil partition',
          hint: 'Panggil partition(arr, low, high) untuk mendapatkan indeks final pivot (pi).',
          widthCh: 24,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'public class DivideConquerDescending {' }] },
        { lineNumber: 2, parts: [{ type: 'text', value: '    static void mergeDesc(int[] arr, int[] leftArray, int[] rightArray, int left) {' }] },
        { lineNumber: 3, parts: [{ type: 'text', value: '        int i = 0, j = 0, k = left;' }] },
        { lineNumber: 4, parts: [{ type: 'text', value: '        while (i < leftArray.length && j < rightArray.length) {' }] },
        {
          lineNumber: 5,
          parts: [
            { type: 'text', value: '            if (leftArray[i] ' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: ' rightArray[j]) arr[k++] = leftArray[i++];' },
          ],
        },
        { lineNumber: 6, parts: [{ type: 'text', value: '            else arr[k++] = rightArray[j++];' }] },
        { lineNumber: 7, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 8, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 9, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 10, parts: [{ type: 'text', value: '    static void mergeSort(int[] arr, int left, int right) {' }] },
        {
          lineNumber: 11,
          parts: [
            { type: 'text', value: '        if (' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: ') {' },
          ],
        },
        {
          lineNumber: 12,
          parts: [
            { type: 'text', value: '            int mid = ' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 13, parts: [{ type: 'text', value: '            mergeSort(arr, left, mid);' }] },
        { lineNumber: 14, parts: [{ type: 'text', value: '            mergeSort(arr, mid + 1, right);' }] },
        { lineNumber: 15, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 16, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 17, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 18, parts: [{ type: 'text', value: '    static int partition(int[] arr, int low, int high) {' }] },
        {
          lineNumber: 19,
          parts: [
            { type: 'text', value: '        int pivot = ' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 20, parts: [{ type: 'text', value: '        int i = low - 1;' }] },
        { lineNumber: 21, parts: [{ type: 'text', value: '        for (int j = low; j < high; j++) {' }] },
        {
          lineNumber: 22,
          parts: [
            { type: 'text', value: '            if (arr[j] ' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: ' pivot) {' },
          ],
        },
        { lineNumber: 23, parts: [{ type: 'text', value: '                i++; int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;' }] },
        { lineNumber: 24, parts: [{ type: 'text', value: '            }' }] },
        { lineNumber: 25, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 26, parts: [{ type: 'text', value: '        int temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp;' }] },
        { lineNumber: 27, parts: [{ type: 'text', value: '        return i + 1;' }] },
        { lineNumber: 28, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 29, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 30, parts: [{ type: 'text', value: '    static void quickSort(int[] arr, int low, int high) {' }] },
        { lineNumber: 31, parts: [{ type: 'text', value: '        if (low < high) {' }] },
        {
          lineNumber: 32,
          parts: [
            { type: 'text', value: '            int pi = ' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 33, parts: [{ type: 'text', value: '            quickSort(arr, low, pi - 1);' }] },
        { lineNumber: 34, parts: [{ type: 'text', value: '            quickSort(arr, pi + 1, high);' }] },
        { lineNumber: 35, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 36, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 37, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        'Merge Sort Desc : [43, 38, 27, 19, 10, 3]',
        'Quick Sort Desc : [10, 9, 8, 7, 5, 1]',
        '',
        'Process finished with exit code 0',
      ],
    },
    challenge: {
      title: 'Tantangan Praktikum 3: Z-App Scalable Trend Engine (QuickSort)',
      projectName: 'Z-App Social Platform',
      scenario:
        'Dataset "Top 100 Influencers" Z-App kini berkembang menjadi ribuan kreator. Implementasikan QuickSort Descending secara rekursif tanpa menggunakan Arrays.sort() agar pengurutan tetap cepat dalam O(n log n) dan hemat memori.',
      requirements: [
        'Buat method quickSort(int[] scores, int low, int high) dengan Base Case low < high.',
        'Buat method partition(int[] scores, int low, int high) yang memilih pivot = scores[high] dan mempartisi nilai lebih besar ke kiri.',
        'Lakukan pemanggilan rekursif ke kiri (low, pi - 1) dan kanan (pi + 1, high).',
      ],
      starterCode: `public class ZAppQuickSort {
    public static void quickSort(int[] scores, int low, int high) {
        // TODO 1: Base case & panggil partition lalu rekursi kiri-kanan
    }

    private static int partition(int[] scores, int low, int high) {
        // TODO 2: Pilih pivot, partisi Descending, dan kembalikan indeks pivot
        return low;
    }
}`,
      solutionCode: `public class ZAppQuickSort {
    public static void quickSort(int[] scores, int low, int high) {
        if (low < high) {
            int pi = partition(scores, low, high);
            quickSort(scores, low, pi - 1);
            quickSort(scores, pi + 1, high);
        }
    }

    private static int partition(int[] scores, int low, int high) {
        int pivot = scores[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (scores[j] > pivot) {
                i++;
                int temp = scores[i];
                scores[i] = scores[j];
                scores[j] = temp;
            }
        }
        int temp = scores[i + 1];
        scores[i + 1] = scores[high];
        scores[high] = temp;
        return i + 1;
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Base case rekursif if (low < high)',
          anyPatterns: ['if\\s*\\(\\s*low\\s*<\\s*high\\s*\\)'],
        },
        {
          id: 'r2',
          label: 'Pemanggilan rekursif quickSort(scores, low, pi - 1) dan (pi + 1, high)',
          anyPatterns: ['quickSort\\s*\\([^,]+,\\s*low\\s*,\\s*\\w+\\s*-\\s*1\\s*\\)[\\s\\S]*quickSort\\s*\\([^,]+,\\s*\\w+\\s*\\+\\s*1\\s*,\\s*high\\s*\\)'],
        },
        {
          id: 'r3',
          label: 'Penentuan pivot dan partisi Descending (scores[j] > pivot)',
          anyPatterns: ['int\\s+pivot\\s*=\\s*scores\\[\\s*high\\s*\\][\\s\\S]*scores\\[\\s*j\\s*\\]\\s*>=?\\s*pivot'],
        },
        {
          id: 'r4',
          label: 'Menempatkan pivot ke posisi final (i + 1) dan return i + 1',
          anyPatterns: ['return\\s+i\\s*\\+\\s*1'],
        },
      ],
      expectedOutput: [
        '=== Z-APP SCALABLE TREND ENGINE ===',
        'Top 5 Scores (QuickSort Desc): [99500, 88200, 73100, 64000, 41200]',
      ],
    },
    quiz: [
      {
        id: 'algo-m3-q1',
        question: 'Apa yang akan terjadi jika fungsi rekursif seperti mergeSort atau quickSort tidak memiliki Base Case yang benar?',
        options: [
          'Program langsung mengembalikan array terurut dalam O(1)',
          'Fungsi memanggil dirinya tanpa henti hingga memicu StackOverflowError',
          'Compiler Java otomatis mengubahnya menjadi Bubble Sort',
          'Array akan otomatis terhapus dari memori',
        ],
        correctIndex: 1,
        explanation:
          'Base Case (misalnya if (left < right)) menghentikan rekursi ketika subarray tinggal 1 elemen. Tanpa kondisi berhenti, Call Stack akan penuh dan menyebabkan StackOverflowError.',
      },
      {
        id: 'algo-m3-q2',
        question: 'Apa kelemahan utama Merge Sort dibandingkan Quick Sort dari sisi penggunaan memori?',
        options: [
          'Merge Sort membutuhkan ruang tambahan O(n) untuk array sementara saat proses merge',
          'Merge Sort memiliki Worst Case O(n²)',
          'Merge Sort tidak stabil (Unstable)',
          'Merge Sort tidak dapat digunakan pada tipe data int',
        ],
        correctIndex: 0,
        explanation:
          'Merge Sort selalu mengalokasikan array sementara sebesar O(n) saat menggabungkan dua subarray, sementara Quick Sort bekerja In-Place dengan stack O(log n).',
      },
      {
        id: 'algo-m3-q3',
        question: 'Pada kondisi apakah Quick Sort dengan pemilihan pivot elemen terakhir (arr[high]) mengalami Worst Case O(n²)?',
        options: [
          'Ketika array berisi angka acak seragam',
          'Ketika array sudah terurut menaik atau menurun sehingga partisi selalu sangat timpang (0 dan n-1 elemen)',
          'Ketika ukuran array adalah bilangan genap',
          'Quick Sort tidak pernah mengalami O(n²)',
        ],
        correctIndex: 1,
        explanation:
          'Jika data sudah terurut, elemen terakhir selalu merupakan nilai terbesar/terkecil sehingga partisi hanya memangkas 1 elemen tiap tingkat rekursi (kedalaman n, total O(n²)).',
      },
      {
        id: 'algo-m3-q4',
        question: 'Mengapa rumus titik tengah Merge Sort sering ditulis mid = left + (right - left) / 2 dibanding (left + right) / 2?',
        options: [
          'Agar hasil pembagian selalu bilangan ganjil',
          'Untuk mencegah integer overflow ketika nilai left dan right sangat besar',
          'Karena operator + tidak bisa dipakai dalam rekursi',
          'Agar kompleksitas turun menjadi O(n)',
        ],
        correctIndex: 1,
        explanation:
          'Jika left dan right keduanya mendekati Integer.MAX_VALUE, penjumlahan left + right dapat melampaui batas int (overflow), sedangkan left + (right - left) / 2 tetap aman.',
      },
      {
        id: 'algo-m3-q5',
        question: 'Dalam paradigma Divide and Conquer, urutan tiga tahapan utamanya adalah:',
        options: [
          'Combine → Divide → Conquer',
          'Divide (pecah masalah) → Conquer (selesaikan rekursif) → Combine (gabungkan hasil)',
          'Swap → Shift → Partition',
          'Hash → Probe → Merge',
        ],
        correctIndex: 1,
        explanation:
          'Divide and Conquer membagi masalah menjadi submasalah lebih kecil (Divide), menyelesaikannya secara rekursif (Conquer), lalu menyatukan solusi submasalah (Combine).',
      },
    ],
  },

  // =========================================================================
  // MODUL 4 - LINEAR, BINARY, & INTERPOLATION SEARCH
  // =========================================================================
  {
    labId: 'algoritma',
    id: 4,
    code: 'Modul 04',
    title: 'Linear, Binary & Interpolation Search',
    shortTitle: 'Searching',
    subtitle: 'Pencarian Sekuensial, Pembagian Biner O(log n), dan Perkiraan Probe Interpolasi',
    keywords: ['Linear Search', 'Binary Search', 'Interpolation Search', 'Distribusi Data'],
    learningGoal:
      'Membandingkan cara kerja, prasyarat data, rumus indeks, serta kompleksitas waktu Linear Search, Binary Search, dan Interpolation Search pada berbagai distribusi data.',
    concepts: [
      {
        title: 'Linear Search (Pencarian Berurutan)',
        summary:
          'Memeriksa elemen satu per satu dari indeks 0 hingga n - 1. Tidak memerlukan data terurut dan bekerja pada tipe data apa pun, namun berkinerja O(n).',
        analogy:
          'Mencari sebuah nama di tumpukan kartu absensi yang masih acak dengan mengeceknya satu lembar demi satu lembar dari atas.',
      },
      {
        title: 'Binary Search (Bagi Dua Terurut)',
        summary:
          'Wajib pada data terurut. Membandingkan target dengan indeks tengah mid = (low + high) / 2 lalu membuang separuh ruang pencarian di tiap langkah sehingga hanya O(log n).',
        analogy:
          'Membuka buku kamus tepat di tengah: jika kata yang dicari lebih awal, langsung tutup separuh kanan dan ulangi pada separuh kiri.',
      },
      {
        title: 'Interpolation Search (Perkiraan Proporsional)',
        summary:
          'Memperkirakan posisi probe berdasarkan kedekatan nilai target terhadap batas arr[low] dan arr[high]. Mencapai O(log(log n)) pada data numerik seragam, namun turun ke O(n) jika data sangat miring.',
        analogy:
          'Saat mencari kata berawalan "W" di kamus cetak, kita langsung membuka dekat halaman belakang, bukan tepat di tengah buku.',
      },
    ],
    lessonIntro: [
      {
        id: 'algo-m4-linear-binary',
        title: '1. Dari Linear Search ke Binary Search',
        paragraphs: [
          'Linear Search adalah metode paling fleksibel: array tidak perlu diurutkan, tipe data boleh berupa String atau objek apa pun, dan kodenya cukup satu loop for. Namun untuk 1 juta data, Linear Search memerlukan hingga 1.000.000 perbandingan di kasus terburuk.',
          'Jika data sudah terurut, Binary Search memangkas ruang pencarian tepat separuh pada setiap langkah. Untuk 1 juta data, Binary Search hanya memerlukan maksimal 20 perbandingan (log₂ 1.000.000 ≈ 20)! Kuncinya adalah memperbarui low = mid + 1 saat data[mid] < target, atau high = mid - 1 saat data[mid] > target.',
        ],
        codeExample: {
          title: 'Perbandingan Linear Search & Binary Search di Java',
          code: `static int binarySearch(int[] data, int target) {
    int low = 0, high = data.length - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (data[mid] == target) return mid;
        else if (data[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
        },
      },
      {
        id: 'algo-m4-interpolation',
        title: '2. Rumus Probe pada Interpolation Search',
        paragraphs: [
          'Binary Search selalu membelah tepat di tengah secara mekanis tanpa melihat seberapa dekat nilai target ke ujung bawah atau ujung atas. Interpolation Search menghitung estimasi posisi probe menggunakan rumus proporsi linear:',
          'pos = low + ((target - data[low]) * (high - low)) / (data[high] - data[low])',
          'Syarat loop-nya juga lebih ketat: while (low <= high && target >= data[low] && target <= data[high]) agar nilai probe tidak keluar dari batas indeks array serta menghindari pembagian nol bila data[high] == data[low].',
        ],
        analogy:
          'Pada array {10, 20, 30, 40, 50, 60, 70, 80} (seragam) untuk target = 70: pos = 0 + ((70 - 10) * 7) / (80 - 10) = 6 → langsung tepat di indeks 6 hanya dalam 1 langkah!',
        codeExample: {
          title: 'Implementasi Interpolation Search di Java',
          code: `static int interpolationSearch(int[] data, int target) {
    int low = 0, high = data.length - 1;
    while (low <= high && target >= data[low] && target <= data[high]) {
        if (data[low] == data[high]) {
            return data[low] == target ? low : -1;
        }
        int pos = low + ((target - data[low]) * (high - low))
                      / (data[high] - data[low]);
        if (data[pos] == target) return pos;
        else if (data[pos] < target) low = pos + 1;
        else high = pos - 1;
    }
    return -1;
}`,
        },
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Linear vs Binary vs Interpolation Search',
      description:
        'Bandingkan jumlah perbandingan dan lokasi indeks probe dari ketiga algoritma pada data Seragam, data Miring (Skewed), dan data Acak.',
      tasks: [
        'Pilih preset Data Seragam {10, 20, ..., 150}, cari target 120 dengan Binary Search vs Interpolation Search — lihat bedanya!',
        'Pindah ke preset Modul 4 {1, 2, 3, 4, 5, 6, 7, 8, 9, 15, 18, 40, 50, 55, 60}, cari target 40 dan amati substitusi rumus pos langkah demi langkah (9 → 12 → 11).',
        'Coba preset Data Acak dengan Linear Search untuk mencari nilai 30 pada {10, 12, 55, 30, 27, 44, 39, 77}.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'algo-m4-complexity',
        title: '3. Tabel Perbandingan Kompleksitas & Pemilihan Algoritma',
        paragraphs: [
          'Interpolation Search bukan pengganti mutlak Binary Search. Pada data numerik yang sangat miring/berkelompok, perkiraan interpolasi bisa meleset jauh dan terdegradasi menjadi O(n). Sementara itu, untuk pencarian String (seperti username), Binary Search tetap pilihan utama karena Interpolation memerlukan aritmetika numerik.',
        ],
        table: {
          caption: 'Perbandingan Linear, Binary, dan Interpolation Search',
          headers: ['Algoritma', 'Syarat Data', 'Best', 'Average', 'Worst'],
          rows: [
            ['Linear Search', 'Bebas (boleh acak)', 'O(1)', 'O(n)', 'O(n)'],
            ['Binary Search', 'Wajib terurut', 'O(1)', 'O(log n)', 'O(log n)'],
            ['Interpolation Search', 'Wajib terurut + numerik seragam', 'O(1)', 'O(log(log n))', 'O(n) (data miring)'],
          ],
        },
        prosCons: {
          title: 'Panduan Cepat Memilih Algoritma Searching',
          pros: [
            'Gunakan Linear Search jika data sedikit, acak, atau jarang dicari.',
            'Gunakan Binary Search sebagai standar aman O(log n) untuk data terurut apa pun termasuk String.',
            'Gunakan Interpolation Search untuk data numerik terurut yang jaraknya merata (mis. daftar harga kelipatan tetap, timestamp teratur).',
          ],
          cons: [
            'Binary & Interpolation gagal jika array belum terurut dan sulit dipakai langsung pada LinkedList.',
            'Interpolation Search tidak cocok untuk data non-numerik dan rentan melambat O(n) pada distribusi timpang.',
          ],
        },
      },
    ],
    codelab: {
      title: 'Codelab 4: Binary & Interpolation Search',
      fileName: 'SearchCodelab.java',
      context:
        'Lengkapi bagian kode yang kosong pada Binary Search dan Interpolation Search sesuai Task 2 & Task 3 Codelab Modul 4.',
      instructions:
        'Isi 8 bagian kosong pada batas indeks, rumus middle/probe, dan pembaruan low/high, lalu klik Periksa & Jalankan.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['0'],
          placeholder: '0',
          hint: 'Indeks batas bawah selalu dimulai dari 0.',
          widthCh: 4,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['1'],
          placeholder: '1',
          hint: 'Indeks terakhir array adalah data.length - 1.',
          widthCh: 4,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['high'],
          placeholder: 'var',
          hint: 'Titik tengah dihitung dari (low + high) / 2.',
          widthCh: 6,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['<'],
          placeholder: 'op',
          hint: 'Jika data[middle] lebih kecil (<) dari target, cari di sisi kanan dengan menaikkan low.',
          widthCh: 4,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['data[low]'],
          placeholder: 'min',
          hint: 'Pastikan target >= data[low] agar tetap berada dalam rentang pencarian.',
          widthCh: 10,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['data[high]'],
          placeholder: 'max',
          hint: 'Pastikan target <= data[high] agar rumus interpolasi tidak melampaui indeks.',
          widthCh: 11,
        },
        b7: {
          id: 'b7',
          acceptedAnswers: ['high'],
          placeholder: 'var',
          hint: 'Rumus interpolasi mengalikan selisih nilai dengan rentang indeks (high - low).',
          widthCh: 6,
        },
        b8: {
          id: 'b8',
          acceptedAnswers: ['-1'],
          placeholder: '-1',
          hint: 'Kembalikan -1 jika seluruh ruang pencarian habis dan target tidak ditemukan.',
          widthCh: 5,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'public class SearchCodelab {' }] },
        { lineNumber: 2, parts: [{ type: 'text', value: '    static int binarySearch(int[] data, int target) {' }] },
        {
          lineNumber: 3,
          parts: [
            { type: 'text', value: '        int low = ' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: ', high = data.length - ' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 4, parts: [{ type: 'text', value: '        while (low <= high) {' }] },
        {
          lineNumber: 5,
          parts: [
            { type: 'text', value: '            int middle = (low + ' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: ') / 2;' },
          ],
        },
        { lineNumber: 6, parts: [{ type: 'text', value: '            if (data[middle] == target) return middle;' }] },
        {
          lineNumber: 7,
          parts: [
            { type: 'text', value: '            else if (data[middle] ' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: ' target) low = middle + 1;' },
          ],
        },
        { lineNumber: 8, parts: [{ type: 'text', value: '            else high = middle - 1;' }] },
        { lineNumber: 9, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 10, parts: [{ type: 'text', value: '        return -1;' }] },
        { lineNumber: 11, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 12, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 13, parts: [{ type: 'text', value: '    static int interpolationSearch(int[] data, int target) {' }] },
        { lineNumber: 14, parts: [{ type: 'text', value: '        int low = 0, high = data.length - 1;' }] },
        {
          lineNumber: 15,
          parts: [
            { type: 'text', value: '        while (low <= high && target >= ' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: ' && target <= ' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: ') {' },
          ],
        },
        {
          lineNumber: 16,
          parts: [
            { type: 'text', value: '            int pos = low + ((target - data[low]) * (' },
            { type: 'blank', blankId: 'b7' },
            { type: 'text', value: ' - low)) / (data[high] - data[low]);' },
          ],
        },
        { lineNumber: 17, parts: [{ type: 'text', value: '            if (data[pos] == target) return pos;' }] },
        { lineNumber: 18, parts: [{ type: 'text', value: '            else if (data[pos] < target) low = pos + 1;' }] },
        { lineNumber: 19, parts: [{ type: 'text', value: '            else high = pos - 1;' }] },
        { lineNumber: 20, parts: [{ type: 'text', value: '        }' }] },
        {
          lineNumber: 21,
          parts: [
            { type: 'text', value: '        return ' },
            { type: 'blank', blankId: 'b8' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 22, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 23, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        'Binary Search (target 63)        -> Element found at index: 7',
        'Interpolation Search (target 45) -> Element found at index: 8',
        '',
        'Process finished with exit code 0',
      ],
    },
    challenge: {
      title: 'Tantangan Praktikum 4: Z-App Username & Shop Price Search',
      projectName: 'Z-App Social Platform',
      scenario:
        'Implementasikan dua fitur pencarian pada Z-App tanpa memakai Arrays.binarySearch(): Binary Search untuk mencari username (String terurut alfabetis dengan compareTo) dan Interpolation Search untuk mencari harga produk yang berjarak merata di Z-App Shop.',
      requirements: [
        'Buat method searchUsername(String[] users, String target) menggunakan Binary Search dan compareTo().',
        'Buat method searchShopPrice(int[] prices, int targetPrice) menggunakan rumus Interpolation Search.',
        'Pastikan kedua method mengembalikan indeks jika ditemukan atau -1 jika tidak ditemukan.',
      ],
      starterCode: `public class ZAppSearchEngine {
    // TODO 1: Binary Search untuk String[] terurut menggunakan compareTo()
    public static int searchUsername(String[] users, String target) {
        int low = 0, high = users.length - 1;
        while (low <= high) {
            // Tulis logika binary search String di sini
        }
        return -1;
    }

    // TODO 2: Interpolation Search untuk int[] harga seragam
    public static int searchShopPrice(int[] prices, int targetPrice) {
        int low = 0, high = prices.length - 1;
        while (low <= high && targetPrice >= prices[low] && targetPrice <= prices[high]) {
            // Hitung pos dan perbarui low/high
        }
        return -1;
    }
}`,
      solutionCode: `public class ZAppSearchEngine {
    public static int searchUsername(String[] users, String target) {
        int low = 0, high = users.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int cmp = users[mid].compareTo(target);
            if (cmp == 0) return mid;
            else if (cmp < 0) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static int searchShopPrice(int[] prices, int targetPrice) {
        int low = 0, high = prices.length - 1;
        while (low <= high && targetPrice >= prices[low] && targetPrice <= prices[high]) {
            if (prices[low] == prices[high]) {
                return prices[low] == targetPrice ? low : -1;
            }
            int pos = low + ((targetPrice - prices[low]) * (high - low))
                          / (prices[high] - prices[low]);
            if (prices[pos] == targetPrice) return pos;
            else if (prices[pos] < targetPrice) low = pos + 1;
            else high = pos - 1;
        }
        return -1;
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Perbandingan alfabetis String menggunakan compareTo / compareToIgnoreCase',
          anyPatterns: ['\\.compareTo(IgnoreCase)?\\s*\\('],
        },
        {
          id: 'r2',
          label: 'Pembaruan batas low = mid + 1 dan high = mid - 1 pada Binary Search',
          anyPatterns: ['low\\s*=\\s*mid\\w*\\s*\\+\\s*1[\\s\\S]*high\\s*=\\s*mid\\w*\\s*-\\s*1'],
        },
        {
          id: 'r3',
          label: 'Rumus probe Interpolation Search memakai (high - low) / (prices[high] - prices[low])',
          anyPatterns: ['prices\\[\\s*high\\s*\\]\\s*-\\s*prices\\[\\s*low\\s*\\]'],
        },
        {
          id: 'r4',
          label: 'Tidak menggunakan library Arrays.binarySearch()',
          anyPatterns: ['^(?![\\s\\S]*Arrays\\.binarySearch)[\\s\\S]*return\\s+-1'],
        },
      ],
      expectedOutput: [
        '=== Z-APP SEARCH ENGINE ===',
        'Username "@nabila" ditemukan di indeks 12 (4 perbandingan)',
        'Harga Rp 120000 ditemukan di indeks 11 (1 perbandingan)',
      ],
    },
    quiz: [
      {
        id: 'algo-m4-q1',
        question: 'Untuk mencari nilai target 67 pada array terurut {8, 11, 19, 23, 45, 50, 67, 72} menggunakan Binary Search, indeks mid pertama yang diperiksa adalah:',
        options: ['Indeks 3 (nilai 23)', 'Indeks 4 (nilai 45)', 'Indeks 6 (nilai 67)', 'Indeks 0 (nilai 8)'],
        correctIndex: 0,
        explanation:
          'low = 0, high = 7 → mid = (0 + 7) / 2 = 3. Karena data[3] = 23 < 67, batas bawah digeser menjadi low = 4.',
      },
      {
        id: 'algo-m4-q2',
        question: 'Kapan Interpolation Search dapat melampaui Binary Search dengan kompleksitas rata-rata O(log(log n))?',
        options: [
          'Ketika array berisi String acak',
          'Ketika array numerik terurut dan nilainya terdistribusi secara seragam/merata',
          'Ketika data disimpan di dalam LinkedList',
          'Ketika target tidak ada di dalam array',
        ],
        correctIndex: 1,
        explanation:
          'Pada data numerik yang terurut dan tersebar merata, rumus interpolasi menebak lokasi target hampir tepat sasaran sehingga kompleksitas rata-ratanya O(log(log n)).',
      },
      {
        id: 'algo-m4-q3',
        question: 'Apa yang terjadi pada performa Interpolation Search jika data numerik terurut sangat miring (skewed), misalnya {1, 2, 3, 4, 5, 1000000}?',
        options: [
          'Tetap O(1)',
          'Terdegradasi menjadi O(n) karena posisi probe terus meleset ke area yang tidak produktif',
          'Menjadi lebih cepat dari O(1)',
          'Program otomatis beralih ke Linear Search',
        ],
        correctIndex: 1,
        explanation:
          'Distribusi ekstrem membuat estimasi proporsi selalu mendekati satu ujung sehingga hanya memangkas sedikit elemen tiap langkah — kasus terburuk O(n).',
      },
      {
        id: 'algo-m4-q4',
        question: 'Mengapa pada Z-App fitur pencarian username (String) memakai Binary Search, bukan Interpolation Search?',
        options: [
          'Binary Search bisa jalan pada data tidak terurut',
          'Interpolation Search memerlukan operasi aritmetika numerik (pengurangan & pembagian nilai) sehingga tidak langsung cocok untuk String',
          'Binary Search selalu O(1)',
          'String di Java tidak bisa dibandingkan dengan compareTo()',
        ],
        correctIndex: 1,
        explanation:
          'Rumus interpolasi membutuhkan selisih numerik (target - data[low]) / (data[high] - data[low]), sedangkan String hanya memiliki urutan leksikografis melalui compareTo().',
      },
      {
        id: 'algo-m4-q5',
        question: 'Pada array 1 miliar (10⁹) elemen terurut, perkiraan maksimal langkah Binary Search dibandingkan Linear Search adalah:',
        options: [
          '~30 langkah (Binary) vs 1 miliar langkah (Linear)',
          '~1.000 langkah (Binary) vs 10.000 langkah (Linear)',
          'Keduanya sama-sama ~500 juta langkah',
          '~100.000 langkah (Binary) vs 1 juta langkah (Linear)',
        ],
        correctIndex: 0,
        explanation:
          'Karena 2³⁰ ≈ 1,07 miliar, Binary Search hanya memerlukan paling banyak ~30 perbandingan, jauh lebih efisien dari 1 miliar langkah Linear Search.',
      },
    ],
  },

  // =========================================================================
  // MODUL 5 - FIBONACCI SEARCH & GREEDY ALGORITHM
  // =========================================================================
  {
    labId: 'algoritma',
    id: 5,
    code: 'Modul 05',
    title: 'Fibonacci Search & Greedy Algorithm',
    shortTitle: 'Fibonacci & Greedy',
    subtitle: 'Pencarian Tanpa Pembagian (Deret Fibonacci) & Optimasi Lokal Greedy Coin Change',
    keywords: ['Fibonacci Search', 'Offset', 'Greedy Choice Property', 'Coin Change'],
    learningGoal:
      'Memahami mekanisme penyempitan ruang pencarian menggunakan deret Fibonacci (O(log n)) serta prinsip optimasi Greedy Algorithm (Greedy Choice Property & Optimal Substructure) pada masalah Coin Change.',
    concepts: [
      {
        title: 'Fibonacci Search (Tanpa Operasi Pembagian)',
        summary:
          'Membagi ruang pencarian terurut dalam rasio tidak sama menggunakan tiga bilangan Fibonacci (fibM, fibMMm1, fibMMm2) dan offset, hanya memakai penjumlahan dan pengurangan.',
        analogy:
          'Mirip Binary Search, tetapi alih-alih selalu membelah pas 50:50 dengan pembagian, titik cek ditentukan lewat bilangan Fibonacci (~38% : 62%).',
      },
      {
        title: 'Greedy Algorithm (Pilihan Lokal Terbaik)',
        summary:
          'Paradigma optimasi yang selalu mengambil keputusan terbaik pada langkah saat ini tanpa pernah menarik kembali (no backtracking) keputusan sebelumnya.',
        analogy:
          'Kasir memberi kembalian Rp286 dengan selalu mengambil pecahan uang terbesar yang masih muat (100, 100, 50, 25, 10, 1) hingga sisa nol.',
      },
      {
        title: 'Kapan Greedy Optimal vs Tidak Optimal',
        summary:
          'Greedy menjamin solusi optimal global hanya jika masalah memenuhi Greedy Choice Property dan Optimal Substructure. Pada denominasi non-kanonik (mis. koin {4, 3, 1} target 6), Greedy bisa gagal menemukan solusi paling sedikit.',
        analogy:
          'Untuk koin {4, 3, 1} dan target 6: Greedy mengambil 4+1+1 (3 koin), padahal solusi optimal sebenarnya adalah 3+3 (2 koin).',
      },
    ],
    lessonIntro: [
      {
        id: 'algo-m5-fibo',
        title: '1. Cara Kerja Fibonacci Search',
        paragraphs: [
          'Deret Fibonacci didefinisikan sebagai F(0) = 0, F(1) = 1, dan F(n) = F(n - 1) + F(n - 2) menghasilkan 0, 1, 1, 2, 3, 5, 8, 13, 21, ... Fibonacci Search mensyaratkan array yang sudah terurut dan memilih bilangan Fibonacci terkecil fibM >= n beserta dua pendahulunya fibMMm1 dan fibMMm2.',
          'Variabel offset (dimulai dari -1) menandai batas akhir bagian kiri array yang sudah dibuang. Pada tiap iterasi, indeks perbandingan dihitung dengan i = Math.min(offset + fibMMm2, n - 1). Jika arr[i] < target, kita geser 1 langkah turun di deret Fibonacci dan perbarui offset = i; jika arr[i] > target, kita geser 2 langkah turun.',
        ],
        analogy:
          'Pada {10, 22, 35, 40, 45, 50, 80, 100} (n = 8) dengan target = 80: fibM = 8, fibMMm1 = 5, fibMMm2 = 3, offset = -1. Cek i = min(-1+3, 7) = 2 (A[2]=35 < 80) → offset=2, fibM=5 → cek i=4 (45 < 80) → cek i=5 (50 < 80) → cek i=6 (80 == 80, ditemukan!).',
        codeExample: {
          title: 'Implementasi Fibonacci Search di Java',
          code: `static int fibonacciSearch(int[] arr, int x, int n) {
    int fibMMm2 = 0, fibMMm1 = 1, fibM = fibMMm2 + fibMMm1;
    while (fibM < n) {
        fibMMm2 = fibMMm1;
        fibMMm1 = fibM;
        fibM = fibMMm1 + fibMMm2;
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
    if (fibMMm1 == 1 && offset + 1 < n && arr[offset + 1] == x)
        return offset + 1;
    return -1;
}`,
        },
      },
      {
        id: 'algo-m5-greedy',
        title: '2. Algoritma Greedy pada Coin Change Problem',
        paragraphs: [
          'Berbeda dari algoritma sorting dan searching, Greedy Algorithm berfokus pada masalah optimasi (meminimalkan biaya/jumlah koin atau memaksimalkan keuntungan). Strateginya: urutkan denominasi dari terbesar ke terkecil, lalu selama sisa >= koin, ambil koin tersebut berulang-ulang.',
          'Contoh pada modul: dengan denominasi {100, 50, 25, 10, 5, 1} dan target 286, Greedy memilih 100 (sisa 186), 100 (sisa 86), 50 (sisa 36), 25 (sisa 11), 10 (sisa 1), dan 1 (sisa 0) — total 6 koin.',
        ],
        codeExample: {
          title: 'Implementasi Greedy Coin Change di Java',
          code: `int[] coins = {100, 50, 25, 10, 5, 1};
int remaining = amount;
int totalCoins = 0;
for (int coin : coins) {
    while (remaining >= coin) {
        remaining -= coin;
        totalCoins++;
        System.out.println("Ambil koin: " + coin);
    }
}`,
        },
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Fibonacci Search & Greedy Coin Change',
      description:
        'Eksplorasi pelacakan variabel fibM, fibMMm1, fibMMm2, dan offset pada Fibonacci Search, lalu uji kasus optimal maupun jebakan (counterexample) pada Greedy Coin Change!',
      tasks: [
        'Pada tab Fibonacci Search, cari target 80 di array {10, 22, 35, 40, 45, 50, 80, 100} dan amati bagaimana rentang aktif bergeser dengan offset.',
        'Pada tab Greedy Coin Change, jalankan preset Modul 5 (target 286) dan preset Rupiah (kembalian Rp 78.000).',
        'Aktifkan preset Jebakan Greedy {4, 3, 1} target 6 untuk membuktikan secara visual bahwa Greedy (3 koin) tidak selalu seoptimal Dynamic Programming (2 koin)!',
      ],
    },
    lessonDeepDive: [
      {
        id: 'algo-m5-complexity',
        title: '3. Kompleksitas Waktu & Evaluasi Keduanya',
        paragraphs: [
          'Fibonacci Search memiliki kompleksitas waktu asimtotik yang setara dengan Binary Search yaitu O(log n) dengan ruang O(1). Sementara Greedy Coin Change bekerja dalam O(n + k), di mana n adalah jumlah jenis denominasi dan k adalah total koin yang dipilih.',
        ],
        table: {
          caption: 'Ringkasan Kompleksitas Fibonacci Search & Greedy Coin Change',
          headers: ['Algoritma', 'Best Case', 'Average / Worst Case', 'Space'],
          rows: [
            ['Fibonacci Search', 'O(1)', 'O(log n)', 'O(1)'],
            ['Greedy Coin Change', 'O(n + k)', 'O(n + k)', 'O(1)'],
          ],
        },
        prosCons: {
          title: 'Kelebihan & Keterbatasan Fibonacci Search & Greedy',
          pros: [
            'Fibonacci Search menghindari operasi pembagian dan hanya memakai penjumlahan/pengurangan (O(1) space).',
            'Greedy Algorithm sangat sederhana, cepat, dan hemat memori dibanding pencarian menyeluruh (exhaustive search).',
          ],
          cons: [
            'Fibonacci Search memerlukan 4 variabel kontrol (fibM, fibMMm1, fibMMm2, offset) sehingga lebih rumit dibanding Binary Search.',
            'Greedy tidak melakukan backtracking dan tidak menjamin solusi optimal global untuk semua jenis masalah (contoh: koin non-kanonik atau 0/1 Knapsack).',
          ],
        },
      },
    ],
    codelab: {
      title: 'Codelab 5: FibonacciSearch & GreedyCoinChange',
      fileName: 'FibonacciAndGreedy.java',
      context:
        'Lengkapi bagian kode kosong dari Task 1 (Fibonacci Search) dan Task 2 (Greedy Coin Change) sesuai Codelab Modul 5.',
      instructions:
        'Isi 8 bagian kosong pada inisialisasi Fibonacci, pembaruan variabel fib, dan loop Greedy Coin Change.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['fibM'],
          placeholder: 'var',
          hint: 'Perbesar bilangan Fibonacci selama fibM masih lebih kecil dari ukuran array n.',
          widthCh: 6,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['fibM'],
          placeholder: 'var',
          hint: 'Loop pencarian berjalan selama fibM > 1.',
          widthCh: 6,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['fibMMm1'],
          placeholder: 'var',
          hint: 'Saat arr[i] < x, turunkan 1 langkah Fibonacci: fibM = fibMMm1.',
          widthCh: 9,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['fibMMm2'],
          placeholder: 'var',
          hint: 'Saat arr[i] > x, turunkan 2 langkah Fibonacci: fibM = fibMMm2.',
          widthCh: 9,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['offset + 1', 'offset+1'],
          placeholder: 'idx',
          hint: 'Jika elemen sisa terakhir cocok, kembalikan indeks offset + 1.',
          widthCh: 11,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['amount'],
          placeholder: 'var',
          hint: 'Inisialisasi sisa jumlah (remaining) dengan nilai target amount.',
          widthCh: 8,
        },
        b7: {
          id: 'b7',
          acceptedAnswers: ['remaining'],
          placeholder: 'var',
          hint: 'Terus ambil koin selama nilai remaining >= coin.',
          widthCh: 11,
        },
        b8: {
          id: 'b8',
          acceptedAnswers: ['coin'],
          placeholder: 'var',
          hint: 'Kurangi remaining dengan nilai denominasi coin yang baru dipilih.',
          widthCh: 6,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'public class FibonacciAndGreedy {' }] },
        { lineNumber: 2, parts: [{ type: 'text', value: '    static int fibonacciSearch(int[] arr, int x, int n) {' }] },
        { lineNumber: 3, parts: [{ type: 'text', value: '        int fibMMm2 = 0, fibMMm1 = 1, fibM = fibMMm1 + fibMMm2;' }] },
        {
          lineNumber: 4,
          parts: [
            { type: 'text', value: '        while (' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: ' < n) { fibMMm2 = fibMMm1; fibMMm1 = fibM; fibM = fibMMm1 + fibMMm2; }' },
          ],
        },
        { lineNumber: 5, parts: [{ type: 'text', value: '        int offset = -1;' }] },
        {
          lineNumber: 6,
          parts: [
            { type: 'text', value: '        while (' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: ' > 1) {' },
          ],
        },
        { lineNumber: 7, parts: [{ type: 'text', value: '            int i = Math.min(offset + fibMMm2, n - 1);' }] },
        { lineNumber: 8, parts: [{ type: 'text', value: '            if (arr[i] < x) {' }] },
        {
          lineNumber: 9,
          parts: [
            { type: 'text', value: '                fibM = ' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: '; fibMMm1 = fibMMm2; fibMMm2 = fibM - fibMMm1; offset = i;' },
          ],
        },
        { lineNumber: 10, parts: [{ type: 'text', value: '            } else if (arr[i] > x) {' }] },
        {
          lineNumber: 11,
          parts: [
            { type: 'text', value: '                fibM = ' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: '; fibMMm1 = fibMMm1 - fibMMm2; fibMMm2 = fibM - fibMMm1;' },
          ],
        },
        { lineNumber: 12, parts: [{ type: 'text', value: '            } else return i;' }] },
        { lineNumber: 13, parts: [{ type: 'text', value: '        }' }] },
        {
          lineNumber: 14,
          parts: [
            { type: 'text', value: '        if (fibMMm1 == 1 && offset + 1 < n && arr[offset + 1] == x) return ' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 15, parts: [{ type: 'text', value: '        return -1;' }] },
        { lineNumber: 16, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 17, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 18, parts: [{ type: 'text', value: '    static int greedyChange(int[] coins, int amount) {' }] },
        {
          lineNumber: 19,
          parts: [
            { type: 'text', value: '        int remaining = ' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: ', totalCoins = 0;' },
          ],
        },
        { lineNumber: 20, parts: [{ type: 'text', value: '        for (int coin : coins) {' }] },
        {
          lineNumber: 21,
          parts: [
            { type: 'text', value: '            while (' },
            { type: 'blank', blankId: 'b7' },
            { type: 'text', value: ' >= coin) {' },
          ],
        },
        {
          lineNumber: 22,
          parts: [
            { type: 'text', value: '                remaining -= ' },
            { type: 'blank', blankId: 'b8' },
            { type: 'text', value: '; totalCoins++;' },
          ],
        },
        { lineNumber: 23, parts: [{ type: 'text', value: '            }' }] },
        { lineNumber: 24, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 25, parts: [{ type: 'text', value: '        return totalCoins;' }] },
        { lineNumber: 26, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 27, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        'Fibonacci Search (target 100) -> Element found at index 7',
        'Greedy Coin Change (321)      -> Total Coins Used: 6 (100,100,100,10,10,1)',
        '',
        'Process finished with exit code 0',
      ],
    },
    challenge: {
      title: 'Tantangan Praktikum 5: Z-App Payment Change Optimizer',
      projectName: 'Z-App Social Platform',
      scenario:
        'Implementasikan kalkulator kembalian Z-App Shop menggunakan Greedy Algorithm dengan denominasi Rupiah {100000, 50000, 20000, 10000, 5000, 2000, 1000} dan validasi apabila uang yang dibayarkan kurang dari harga produk.',
      requirements: [
        'Validasi jika uangDibayar < hargaProduk dengan mencetak pesan error dan mengembalikan -1.',
        'Hitung kembalian = uangDibayar - hargaProduk lalu iterasi seluruh denominasi Rupiah dari terbesar ke terkecil.',
        'Gunakan loop while (remaining >= denom) untuk mengurangi sisa kembalian, mencatat pecahan yang dipakai, dan menghitung total lembar/koin.',
      ],
      starterCode: `public class ZAppPaymentOptimizer {
    private static final int[] RUPIAH = {100000, 50000, 20000, 10000, 5000, 2000, 1000};

    public static int calculateChange(int hargaProduk, int uangDibayar) {
        // TODO 1: Validasi jika pembayaran kurang
        // TODO 2: Hitung sisa kembalian dan terapkan Greedy Algorithm
        int totalNotes = 0;
        return totalNotes;
    }
}`,
      solutionCode: `public class ZAppPaymentOptimizer {
    private static final int[] RUPIAH = {100000, 50000, 20000, 10000, 5000, 2000, 1000};

    public static int calculateChange(int hargaProduk, int uangDibayar) {
        if (uangDibayar < hargaProduk) {
            System.out.println("Pembayaran tidak mencukupi!");
            return -1;
        }
        int remaining = uangDibayar - hargaProduk;
        int totalNotes = 0;
        for (int denom : RUPIAH) {
            while (remaining >= denom) {
                remaining -= denom;
                totalNotes++;
                System.out.println("Pecahan: Rp " + denom + " | Sisa: Rp " + remaining);
            }
        }
        return totalNotes;
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Validasi pembayaran kurang (uangDibayar < hargaProduk)',
          anyPatterns: ['if\\s*\\(\\s*uangDibayar\\s*<\\s*hargaProduk\\s*\\)'],
        },
        {
          id: 'r2',
          label: 'Menghitung selisih kembalian (uangDibayar - hargaProduk)',
          anyPatterns: ['uangDibayar\\s*-\\s*hargaProduk'],
        },
        {
          id: 'r3',
          label: 'Iterasi array denominasi RUPIAH dan loop while (remaining >= ...)',
          anyPatterns: ['for\\s*\\([^)]*RUPIAH[^)]*\\)[\\s\\S]*while\\s*\\([^)]*>=[^)]*\\)'],
        },
        {
          id: 'r4',
          label: 'Mengurangi sisa kembalian (-=) dan menambah penghitung total lembar/koin (++)',
          anyPatterns: ['-=\\s*\\w+[\\s\\S]*totalNotes\\s*\\+\\+'],
        },
      ],
      expectedOutput: [
        '=== Z-APP PAYMENT OPTIMIZER ===',
        'Harga: Rp 22000 | Dibayar: Rp 100000 | Kembalian: Rp 78000',
        'Pecahan: Rp 50000, Rp 20000, Rp 5000, Rp 2000, Rp 1000',
        'Total denominasi digunakan: 5 lembar',
      ],
    },
    quiz: [
      {
        id: 'algo-m5-q1',
        question: 'Apa keunggulan historis utama Fibonacci Search dibandingkan Binary Search pada arsitektur prosesor lama?',
        options: [
          'Bisa berjalan pada array yang tidak terurut',
          'Menentukan indeks pemeriksaan hanya dengan penjumlahan dan pengurangan tanpa operasi pembagian',
          'Memiliki kompleksitas O(1) untuk semua kasus',
          'Tidak membutuhkan array',
        ],
        correctIndex: 1,
        explanation:
          'Binary Search memakai pembagian (low + high) / 2, sedangkan Fibonacci Search cukup memakai penjumlahan (offset + fibMMm2) dan pengurangan bilangan Fibonacci.',
      },
      {
        id: 'algo-m5-q2',
        question: 'Apa fungsi variabel offset pada algoritma Fibonacci Search?',
        options: [
          'Menyimpan nilai target yang dicari',
          'Menandai indeks batas akhir bagian kiri array yang telah dieliminasi dari ruang pencarian',
          'Menghitung total elemen dalam array',
          'Menyimpan jumlah koin kembalian',
        ],
        correctIndex: 1,
        explanation:
          'offset (awal = -1) melacak batas elemen sebelah kiri yang sudah dibuang sehingga indeks pemeriksaan berikutnya dihitung dari offset + fibMMm2.',
      },
      {
        id: 'algo-m5-q3',
        question: 'Dengan denominasi koin {100, 50, 25, 10, 5, 1} dan target 286, berapa jumlah total koin yang dipilih oleh Greedy Algorithm?',
        options: ['4 koin', '5 koin', '6 koin (100, 100, 50, 25, 10, 1)', '8 koin'],
        correctIndex: 2,
        explanation:
          '286 = 100 + 100 + 50 + 25 + 10 + 1, tepat 6 koin sesuai ilustrasi Modul 5.',
      },
      {
        id: 'algo-m5-q4',
        question: 'Dua properti matematis yang harus dipenuhi agar Greedy Algorithm menjamin solusi optimal global adalah:',
        options: [
          'LIFO dan FIFO',
          'Greedy Choice Property dan Optimal Substructure',
          'In-Place dan Stability',
          'Base Case dan Hashing',
        ],
        correctIndex: 1,
        explanation:
          'Masalah harus memiliki Greedy Choice Property (pilihan lokal terbaik mengarah ke optimal global) dan Optimal Substructure (solusi optimal terdiri dari solusi optimal submasalah).',
      },
      {
        id: 'algo-m5-q5',
        question: 'Manakah contoh yang membuktikan Greedy Coin Change TIDAK selalu optimal untuk semua sistem koin?',
        options: [
          'Koin {100, 50, 25, 10, 5, 1} dengan target 286',
          'Koin {4, 3, 1} dengan target 6 — Greedy memilih 4+1+1 (3 koin), padahal optimalnya 3+3 (2 koin)',
          'Koin {10, 5, 1} dengan target 15',
          'Koin {50, 20, 10} dengan target 80',
        ],
        correctIndex: 1,
        explanation:
          'Pada himpunan koin non-kanonik {4, 3, 1} target 6, Greedy terkunci pada pilihan lokal 4 lalu terpaksa mengambil dua koin 1 (3 koin), kalah dari kombinasi 3 + 3 (2 koin).',
      },
    ],
  },

  // =========================================================================
  // MODUL 6 - ARRAY-BASED BST & HUFFMAN CODING
  // =========================================================================
  {
    labId: 'algoritma',
    id: 6,
    code: 'Modul 06',
    title: 'Array-Based BST & Huffman Coding',
    shortTitle: 'BST Array & Huffman',
    subtitle: 'Representasi BST 1-Indexed (2i & 2i+1) serta Kompresi Data Lossless Huffman',
    keywords: ['Array-Based BST', 'Indeks 2i & 2i+1', 'Huffman Coding', 'PriorityQueue & Prefix Code'],
    learningGoal:
      'Memahami representasi Binary Search Tree berbasis array (akar indeks 1, kiri 2i, kanan 2i+1) serta algoritma kompresi lossless Huffman Coding menggunakan PriorityQueue.',
    concepts: [
      {
        title: 'Array-Based Binary Search Tree',
        summary:
          'Menyimpan BST di dalam array tanpa pointer objek Node: root ditempatkan pada indeks 1, anak kiri dari indeks i di 2i, dan anak kanan di 2i + 1.',
        analogy:
          'Seperti denah kursi bernomor matematis: dari nomor kursi induk i, Anda langsung tahu anak kirinya duduk di kursi 2i dan anak kanannya di 2i + 1.',
      },
      {
        title: 'Huffman Coding (Kompresi Lossless)',
        summary:
          'Algoritma Greedy yang memberi kode biner lebih pendek bagi karakter berfrekuensi tinggi dan kode lebih panjang bagi karakter jarang, tanpa kehilangan data sedikit pun.',
        analogy:
          'Seperti kode Morse: huruf yang sangat sering muncul seperti "E" cukup 1 simbol pendek, sedangkan huruf jarang diberi kode lebih panjang untuk menghemat ruang.',
      },
      {
        title: 'Prefix-Free Code & Min-Heap',
        summary:
          'Dengan selalu menggabungkan dua node berfrekuensi terkecil menggunakan PriorityQueue (Min-Heap), semua karakter berada di daun (leaf) sehingga tidak ada satu kode pun yang menjadi awalan kode lain.',
        analogy:
          'Jika A = 0, B = 10, C = 110, D = 111, deretan bit 00010110... bisa didekode langsung tanpa pemisah spasi dan tanpa pernah ambigu.',
      },
    ],
    lessonIntro: [
      {
        id: 'algo-m6-bst-array',
        title: '1. Binary Search Tree Berbasis Array (Indeks 1, 2i, 2i+1)',
        paragraphs: [
          'Selain menggunakan class Node dengan pointer left dan right, BST juga dapat direpresentasikan secara ringkas menggunakan satu array berindeks mulai dari 1. Untuk simpul pada indeks i, anak kirinya berada di 2 * i, anak kanannya di 2 * i + 1, dan induknya (parent) di i / 2.',
          'Aturan BST tetap berlaku mutlak: nilai lebih kecil diarahkan ke 2 * i (kiri) dan nilai lebih besar ke 2 * i + 1 (kanan). Pada urutan penyisipan {50, 30, 70, 20, 40, 60, 80, 25}: 50 → indeks 1, 30 → indeks 2, 70 → indeks 3, 20 → indeks 4, 40 → indeks 5, 60 → indeks 6, 80 → indeks 7, dan 25 (anak kanan 20) → indeks 9 (2 × 4 + 1).',
        ],
        codeExample: {
          title: 'Insert & Search pada Array-Based BST di Java',
          code: `class ArrayBST {
    private Integer[] tree = new Integer[64];

    public void insert(int value) {
        int i = 1; // Root pada indeks 1
        while (i < tree.length) {
            if (tree[i] == null) { tree[i] = value; return; }
            if (value < tree[i]) i = 2 * i;
            else if (value > tree[i]) i = 2 * i + 1;
            else return; // Duplikat diabaikan
        }
    }

    public int search(int target) {
        int i = 1;
        while (i < tree.length && tree[i] != null) {
            if (target == tree[i]) return i;
            i = (target < tree[i]) ? 2 * i : 2 * i + 1;
        }
        return -1;
    }
}`,
        },
      },
      {
        id: 'algo-m6-huffman',
        title: '2. Langkah Membangun Pohon Kompresi Huffman Coding',
        paragraphs: [
          'Dalam pengkodean ASCII standar 8-bit, teks "AAABCABCBD" (10 karakter) membutuhkan 10 × 8 = 80 bit. Dengan Huffman Coding, kita menghitung frekuensi tiap karakter (A: 4, B: 3, C: 2, D: 1), memasukkannya ke Min-Heap (PriorityQueue), lalu berulang kali mengambil 2 simpul berfrekuensi terkecil dan menggabungkannya menjadi simpul induk baru dengan frekuensi gabungan.',
          'Setelah pohon terbentuk, setiap cabang kiri diberi bit 0 dan cabang kanan diberi bit 1. Hasilnya: A = 0 (1 bit), B = 10 (2 bit), C = 110 (3 bit), D = 111 (3 bit). Total panjang bit "AAABCABCBD" menyusut drastis dari 80 bit menjadi hanya 19 bit (penghematan 76,25%)!',
        ],
        codeExample: {
          title: 'Membangun Huffman Tree dengan PriorityQueue di Java',
          code: `PriorityQueue<HuffmanNode> pq = new PriorityQueue<>(
    Comparator.comparingInt(node -> node.freq)
);
// Masukkan semua karakter beserta frekuensinya ke pq
while (pq.size() > 1) {
    HuffmanNode left = pq.poll();
    HuffmanNode right = pq.poll();
    HuffmanNode parent = new HuffmanNode('\\0', left.freq + right.freq);
    parent.left = left;
    parent.right = right;
    pq.add(parent);
}
HuffmanNode root = pq.poll();`,
        },
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Array-Based BST & Kompresor Huffman',
      description:
        'Lihat hubungan langsung antara node pohon BST dan indeks array [1..15], lalu uji kompresi teks secara real-time dengan Huffman Tree!',
      tasks: [
        'Pada tab Array-Based BST, muat preset {50, 30, 70, 20, 40, 60, 80, 25} lalu klik Cari 25 untuk melihat jejak indeks 1 → 2 → 4 → 9.',
        'Coba hapus simpul 20 atau 30 dan perhatikan pergeseran anak pada array.',
        'Pindah ke tab Huffman Coding, ketik teks "AAABCABCBD" (atau nama Anda sendiri!) lalu amati tabel kode biner, pohon bit 0/1, dan persentase penghematan bit dibanding ASCII 8-bit.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'algo-m6-complexity',
        title: '3. Analisis Kompleksitas Array-Based BST & Huffman Coding',
        paragraphs: [
          'Array-Based BST sangat cepat diakses karena tanpa overhead pointer, tetapi boros ruang jika pohon miring (skewed) karena indeks melonjak eksponensial (2^h). Sementara Huffman Coding membangun pohon optimal dalam O(n log n) menggunakan Min-Heap.',
        ],
        table: {
          caption: 'Kompleksitas Operasi Array-Based BST & Huffman Coding',
          headers: ['Algoritma / Struktur', 'Kasus Ideal / Rata-rata', 'Kasus Terburuk', 'Catatan Penting'],
          rows: [
            ['Array-Based BST (Search/Insert)', 'O(log n) (Pohon seimbang)', 'O(n) (Pohon miring)', 'Memori array butuh hingga 2^h slot'],
            ['Huffman Tree Construction', 'O(k log k) (k = karakter unik)', 'O(k log k)', 'Menggunakan PriorityQueue (Min-Heap)'],
            ['Huffman Encode / Decode', 'O(m) (m = panjang teks/bit)', 'O(m)', 'Lossless & Prefix-Free'],
          ],
        },
        prosCons: {
          title: 'Kelebihan & Keterbatasan BST Array dan Huffman Coding',
          pros: [
            'Array-Based BST tidak membutuhkan alokasi objek Node/pointer dan sangat ramah CPU cache.',
            'Huffman Coding menghasilkan kompresi lossless paling optimal untuk kode simbol-per-simbol tanpa ambiguitas (prefix-free).',
          ],
          cons: [
            'Array-Based BST memiliki kapasitas tetap dan memboroskan banyak slot null jika data dimasukkan secara terurut (skewed).',
            'Huffman Coding perlu mengirimkan/menyimpan tabel frekuensi atau struktur pohon agar penerima bisa melakukan dekompresi.',
          ],
        },
      },
    ],
    codelab: {
      title: 'Codelab 6: ArrayBST & HuffmanTree',
      fileName: 'ArrayBstAndHuffman.java',
      context:
        'Lengkapi operasi perpindahan indeks 2*i / 2*i+1 pada Array-Based BST serta penggabungan simpul PriorityQueue dan traversal bit 0/1 pada Huffman Coding.',
      instructions:
        'Isi 8 bagian kosong pada kode ArrayBST dan Huffman Coding berikut, lalu klik Periksa & Jalankan.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['1'],
          placeholder: '1',
          hint: 'Root pada Array-Based BST 1-indexed dimulai dari indeks 1.',
          widthCh: 4,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['2 * i', '2*i'],
          placeholder: 'kiri',
          hint: 'Rumus indeks anak kiri dari simpul indeks i adalah 2 * i.',
          widthCh: 7,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['2 * i + 1', '2*i+1'],
          placeholder: 'kanan',
          hint: 'Rumus indeks anak kanan dari simpul indeks i adalah 2 * i + 1.',
          widthCh: 10,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['PriorityQueue<>', 'PriorityQueue<HuffmanNode>'],
          placeholder: 'PriorityQueue<>',
          hint: 'Gunakan PriorityQueue<> (Min-Heap) untuk selalu mengambil frekuensi terkecil.',
          widthCh: 16,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['poll'],
          placeholder: 'method',
          hint: 'Ambil dan keluarkan simpul berfrekuensi terkecil dari PriorityQueue dengan poll().',
          widthCh: 6,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['left.freq + right.freq', 'right.freq + left.freq'],
          placeholder: 'gabung freq',
          hint: 'Frekuensi simpul induk baru adalah penjumlahan left.freq + right.freq.',
          widthCh: 22,
        },
        b7: {
          id: 'b7',
          acceptedAnswers: ['node.left'],
          placeholder: 'kiri',
          hint: 'Cabang kiri diberi bit "0" → panggil rekursi ke node.left.',
          widthCh: 11,
        },
        b8: {
          id: 'b8',
          acceptedAnswers: ['node.right'],
          placeholder: 'kanan',
          hint: 'Cabang kanan diberi bit "1" → panggil rekursi ke node.right.',
          widthCh: 11,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'public class ArrayBstAndHuffman {' }] },
        { lineNumber: 2, parts: [{ type: 'text', value: '    static void insertBST(Integer[] tree, int value) {' }] },
        {
          lineNumber: 3,
          parts: [
            { type: 'text', value: '        int i = ' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 4, parts: [{ type: 'text', value: '        while (i < tree.length) {' }] },
        { lineNumber: 5, parts: [{ type: 'text', value: '            if (tree[i] == null) { tree[i] = value; return; }' }] },
        {
          lineNumber: 6,
          parts: [
            { type: 'text', value: '            if (value < tree[i]) i = ' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: ';' },
          ],
        },
        {
          lineNumber: 7,
          parts: [
            { type: 'text', value: '            else i = ' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 8, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 9, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 10, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 11, parts: [{ type: 'text', value: '    static HuffmanNode buildHuffman(List<HuffmanNode> leaves) {' }] },
        {
          lineNumber: 12,
          parts: [
            { type: 'text', value: '        PriorityQueue<HuffmanNode> pq = new ' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: '(leaves);' },
          ],
        },
        { lineNumber: 13, parts: [{ type: 'text', value: '        while (pq.size() > 1) {' }] },
        {
          lineNumber: 14,
          parts: [
            { type: 'text', value: '            HuffmanNode left = pq.' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: '();' },
          ],
        },
        { lineNumber: 15, parts: [{ type: 'text', value: '            HuffmanNode right = pq.poll();' }] },
        {
          lineNumber: 16,
          parts: [
            { type: 'text', value: '            HuffmanNode parent = new HuffmanNode(\'\\0\', ' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: ', left, right);' },
          ],
        },
        { lineNumber: 17, parts: [{ type: 'text', value: '            pq.add(parent);' }] },
        { lineNumber: 18, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 19, parts: [{ type: 'text', value: '        return pq.poll();' }] },
        { lineNumber: 20, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 21, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 22, parts: [{ type: 'text', value: '    static void generateCodes(HuffmanNode node, String code) {' }] },
        { lineNumber: 23, parts: [{ type: 'text', value: '        if (node == null) return;' }] },
        { lineNumber: 24, parts: [{ type: 'text', value: '        if (node.left == null && node.right == null) {' }] },
        { lineNumber: 25, parts: [{ type: 'text', value: '            System.out.println(node.ch + " : " + code); return;' }] },
        { lineNumber: 26, parts: [{ type: 'text', value: '        }' }] },
        {
          lineNumber: 27,
          parts: [
            { type: 'text', value: '        generateCodes(' },
            { type: 'blank', blankId: 'b7' },
            { type: 'text', value: ', code + "0");' },
          ],
        },
        {
          lineNumber: 28,
          parts: [
            { type: 'text', value: '        generateCodes(' },
            { type: 'blank', blankId: 'b8' },
            { type: 'text', value: ', code + "1");' },
          ],
        },
        { lineNumber: 29, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 30, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        'BST Index of 25 : 9 (path 1 -> 2 -> 4 -> 9)',
        'Huffman Codes   : A:0, B:10, C:110, D:111',
        'Encoded Bits    : 0001011001011010111 (19 bits vs 80 bits ASCII)',
        '',
        'Process finished with exit code 0',
      ],
    },
    challenge: {
      title: 'Tantangan Praktikum 6: Z-App Search History BST & Chat Compressor',
      projectName: 'Z-App Social Platform',
      scenario:
        'Finalisasi Z-App dengan dua fitur: (1) menyimpan dan mencari riwayat kata kunci pencarian pada Array-Based BST (indeks 1, 2i, 2i+1) serta (2) menghitung peta frekuensi karakter pesan chat untuk tahap awal kompresi Huffman.',
      requirements: [
        'Implementasikan insertKeyword(String word) pada Array-Based BST menggunakan compareTo() dan rumus 2 * i / 2 * i + 1.',
        'Implementasikan buildFrequencyMap(String message) menggunakan HashMap<Character, Integer> untuk menghitung frekuensi tiap karakter.',
        'Kembalikan jumlah bit kompresi atau peta frekuensi yang valid tanpa mengabaikan karakter mana pun.',
      ],
      starterCode: `import java.util.HashMap;
import java.util.Map;

public class ZAppFinalFeature {
    private String[] bst = new String[64];

    // TODO 1: Insert kata kunci ke Array-Based BST (indeks 1, 2*i, 2*i+1)
    public void insertKeyword(String word) {
        int i = 1;
        while (i < bst.length) {
            // Gunakan compareTo() untuk menentukan kiri (2*i) atau kanan (2*i+1)
        }
    }

    // TODO 2: Hitung frekuensi setiap karakter pada pesan chat Z-App
    public Map<Character, Integer> buildFrequencyMap(String message) {
        Map<Character, Integer> freq = new HashMap<>();
        // Iterasi karakter dan simpan frekuensinya
        return freq;
    }
}`,
      solutionCode: `import java.util.HashMap;
import java.util.Map;

public class ZAppFinalFeature {
    private String[] bst = new String[64];

    public void insertKeyword(String word) {
        int i = 1;
        while (i < bst.length) {
            if (bst[i] == null) {
                bst[i] = word;
                return;
            }
            int cmp = word.compareTo(bst[i]);
            if (cmp < 0) i = 2 * i;
            else if (cmp > 0) i = 2 * i + 1;
            else return;
        }
    }

    public Map<Character, Integer> buildFrequencyMap(String message) {
        Map<Character, Integer> freq = new HashMap<>();
        for (char c : message.toCharArray()) {
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }
        return freq;
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Penempatan kata kunci di slot kosong bst[i] == null',
          anyPatterns: ['bst\\[\\s*i\\s*\\]\\s*==\\s*null'],
        },
        {
          id: 'r2',
          label: 'Navigasi indeks Array-Based BST (2 * i dan 2 * i + 1)',
          anyPatterns: ['2\\s*\\*\\s*i[\\s\\S]*2\\s*\\*\\s*i\\s*\\+\\s*1'],
        },
        {
          id: 'r3',
          label: 'Perbandingan kata dengan compareTo()',
          anyPatterns: ['\\.compareTo(IgnoreCase)?\\s*\\('],
        },
        {
          id: 'r4',
          label: 'Menghitung frekuensi karakter ke dalam HashMap (put / getOrDefault)',
          anyPatterns: ['freq\\.put\\s*\\('],
        },
      ],
      expectedOutput: [
        '=== Z-APP SEARCH HISTORY & CHAT COMPRESSOR ===',
        'BST Root [1]: "music" | Left [2]: "gaming" | Right [3]: "travel"',
        'Chat "AAABCABCBD" -> {A=4, B=3, C=2, D=1} | Huffman: 19 bits (Hemat 76.3%)',
      ],
    },
    quiz: [
      {
        id: 'algo-m6-q1',
        question: 'Pada Array-Based BST 1-indexed (root di indeks 1), di indeks berapakah anak kiri dan anak kanan dari simpul yang berada di indeks 4?',
        options: [
          'Indeks 5 dan 6',
          'Indeks 8 (2×4) dan Indeks 9 (2×4 + 1)',
          'Indeks 7 dan 8',
          'Indeks 2 dan 3',
        ],
        correctIndex: 1,
        explanation:
          'Untuk simpul pada indeks i = 4, anak kirinya berada pada 2i = 8 dan anak kanannya berada pada 2i + 1 = 9.',
      },
      {
        id: 'algo-m6-q2',
        question: 'Ketika menghapus simpul pada BST yang memiliki DUA anak, simpul tersebut dapat digantikan oleh:',
        options: [
          'Nilai sembarang dari leaf paling kiri pohon',
          'In-Order Successor (nilai terkecil di subtree kanan) atau In-Order Predecessor (nilai terbesar di subtree kiri)',
          'Selalu diganti dengan nilai 0',
          'Root utama pohon',
        ],
        correctIndex: 1,
        explanation:
          'Baik In-Order Successor maupun In-Order Predecessor menjaga aturan properti BST (kiri < induk < kanan) tetap sah setelah penghapusan.',
      },
      {
        id: 'algo-m6-q3',
        question: 'Struktur data apakah yang digunakan Huffman Coding agar selalu menggabungkan dua simpul berfrekuensi paling kecil terlebih dahulu?',
        options: ['Stack (LIFO)', 'PriorityQueue (Min-Heap)', 'LinkedList biasa', 'Adjacency Matrix'],
        correctIndex: 1,
        explanation:
          'PriorityQueue (Min-Heap) memungkinkan operasi poll() mengambil elemen berfrekuensi terendah dalam O(log k) di setiap langkah penggabungan.',
      },
      {
        id: 'algo-m6-q4',
        question: 'Pada teks "AAABCABCBD" (A:4, B:3, C:2, D:1) dengan kode Huffman A=0, B=10, C=110, D=111, berapakah total bit hasil kompresinya dibanding 8-bit ASCII?',
        options: [
          '19 bit dibanding 80 bit ASCII',
          '40 bit dibanding 80 bit ASCII',
          '10 bit dibanding 40 bit ASCII',
          '80 bit dibanding 80 bit ASCII',
        ],
        correctIndex: 0,
        explanation:
          'Total bit = (4×1) + (3×2) + (2×3) + (1×3) = 4 + 6 + 6 + 3 = 19 bit, jauh lebih hemat dibanding 10 × 8 = 80 bit pada ASCII standar.',
      },
      {
        id: 'algo-m6-q5',
        question: 'Mengapa kode hasil Huffman Coding disebut "Prefix-Free Code" dan tidak memerlukan karakter pemisah antar huruf saat didekode?',
        options: [
          'Karena semua karakter punya panjang bit yang sama (8 bit)',
          'Karena semua karakter terletak di simpul daun (leaf), sehingga tidak ada kode satu karakter yang menjadi awalan kode karakter lain',
          'Karena karakter hanya berupa huruf A sampai D',
          'Karena data disimpan terbalik dari belakang',
        ],
        correctIndex: 1,
        explanation:
          'Karena setiap karakter hanya berada pada daun pohon Huffman, jalur bit dari root ke suatu daun tidak mungkin melewati daun lain, sehingga setiap kode unik dan bebas awalan (prefix-free).',
      },
    ],
  },
];
