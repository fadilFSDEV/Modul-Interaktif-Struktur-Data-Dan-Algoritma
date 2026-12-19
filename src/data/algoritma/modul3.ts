import type { CodelabExercise, ModuleDefinition } from '../../types';

const mergeSortDescendingCodelab: CodelabExercise = {
  title: 'Task 1 — Merge Sort (Descending Order)',
  fileName: 'MergeSortDescending.java',
  context:
    'Lengkapi implementasi penuh Merge Sort (fungsi merge dan mergeSort) untuk mengurutkan array {38, 27, 43, 3} secara menurun (Descending: 43 38 27 3) sesuai Task 1 Codelab Modul 3 hal. 22–23.',
  instructions:
    'Isi 5 bagian rumpang pada operator perbandingan Descending di merge(), kondisi Base Case, perhitungan mid, serta pemanggilan rekursif kiri & kanan.',
  blanks: {
    t1_b1: {
      id: 't1_b1',
      acceptedAnswers: ['>=', '>'],
      placeholder: 'op',
      hint: 'Gunakan operator >= agar elemen yang lebih besar ditempatkan lebih dulu (sekaligus menjaga stabilitas).',
      widthCh: 5,
    },
    t1_b2: {
      id: 't1_b2',
      acceptedAnswers: ['left < right', 'left<right'],
      placeholder: 'base case',
      hint: 'Proses rekursif hanya berjalan selama sub-array memiliki lebih dari 1 elemen (left < right).',
      widthCh: 13,
    },
    t1_b3: {
      id: 't1_b3',
      acceptedAnswers: ['left + (right - left) / 2', '(left + right) / 2'],
      placeholder: 'rumus mid',
      hint: 'Hitung indeks tengah: left + (right - left) / 2.',
      widthCh: 24,
    },
    t1_b4: {
      id: 't1_b4',
      acceptedAnswers: ['mergeSort(arr, left, mid)'],
      placeholder: 'rekursi kiri',
      hint: 'Panggil mergeSort(arr, left, mid) untuk membagi sub-array sebelah kiri.',
      widthCh: 25,
    },
    t1_b5: {
      id: 't1_b5',
      acceptedAnswers: ['mergeSort(arr, mid + 1, right)'],
      placeholder: 'rekursi kanan',
      hint: 'Panggil mergeSort(arr, mid + 1, right) untuk membagi sub-array sebelah kanan.',
      widthCh: 30,
    },
  },
  lines: [
    { lineNumber: 1, parts: [{ type: 'text', value: 'public class MergeSortDescending {' }] },
    { lineNumber: 2, parts: [{ type: 'text', value: '    public static void merge(int[] arr, int left, int mid, int right) {' }] },
    { lineNumber: 3, parts: [{ type: 'text', value: '        int n1 = mid - left + 1, n2 = right - mid;' }] },
    { lineNumber: 4, parts: [{ type: 'text', value: '        int[] leftArray = new int[n1], rightArray = new int[n2];' }] },
    { lineNumber: 5, parts: [{ type: 'text', value: '        for (int i = 0; i < n1; i++) leftArray[i] = arr[left + i];' }] },
    { lineNumber: 6, parts: [{ type: 'text', value: '        for (int j = 0; j < n2; j++) rightArray[j] = arr[mid + 1 + j];' }] },
    { lineNumber: 7, parts: [{ type: 'text', value: '        int i = 0, j = 0, k = left;' }] },
    { lineNumber: 8, parts: [{ type: 'text', value: '        while (i < n1 && j < n2) {' }] },
    {
      lineNumber: 9,
      parts: [
        { type: 'text', value: '            if (leftArray[i] ' },
        { type: 'blank', blankId: 't1_b1' },
        { type: 'text', value: ' rightArray[j]) arr[k++] = leftArray[i++];' },
      ],
    },
    { lineNumber: 10, parts: [{ type: 'text', value: '            else arr[k++] = rightArray[j++];' }] },
    { lineNumber: 11, parts: [{ type: 'text', value: '        }' }] },
    { lineNumber: 12, parts: [{ type: 'text', value: '        while (i < n1) arr[k++] = leftArray[i++];' }] },
    { lineNumber: 13, parts: [{ type: 'text', value: '        while (j < n2) arr[k++] = rightArray[j++];' }] },
    { lineNumber: 14, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 15, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 16, parts: [{ type: 'text', value: '    public static void mergeSort(int[] arr, int left, int right) {' }] },
    {
      lineNumber: 17,
      parts: [
        { type: 'text', value: '        if (' },
        { type: 'blank', blankId: 't1_b2' },
        { type: 'text', value: ') {' },
      ],
    },
    {
      lineNumber: 18,
      parts: [
        { type: 'text', value: '            int mid = ' },
        { type: 'blank', blankId: 't1_b3' },
        { type: 'text', value: ';' },
      ],
    },
    {
      lineNumber: 19,
      parts: [
        { type: 'text', value: '            ' },
        { type: 'blank', blankId: 't1_b4' },
        { type: 'text', value: ';' },
      ],
    },
    {
      lineNumber: 20,
      parts: [
        { type: 'text', value: '            ' },
        { type: 'blank', blankId: 't1_b5' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 21, parts: [{ type: 'text', value: '            merge(arr, left, mid, right);' }] },
    { lineNumber: 22, parts: [{ type: 'text', value: '        }' }] },
    { lineNumber: 23, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 24, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 25, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
    { lineNumber: 26, parts: [{ type: 'text', value: '        int[] data = {38, 27, 43, 3};' }] },
    { lineNumber: 27, parts: [{ type: 'text', value: '        mergeSort(data, 0, data.length - 1);' }] },
    { lineNumber: 28, parts: [{ type: 'text', value: '        System.out.print("Sorted Array (Descending): ");' }] },
    { lineNumber: 29, parts: [{ type: 'text', value: '        for (int value : data) System.out.print(value + " ");' }] },
    { lineNumber: 30, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 31, parts: [{ type: 'text', value: '}' }] },
  ],
  expectedOutput: [
    'Sorted Array (Descending): 43 38 27 3 ',
    '',
    'Process finished with exit code 0',
  ],
};

const quickSortDescendingCodelab: CodelabExercise = {
  title: 'Task 2 — Quick Sort (Descending Order)',
  fileName: 'QuickSortDescending.java',
  context:
    'Lengkapi implementasi Quick Sort berbasis partisi pivot terakhir untuk mengurutkan array {10, 7, 8, 9, 1, 5} secara menurun (Descending: 10 9 8 7 5 1) sesuai Task 2 Codelab Modul 3 hal. 24–25.',
  instructions:
    'Isi 5 bagian rumpang pada pemilihan pivot, operator partisi Descending, kondisi Base Case, pemanggilan partition, dan pemanggilan awal quickSort di main().',
  blanks: {
    t2_b1: {
      id: 't2_b1',
      acceptedAnswers: ['arr[high]'],
      placeholder: 'pivot',
      hint: 'Pilih elemen paling kanan pada rentang aktif (arr[high]) sebagai pivot.',
      widthCh: 10,
    },
    t2_b2: {
      id: 't2_b2',
      acceptedAnswers: ['>', '>='],
      placeholder: 'op',
      hint: 'Untuk urutan Descending, pindahkan elemen yang lebih besar (>) dari pivot ke sisi kiri.',
      widthCh: 4,
    },
    t2_b3: {
      id: 't2_b3',
      acceptedAnswers: ['low < high', 'low<high'],
      placeholder: 'base case',
      hint: 'Lanjutkan rekursi Quick Sort hanya selama low < high.',
      widthCh: 12,
    },
    t2_b4: {
      id: 't2_b4',
      acceptedAnswers: ['partition(arr, low, high)'],
      placeholder: 'partition(...)',
      hint: 'Panggil fungsi partition(arr, low, high) untuk mendapatkan indeks final pivot.',
      widthCh: 25,
    },
    t2_b5: {
      id: 't2_b5',
      acceptedAnswers: ['quickSort(data, 0, data.length - 1)'],
      placeholder: 'quickSort(...)',
      hint: 'Mulai pengurutan pada array data dari indeks 0 hingga data.length - 1.',
      widthCh: 34,
    },
  },
  lines: [
    { lineNumber: 1, parts: [{ type: 'text', value: 'public class QuickSortDescending {' }] },
    { lineNumber: 2, parts: [{ type: 'text', value: '    public static int partition(int[] arr, int low, int high) {' }] },
    {
      lineNumber: 3,
      parts: [
        { type: 'text', value: '        int pivot = ' },
        { type: 'blank', blankId: 't2_b1' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 4, parts: [{ type: 'text', value: '        int i = low - 1;' }] },
    { lineNumber: 5, parts: [{ type: 'text', value: '        for (int j = low; j < high; j++) {' }] },
    {
      lineNumber: 6,
      parts: [
        { type: 'text', value: '            if (arr[j] ' },
        { type: 'blank', blankId: 't2_b2' },
        { type: 'text', value: ' pivot) {' },
      ],
    },
    { lineNumber: 7, parts: [{ type: 'text', value: '                i++; int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;' }] },
    { lineNumber: 8, parts: [{ type: 'text', value: '            }' }] },
    { lineNumber: 9, parts: [{ type: 'text', value: '        }' }] },
    { lineNumber: 10, parts: [{ type: 'text', value: '        int temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp;' }] },
    { lineNumber: 11, parts: [{ type: 'text', value: '        return i + 1;' }] },
    { lineNumber: 12, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 13, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 14, parts: [{ type: 'text', value: '    public static void quickSort(int[] arr, int low, int high) {' }] },
    {
      lineNumber: 15,
      parts: [
        { type: 'text', value: '        if (' },
        { type: 'blank', blankId: 't2_b3' },
        { type: 'text', value: ') {' },
      ],
    },
    {
      lineNumber: 16,
      parts: [
        { type: 'text', value: '            int pivotIndex = ' },
        { type: 'blank', blankId: 't2_b4' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 17, parts: [{ type: 'text', value: '            quickSort(arr, low, pivotIndex - 1);' }] },
    { lineNumber: 18, parts: [{ type: 'text', value: '            quickSort(arr, pivotIndex + 1, high);' }] },
    { lineNumber: 19, parts: [{ type: 'text', value: '        }' }] },
    { lineNumber: 20, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 21, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 22, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
    { lineNumber: 23, parts: [{ type: 'text', value: '        int[] data = {10, 7, 8, 9, 1, 5};' }] },
    {
      lineNumber: 24,
      parts: [
        { type: 'text', value: '        ' },
        { type: 'blank', blankId: 't2_b5' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 25, parts: [{ type: 'text', value: '        System.out.print("Sorted Array (Descending): ");' }] },
    { lineNumber: 26, parts: [{ type: 'text', value: '        for (int value : data) System.out.print(value + " ");' }] },
    { lineNumber: 27, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 28, parts: [{ type: 'text', value: '}' }] },
  ],
  expectedOutput: [
    'Sorted Array (Descending): 10 9 8 7 5 1 ',
    '',
    'Process finished with exit code 0',
  ],
};

export const algoritmaModul3: ModuleDefinition = {
  labId: 'algoritma',
  id: 3,
  code: 'Modul 03',
  title: 'Merge Sort & Quick Sort',
  shortTitle: 'Merge & Quick',
  subtitle: 'Konsep Recursive Sorting, Divide and Conquer, Fungsi Merge, dan Partisi Pivot',
  keywords: ['Recursion', 'Base Case', 'Divide & Conquer', 'Merge Sort', 'Quick Sort & Pivot'],
  learningGoal:
    'Memahami konsep dasar Rekursi (Base Case & Recursive Case) serta paradigma Divide and Conquer, mengimplementasikan Merge Sort dan Quick Sort secara utuh di Java, dan membandingkan performa waktu serta penggunaan memori keduanya.',
  concepts: [
    {
      title: 'Rekursi: Base Case & Divide-Conquer-Combine',
      summary:
        'Fungsi rekursif memecah masalah menjadi submasalah serupa yang lebih kecil (Recursive Case) hingga berhenti pada kondisi batas (Base Case), mengikuti tahapan Divide, Conquer, dan Combine.',
      analogy:
        'Menghitung ribuan surat suara dengan membagi tumpukan ke dua meja asisten secara berulang hingga tersisa 1 lembar, lalu menjumlahkan hasilnya kembali.',
    },
    {
      title: 'Merge Sort (Konsisten & Stabil O(n log n))',
      summary:
        'Membelah array tepat di tengah hingga tersisa 1 elemen, lalu menggabungkan kembali sub-array memakai fungsi merge() secara terurut dengan jaminan waktu O(n log n) di semua kondisi.',
      analogy:
        'Menggabungkan dua barisan mahasiswa yang masing-masing sudah urut tinggi badan dengan selalu memilih yang paling pendek di ujung depan kedua barisan.',
    },
    {
      title: 'Quick Sort (Partisi Pivot In-Place)',
      summary:
        'Memilih sebuah elemen acuan (Pivot), memindahkan nilai lebih kecil ke kiri dan lebih besar ke kanan secara langsung pada array asli (In-Place, ruang O(log n)), lalu merekursi kedua sisi.',
      analogy:
        'Menunjuk satu orang sebagai patokan tinggi badan: siapa yang lebih pendek pindah ke kiri, lebih tinggi ke kanan—posisi si patokan langsung final!',
    },
  ],
  lessonIntro: [
    {
      id: 'algo-m3-recursion',
      title: 'Konsep Recursive Sorting & Paradigma Divide and Conquer',
      paragraphs: [
        'Recursive Sorting adalah teknik pengurutan yang memanfaatkan rekursi—yakni kondisi ketika sebuah fungsi memanggil dirinya sendiri secara berulang dengan ukuran masukan yang semakin kecil. Setiap fungsi rekursif wajib terdiri atas dua komponen mutlak: Base Case (kondisi berhenti agar tidak berjalan tanpa batas dan memicu StackOverflowError) serta Recursive Case (pemanggilan diri sendiri menuju Base Case).',
        'Baik Merge Sort maupun Quick Sort dibangun di atas paradigma Divide and Conquer yang memiliki tiga tahapan sistematis:',
      ],
      bullets: [
        '1. Divide (Bagi): Memecah masalah besar menjadi beberapa submasalah yang lebih kecil (misal membelah array menjadi sub-array kiri dan kanan).',
        '2. Conquer (Taklukkan): Menyelesaikan setiap submasalah secara rekursif; ketika sub-array hanya berisi satu elemen, ia otomatis sudah dianggap terurut (Base Case).',
        '3. Combine (Gabungkan): Menyatukan kembali solusi dari setiap submasalah menjadi satu array akhir yang terurut penuh.',
      ],
      codeExample: {
        title: 'Struktur Dasar Rekursi: Base Case vs Recursive Case (Gambar 1 & 2 Modul 3)',
        code: `public class RecursiveBasics {
    // Contoh 1: Hitung mundur rekursif
    static void countdown(int n) {
        if (n == 0) { // Base Case: menghentikan rekursi saat mencapai 0
            return;
        }
        System.out.println(n);
        countdown(n - 1); // Recursive Case: masukan diperkecil (n - 1)
    }

    // Contoh 2: Mencetak angka dengan pemisahan jelas Base & Recursive Case
    static void printNumber(int n) {
        if (n == 0) return;          // Base Case
        System.out.println(n);
        printNumber(n - 1);          // Recursive Case
    }
}`,
      },
    },
    {
      id: 'algo-m3-merge',
      title: 'Merge Sort: Pelacakan 4 Langkah Merge & Implementasi Lengkap',
      paragraphs: [
        'Pada contoh array [38, 27, 43, 3], tahap Divide membelahnya menjadi [38, 27] dan [43, 3], lalu membelah lagi hingga tersisa elemen tunggal [38], [27], [43], dan [3] (tahap Conquer tercapai). Tahap Merge kemudian menggabungkan [38] & [27] menjadi [27, 38], serta [43] & [3] menjadi [3, 43].',
        'Perhatikan 4 langkah perbandingan saat menggabungkan Left Array = [27, 38] dan Right Array = [3, 43]: (Langkah 1) Bandingkan 27 vs 3 → pilih 3, hasil [3]. (Langkah 2) Bandingkan 27 vs 43 → pilih 27, hasil [3, 27]. (Langkah 3) Bandingkan 38 vs 43 → pilih 38, hasil [3, 27, 38]. (Langkah 4) Array kiri habis, salin sisa array kanan [43] → hasil akhir [3, 27, 38, 43]!',
      ],
      codeExample: {
        title: 'Implementasi Lengkap MergeSort.java (Fungsi merge + mergeSort + main)',
        code: `public class MergeSort {
    // Menggabungkan dua sub-array terurut: arr[left..mid] dan arr[mid+1..right]
    public static void merge(int[] arr, int left, int mid, int right) {
        int n1 = mid - left + 1;
        int n2 = right - mid;

        int[] leftArray = new int[n1];
        int[] rightArray = new int[n2];

        for (int i = 0; i < n1; i++) leftArray[i] = arr[left + i];
        for (int j = 0; j < n2; j++) rightArray[j] = arr[mid + 1 + j];

        int i = 0, j = 0, k = left;
        while (i < n1 && j < n2) {
            if (leftArray[i] <= rightArray[j]) {
                arr[k++] = leftArray[i++];
            } else {
                arr[k++] = rightArray[j++];
            }
        }
        while (i < n1) arr[k++] = leftArray[i++];
        while (j < n2) arr[k++] = rightArray[j++];
    }

    public static void mergeSort(int[] arr, int left, int right) {
        if (left < right) { // Base case: berhenti saat sub-array tinggal 1 elemen
            int mid = left + (right - left) / 2;
            mergeSort(arr, left, mid);
            mergeSort(arr, mid + 1, right);
            merge(arr, left, mid, right);
        }
    }

    public static void main(String[] args) {
        int[] data = {38, 27, 43, 3};
        mergeSort(data, 0, data.length - 1);
        System.out.print("Sorted Array: ");
        for (int value : data) System.out.print(value + " ");
    }
}`,
        caption: 'Output: Sorted Array: 3 27 38 43',
      },
    },
    {
      id: 'algo-m3-quick',
      title: 'Quick Sort: Strategi Pemilihan Pivot, Pelacakan Partisi & Implementasi Lengkap',
      paragraphs: [
        'Quick Sort bekerja dengan memilih satu elemen acuan bernama Pivot (strategi pemilihan pivot dapat berupa elemen pertama, elemen terakhir, elemen tengah, atau elemen acak). Fungsi partition() lalu mengatur ulang array sehingga seluruh nilai yang lebih kecil dari pivot berkumpul di sebelah kirinya dan nilai yang lebih besar berada di sebelah kanannya.',
        'Pelacakan pada [10, 7, 8, 9, 1, 5] dengan pivot elemen terakhir (5): hanya angka 1 yang < 5 sehingga 1 ditukar dengan 10 → [1, 7, 8, 9, 10, 5], lalu pivot 5 ditempatkan di indeks i+1 (ditukar dengan 7) → [1, 5, 8, 9, 10, 7]. Posisi angka 5 kini sudah final! Partisi kiri [1] selesai (1 elemen), sedangkan partisi kanan [8, 9, 10, 7] memilih pivot baru 7 → ditukar menjadi [7, 9, 10, 8], lalu berlanjut pada [9, 10, 8] (pivot 8) dan [10, 9] (pivot 9) hingga menghasilkan [1, 5, 7, 8, 9, 10].',
      ],
      codeExample: {
        title: 'Implementasi Lengkap QuickSort.java (Fungsi partition + quickSort + main)',
        code: `public class QuickSort {
    public static int partition(int[] arr, int low, int high) {
        int pivot = arr[high]; // Memilih elemen terakhir sebagai pivot
        int i = low - 1;       // Indeks batas elemen yang lebih kecil dari pivot

        for (int j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        // Menempatkan pivot tepat pada posisi finalnya (i + 1)
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        return i + 1;
    }

    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pivotIndex = partition(arr, low, high);
            quickSort(arr, low, pivotIndex - 1);
            quickSort(arr, pivotIndex + 1, high);
        }
    }

    public static void main(String[] args) {
        int[] data = {10, 7, 8, 9, 1, 5};
        quickSort(data, 0, data.length - 1);
        System.out.print("Sorted Array: ");
        for (int value : data) System.out.print(value + " ");
    }
}`,
        caption: 'Output: Sorted Array: 1 5 7 8 9 10',
      },
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Visualisasi Merge Sort & Quick Sort',
    description:
      'Telusuri pohon pembelahan & penggabungan sub-array pada Merge Sort serta pergerakan indeks i, j, dan penempatan Pivot pada Quick Sort.',
    tasks: [
      'Jalankan Merge Sort pada preset {38, 27, 43, 3, 19, 10} untuk mengamati tahapan Divide diikuti Merge.',
      'Jalankan Quick Sort pada preset {10, 7, 8, 9, 1, 5} dan perhatikan bagaimana setiap Pivot langsung mengunci posisi akhirnya.',
      'Uji mode Descending pada keduanya untuk membandingkan perubahan syarat perbandingan.',
    ],
  },
  lessonDeepDive: [
    {
      id: 'algo-m3-complexity',
      title: 'Analisis Kompleksitas & Tabel 7 Aspek Perbandingan Merge vs Quick Sort',
      paragraphs: [
        'Merge Sort membagi array menjadi dua bagian sama besar di setiap tingkat rekursi (log₂ n tingkat × n operasi penggabungan per tingkat), sehingga kompleksitas waktunya selalu konsisten O(n log n) pada Best, Average, maupun Worst Case, dengan biaya ruang tambahan O(n) untuk array sementara.',
        'Sebaliknya, Quick Sort merupakan algoritma In-Place dengan kebutuhan ruang Call Stack hanya O(log n) dan sangat kencang di praktik. Namun jika pivot selalu jatuh pada nilai terkecil atau terbesar (misalnya memakai pivot ujung pada array yang sudah terurut), partisinya timpang ekstrem dan turun ke Worst Case O(n²).',
      ],
      table: {
        caption: 'Tabel Perbandingan 7 Aspek: Merge Sort vs Quick Sort (Tabel 3 Modul 3)',
        headers: ['Aspek', 'Merge Sort', 'Quick Sort'],
        rows: [
          ['Pendekatan', 'Divide and Conquer', 'Divide and Conquer'],
          ['Kompleksitas Waktu (Best & Rata-rata)', 'O(n log n)', 'O(n log n)'],
          ['Worst Case', 'O(n log n) (konsisten)', 'O(n²) (jika pemilihan pivot buruk berulang)'],
          ['Kompleksitas Ruang (Space)', 'O(n) (array sementara)', 'O(log n) (stack rekursi)'],
          ['Stabilitas', 'Stabil (Stable)', 'Tidak Stabil (Unstable)'],
          ['Penggunaan Memori', 'Lebih tinggi', 'Lebih rendah'],
          ['In-Place', 'Tidak', 'Ya'],
        ],
      },
      prosCons: {
        title: 'Ringkasan Kelebihan & Kekurangan Merge Sort dan Quick Sort',
        pros: [
          'Merge Sort: Performa dijamin konsisten O(n log n), bersifat Stabil untuk data multi-atribut, serta sangat cocok untuk LinkedList dan External Sorting.',
          'Quick Sort: Sangat cepat dalam praktik nyata berkat lokalitas cache CPU, bersifat In-Place dengan konsumsi memori rendah O(log n).',
        ],
        cons: [
          'Merge Sort: Bukan algoritma In-Place karena butuh alokasi array sementara O(n) serta memiliki overhead pemanggilan rekursif.',
          'Quick Sort: Sensitif terhadap pemilihan pivot (Worst Case O(n²)), bersifat Tidak Stabil, serta memiliki overhead rekursif.',
        ],
      },
    },
  ],
  codelab: mergeSortDescendingCodelab,
  codelabs: [mergeSortDescendingCodelab, quickSortDescendingCodelab],
  challenge: {
    title: 'Demo Modul 3: Z-App Recommendation & Digital Trend Engine (MergeSort + QuickSort)',
    projectName: 'Proyek Z-App Platform (Modul 3)',
    scenario:
      'Jumlah kreator di fitur "Top 100 Influencers" Z-App melonjak pesat sehingga mesin peringkat harus ditingkatkan dengan kedua algoritma rekursif Divide & Conquer: Merge Sort dan Quick Sort! Sesuai tugas Demo Modul 3 hal. 26–27, implementasikan keduanya secara manual tanpa Arrays.sort(), dukung urutan Ascending maupun Descending, serta tampilkan visualisasi proses divide/merge dan informasi pivot/partitioning!',
    requirements: [
      'Implementasikan Merge Sort lengkap (mergeSort & merge) yang mendukung urutan Ascending maupun Descending serta mencetak visualisasi proses merge sub-array.',
      'Implementasikan Quick Sort lengkap (quickSort & partition) yang mendukung urutan Ascending maupun Descending serta mencetak nilai pivot dan hasil setiap tahap partitioning.',
      'Dilarang menggunakan metode pengurutan bawaan seperti Arrays.sort().',
      'Di method main, tampilkan array awal, jejak proses rekursif kedua algoritma, dan hasil akhir pengurutan.',
    ],
    starterCode: `import java.util.Arrays;

public class ZAppTrendEngineM3 {
    // 1. Implementasikan Merge Sort (mendukung Ascending & Descending + cetak tahap merge)
    public static void mergeSort(int[] arr, int left, int right, boolean ascending) {
        // TODO: Base case if (left < right), bagi dua, rekursi kiri-kanan, panggil merge()
    }

    private static void merge(int[] arr, int left, int mid, int right, boolean ascending) {
        // TODO: Gabungkan sub-array kiri & kanan sesuai mode ascending/descending lalu cetak jejaknya
    }

    // 2. Implementasikan Quick Sort (mendukung Ascending & Descending + cetak info pivot & partisi)
    public static void quickSort(int[] arr, int low, int high, boolean ascending) {
        // TODO: Base case if (low < high), panggil partition(), lalu rekursi kiri & kanan
    }

    private static int partition(int[] arr, int low, int high, boolean ascending) {
        // TODO: Pilih pivot = arr[high], partisi sesuai ascending/descending, cetak info pivot
        return low;
    }

    public static void main(String[] args) {
        int[] creators = {41200, 99500, 64000, 88200};
        System.out.println("Initial Dataset: " + Arrays.toString(creators));
        int[] mData = creators.clone();
        mergeSort(mData, 0, mData.length - 1, false);
        System.out.println("MergeSort Desc : " + Arrays.toString(mData));

        int[] qData = creators.clone();
        quickSort(qData, 0, qData.length - 1, true);
        System.out.println("QuickSort Asc  : " + Arrays.toString(qData));
    }
}`,
    solutionCode: `import java.util.Arrays;

public class ZAppTrendEngineM3 {
    public static void mergeSort(int[] arr, int left, int right, boolean ascending) {
        if (left < right) {
            int mid = left + (right - left) / 2;
            mergeSort(arr, left, mid, ascending);
            mergeSort(arr, mid + 1, right, ascending);
            merge(arr, left, mid, right, ascending);
        }
    }

    private static void merge(int[] arr, int left, int mid, int right, boolean ascending) {
        int n1 = mid - left + 1, n2 = right - mid;
        int[] L = new int[n1], R = new int[n2];
        for (int i = 0; i < n1; i++) L[i] = arr[left + i];
        for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

        int i = 0, j = 0, k = left;
        while (i < n1 && j < n2) {
            boolean pickLeft = ascending ? L[i] <= R[j] : L[i] >= R[j];
            arr[k++] = pickLeft ? L[i++] : R[j++];
        }
        while (i < n1) arr[k++] = L[i++];
        while (j < n2) arr[k++] = R[j++];
        System.out.println("Merge [" + left + ".." + right + "] -> " + Arrays.toString(arr));
    }

    public static void quickSort(int[] arr, int low, int high, boolean ascending) {
        if (low < high) {
            int pivotIndex = partition(arr, low, high, ascending);
            quickSort(arr, low, pivotIndex - 1, ascending);
            quickSort(arr, pivotIndex + 1, high, ascending);
        }
    }

    private static int partition(int[] arr, int low, int high, boolean ascending) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            boolean moveLeft = ascending ? arr[j] < pivot : arr[j] > pivot;
            if (moveLeft) {
                i++;
                int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
            }
        }
        int temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp;
        System.out.println("Pivot " + pivot + " placed at idx " + (i + 1) + " -> " + Arrays.toString(arr));
        return i + 1;
    }

    public static void main(String[] args) {
        int[] creators = {41200, 99500, 64000, 88200};
        System.out.println("Initial Dataset: " + Arrays.toString(creators));
        int[] mData = creators.clone();
        mergeSort(mData, 0, mData.length - 1, false);
        System.out.println("MergeSort Desc : " + Arrays.toString(mData));

        int[] qData = creators.clone();
        quickSort(qData, 0, qData.length - 1, true);
        System.out.println("QuickSort Asc  : " + Arrays.toString(qData));
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Mengimplementasikan rekursi Merge Sort lengkap dengan fungsi merge()',
        anyPatterns: ['mergeSort\\s*\\([^)]*\\)[\\s\\S]*mergeSort\\s*\\([^)]*\\)[\\s\\S]*merge\\s*\\('],
      },
      {
        id: 'r2',
        label: 'Mengimplementasikan rekursi Quick Sort lengkap dengan fungsi partition() & return i + 1',
        anyPatterns: ['partition\\s*\\([\\s\\S]*quickSort\\s*\\([\\s\\S]*return\\s+i\\s*\\+\\s*1|return\\s+i\\s*\\+\\s*1[\\s\\S]*quickSort\\s*\\('],
      },
      {
        id: 'r3',
        label: 'Mendukung urutan Ascending & Descending serta mencetak visualisasi merge dan pivot',
        anyPatterns: ['ascending\\s*\\?[\\s\\S]*Pivot|Pivot[\\s\\S]*ascending\\s*\\?'],
      },
      {
        id: 'r4',
        label: 'Implementasi manual tanpa memanggil Arrays.sort()',
        anyPatterns: ['^(?![\\s\\S]*Arrays\\.sort\\s*\\()[\\s\\S]*partition'],
      },
    ],
    expectedOutput: [
      'Initial Dataset: [41200, 99500, 64000, 88200]',
      'Merge [0..1] -> [99500, 41200, 64000, 88200]',
      'Merge [2..3] -> [99500, 41200, 88200, 64000]',
      'Merge [0..3] -> [99500, 88200, 64000, 41200]',
      'MergeSort Desc : [99500, 88200, 64000, 41200]',
      'Pivot 88200 placed at idx 2 -> [41200, 64000, 88200, 99500]',
      'Pivot 64000 placed at idx 1 -> [41200, 64000, 88200, 99500]',
      'QuickSort Asc  : [41200, 64000, 88200, 99500]',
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
        'Base Case (seperti if (left < right)) menghentikan rekursi ketika sub-array tinggal 1 elemen. Tanpa kondisi berhenti, Call Stack meluap dan memicu StackOverflowError.',
    },
    {
      id: 'algo-m3-q2',
      question: 'Apa perbedaan utama antara Merge Sort dan Quick Sort dari sisi penggunaan memori dan sifat In-Place?',
      options: [
        'Merge Sort membutuhkan array sementara O(n) (bukan In-Place), sedangkan Quick Sort bekerja In-Place dengan stack O(log n)',
        'Merge Sort memiliki Worst Case O(n²), sedangkan Quick Sort selalu O(n)',
        'Merge Sort bersifat Tidak Stabil, sedangkan Quick Sort selalu Stabil',
        'Keduanya membutuhkan memori tambahan O(n²)',
      ],
      correctIndex: 0,
      explanation:
        'Merge Sort mengalokasikan sub-array sementara leftArray dan rightArray sebesar O(n), sedangkan Quick Sort mempartisi langsung pada array asli (In-Place) dengan stack rekursi rata-rata O(log n).',
    },
    {
      id: 'algo-m3-q3',
      question: 'Pada kondisi apakah Quick Sort dengan pemilihan pivot elemen terakhir (arr[high]) mengalami Worst Case O(n²)?',
      options: [
        'Ketika array berisi angka acak seragam',
        'Ketika array sudah terurut menaik atau menurun sehingga partisi selalu timpang ekstrem (0 dan n-1 elemen)',
        'Ketika ukuran array adalah bilangan genap',
        'Quick Sort tidak pernah mengalami O(n²)',
      ],
      correctIndex: 1,
      explanation:
        'Jika data sudah terurut, elemen terakhir selalu merupakan nilai terbesar atau terkecil sehingga partisi hanya memangkas 1 elemen tiap tingkat rekursi (kedalaman n, total O(n²)).',
    },
    {
      id: 'algo-m3-q4',
      question: 'Mengapa rumus titik tengah Merge Sort ditulis mid = left + (right - left) / 2 dibanding (left + right) / 2?',
      options: [
        'Agar hasil pembagian selalu bilangan ganjil',
        'Untuk mencegah integer overflow ketika indeks left dan right berukuran sangat besar',
        'Karena operator + tidak bisa dipakai dalam fungsi rekursif',
        'Agar kompleksitas turun menjadi O(n)',
      ],
      correctIndex: 1,
      explanation:
        'Apabila left dan right mendekati Integer.MAX_VALUE, penjumlahan left + right dapat melampaui batas int 32-bit, sedangkan left + (right - left) / 2 selalu aman.',
    },
    {
      id: 'algo-m3-q5',
      question: 'Dalam paradigma Divide and Conquer, urutan tiga tahapan utamanya adalah:',
      options: [
        'Combine → Divide → Conquer',
        'Divide (pecah masalah) → Conquer (selesaikan rekursif) → Combine (gabungkan solusi)',
        'Swap → Shift → Partition',
        'Hash → Probe → Merge',
      ],
      correctIndex: 1,
      explanation:
        'Divide and Conquer membagi masalah menjadi submasalah kecil (Divide), menyelesaikannya secara rekursif (Conquer), lalu menggabungkan hasilnya menjadi solusi akhir (Combine).',
    },
  ],
};
