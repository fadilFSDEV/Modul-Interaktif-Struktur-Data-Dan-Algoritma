import type { ModuleDefinition } from '../../types';

export const algoritmaModul2: ModuleDefinition = {
  labId: 'algoritma',
  id: 2,
  code: 'Modul 02',
  title: 'Insertion Sort & Shell Sort',
  shortTitle: 'Insertion & Shell',
  subtitle: 'Penyisipan Adaptif (Key & Shift) serta Pengurutan Berjarak (Gap Sequence Donald Shell)',
  keywords: ['Insertion Sort', 'Shell Sort', 'Gap Sequence', 'Adaptive Sorting', 'In-Place'],
  learningGoal:
    'Memahami mekanisme penyisipan elemen berbasis pergeseran (key & shift) pada Insertion Sort serta bagaimana Shell Sort melampaui batas kuadratik O(n²) melalui tahapan pengurangan jarak gap (n/2 → ... → 1).',
  concepts: [
    {
      title: 'Insertion Sort (Key & Pergeseran)',
      summary:
        'Menyimpan elemen arr[i] ke variabel key, menggeser seluruh elemen kiri yang lebih besar satu posisi ke kanan, lalu menyisipkan key tepat pada celah yang sesuai.',
      analogy:
        'Menyusun kartu remi di tangan kiri: kartu baru diselipkan ke posisi yang tepat dengan menggeser kartu-kartu yang lebih besar ke kanan.',
    },
    {
      title: 'Sifat Adaptif & Online Sorting',
      summary:
        'Insertion Sort bekerja sangat cepat O(n) ketika data sudah atau hampir terurut, serta mampu mengurutkan aliran data yang datang satu per satu secara langsung (online).',
      analogy:
        'Jika tumpukan berkas sudah 95% urut nomor, berkas baru cukup diselipkan dekat ujung tanpa membongkar seluruh lemari.',
    },
    {
      title: 'Shell Sort (Pelampau Batas O(n²))',
      summary:
        'Diperkenalkan Donald Shell (1959) sebagai algoritma pertama yang melampaui batas O(n²) dengan mengurutkan elemen berjarak gap besar lebih dulu sebelum penyisipan halus di gap = 1.',
      analogy:
        'Merapikan barisan panjang dengan menukar posisi yang terpaut jauh (lompatan 4 langkah, lalu 2 langkah) sebelum perapian akhir bersebelahan.',
    },
  ],
  lessonIntro: [
    {
      id: 'algo-m2-insertion',
      title: 'Insertion Sort: Mekanisme Pergeseran Key & Pelacakan 4 Pass',
      paragraphs: [
        'Insertion Sort memandang indeks ke-0 sebagai sub-daftar awal yang sudah terurut. Mulai dari indeks i = 1 hingga n - 1, algoritma mengambil nilai key = arr[i] dan membandingkannya mundur dengan elemen-elemen di sebelah kirinya (j = i - 1 turun menuju 0).',
        'Selama arr[j] > key (untuk Ascending), nilai arr[j] digeser satu slot ke kanan (arr[j + 1] = arr[j]) tanpa melakukan swap tiga baris. Begitu menemukan elemen yang lebih kecil atau mencapai ujung kiri, key diletakkan pada arr[j + 1].',
      ],
      table: {
        caption: 'Pelacakan Lengkap 4 Pass Insertion Sort pada [12, 11, 13, 5, 6] (Ascending)',
        headers: ['Pass & Indeks i', 'Nilai Key', 'Proses Pergeseran (Shift)', 'Hasil Array Setelah Pass'],
        rows: [
          ['Awal', '—', 'Sub-array terurut awal hanya [12]', '[12, 11, 13, 5, 6]'],
          ['Pass 1 (i = 1)', 'key = 11', '12 > 11 → geser 12 ke kanan, sisipkan 11 di indeks 0', '[11, 12, 13, 5, 6]'],
          ['Pass 2 (i = 2)', 'key = 13', '12 < 13 → tidak ada elemen yang digeser (adaptif!)', '[11, 12, 13, 5, 6]'],
          ['Pass 3 (i = 3)', 'key = 5', '13, 12, dan 11 semuanya > 5 → ketiganya digeser ke kanan, 5 masuk indeks 0', '[5, 11, 12, 13, 6]'],
          ['Pass 4 (i = 4)', 'key = 6', '13, 12, dan 11 digeser ke kanan; berhenti saat bertemu 5, sisipkan 6 di indeks 1', '[5, 6, 11, 12, 13]'],
        ],
      },
      codeExample: {
        title: 'Implementasi Lengkap InsertionSort.java',
        code: `import java.util.Arrays;

public class InsertionSort {
    public static void insertionSort(int[] arr) {
        int n = arr.length;
        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) { // Ubah '>' menjadi '<' untuk Descending
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }

    public static void main(String[] args) {
        int[] data = {12, 11, 13, 5, 6};
        insertionSort(data);
        System.out.println("Sorted Array: " + Arrays.toString(data));
    }
}`,
      },
      prosCons: {
        title: '5 Kelebihan & 5 Kekurangan Insertion Sort',
        pros: [
          'Sangat adaptif: mencapai waktu linear O(n) ketika input sudah atau hampir terurut.',
          'Bersifat Stable (tidak mengubah urutan relatif elemen dengan nilai yang sama).',
          'Bersifat In-Place dengan kebutuhan memori tambahan konstan O(1).',
          'Mendukung Online Sorting (dapat langsung menyisipkan data baru saat data masih terus berdatangan).',
          'Overhead kode sangat rendah sehingga dipakai sebagai sub-rutin array kecil di dalam TimSort/IntroSort.',
        ],
        cons: [
          'Kompleksitas rata-rata dan kasus terburuk tetap kuadratik O(n²).',
          'Sangat lambat ketika data tersusun terbalik penuh karena setiap elemen harus menggeser seluruh barisan kiri.',
          'Jumlah pergeseran elemen tinggi jika banyak nilai kecil berkumpul di ujung akhir array.',
          'Tidak efisien untuk mengurutkan dataset acak berukuran ribuan ke atas secara mandiri.',
          'Hanya menggeser elemen sejauh 1 indeks per langkah perbandingan.',
        ],
      },
    },
    {
      id: 'algo-m2-shell',
      title: 'Shell Sort: Lompatan Gap & Pelacakan 3 Tahap pada 9 Elemen',
      paragraphs: [
        'Kelemahan utama Insertion Sort adalah elemen hanya bergeser satu langkah demi satu langkah. Pada tahun 1959, Donald Shell memperkenalkan Shell Sort—yang tercatat dalam sejarah ilmu komputer sebagai algoritma pengurutan pertama yang berhasil menembus batas kuadratik O(n²)!',
        'Idenya cerdas: mulai dengan jarak lompatan besar gap = n / 2, lakukan gapped insertion sort antar elemen yang terpisah sejauh gap, lalu bagi dua jarak tersebut (gap /= 2) berulang kali hingga mencapai tahap akhir gap = 1. Karena lompatan awal sudah memindahkan angka kecil jauh ke depan dan angka besar jauh ke belakang, saat gap = 1 array sudah hampir terurut sempurna dan diselesaikan Insertion Sort hanya dalam beberapa pergeseran ringan.',
      ],
      table: {
        caption: 'Dry-Run 3 Tahap Gap Shell Sort pada [22, 34, 25, 12, 67, 11, 90, 88, 45] (n = 9)',
        headers: ['Tahap Gap', 'Sub-kelompok Indeks yang Dibandingkan', 'Kondisi Array Setelah Tahap Selesai'],
        rows: [
          ['Data Awal', '9 elemen belum terurut (n / 2 = 4)', '[22, 34, 25, 12, 67, 11, 90, 88, 45]'],
          ['Tahap 1: Gap = 4', 'Bandingkan indeks berjarak 4: {0,4,8}→(22,67,45), {1,5}→(34,11), {2,6}→(25,90), {3,7}→(12,88)', '[22, 11, 25, 12, 45, 34, 90, 88, 67]'],
          ['Tahap 2: Gap = 2', 'Bandingkan indeks genap {0,2,4,6,8} dan indeks ganjil {1,3,5,7} berjarak 2', '[22, 11, 25, 12, 45, 34, 67, 88, 90]'],
          ['Tahap 3: Gap = 1', 'Insertion Sort standar berjarak 1 pada array yang sudah hampir rapi (sangat sedikit shift!)', '[11, 12, 22, 25, 34, 45, 67, 88, 90]'],
        ],
      },
      codeExample: {
        title: 'Implementasi Lengkap ShellSort.java',
        code: `import java.util.Arrays;

public class ShellSort {
    public static void shellSort(int[] arr) {
        int n = arr.length;
        for (int gap = n / 2; gap > 0; gap /= 2) {
            for (int i = gap; i < n; i++) {
                int temp = arr[i];
                int j = i;
                while (j >= gap && arr[j - gap] > temp) { // Ubah '>' jadi '<' untuk Descending
                    arr[j] = arr[j - gap];
                    j -= gap;
                }
                arr[j] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[] data = {22, 34, 25, 12, 67, 11, 90, 88, 45};
        shellSort(data);
        System.out.println("Sorted Array: " + Arrays.toString(data));
    }
}`,
      },
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Insertion Sort vs Shell Sort (Gap)',
    description:
      'Saksikan perbedaan jumlah pergeseran (shift) antara Insertion Sort yang melangkah satu-per-satu dan Shell Sort yang melompat menggunakan jarak gap.',
    tasks: [
      'Jalankan Insertion Sort pada preset {12, 11, 13, 5, 6} dan perhatikan pergeseran beruntun saat key = 5 disisipkan.',
      'Jalankan Shell Sort pada preset 9 angka {22, 34, 25, 12, 67, 11, 90, 88, 45} dan amati penyusutan gap 4 → 2 → 1.',
      'Bandingkan total operasi pergeseran keduanya baik pada mode Ascending maupun Descending.',
    ],
  },
  lessonDeepDive: [
    {
      id: 'algo-m2-complexity',
      title: 'Analisis Kompleksitas Waktu & Perbandingan Insertion vs Shell Sort',
      paragraphs: [
        'Keunikan kompleksitas waktu rata-rata (Average Case) Shell Sort adalah sangat bergantung pada deret gap (gap sequence) yang dipilih: dengan deret asli Shell (n/2, n/4, ..., 1), kasus terburuknya O(n²) namun rata-ratanya jauh lebih cepat sekitar O(n^1.3) hingga O(n^1.5), sedangkan deret Knuth/Ciura mampu menekannya semakin dekat ke O(n log n).',
      ],
      table: {
        caption: 'Perbandingan Kompleksitas & Sifat Insertion Sort vs Shell Sort',
        headers: ['Aspek Evaluasi', 'Insertion Sort', 'Shell Sort'],
        rows: [
          ['Best Case Time', 'O(n)', 'O(n log n)'],
          ['Average Case Time', 'O(n²)', 'Bergantung pada deret gap (~O(n^1.3) – O(n log² n))'],
          ['Worst Case Time', 'O(n²)', 'O(n²) (pada gap pembagian 2 standar)'],
          ['Space Complexity', 'O(1) (In-Place)', 'O(1) (In-Place)'],
          ['Stabilitas (Stability)', 'Stabil (Stable)', 'Tidak Stabil (Unstable akibat lompatan lintas gap)'],
        ],
      },
      prosCons: {
        title: 'Kelebihan & Kekurangan Shell Sort',
        pros: [
          'Jauh lebih cepat dibandingkan Bubble, Selection, dan Insertion Sort pada dataset ukuran menengah (ratusan hingga ribuan data).',
          'Tetap bekerja secara In-Place O(1) tanpa biaya memori rekursi maupun array tambahan.',
        ],
        cons: [
          'Bersifat Unstable karena elemen bernilai sama bisa saling melompati saat pengurutan pada gap besar.',
          'Analisis matematis kompleksitasnya sensitif terhadap pola gap dan masih kalah konsisten dari Merge Sort pada dataset raksasa.',
        ],
      },
    },
  ],
  codelab: {
    title: 'Codelab 2: Insertion & Shell Sort (Descending Order)',
    fileName: 'InsertionShellDescending.java',
    context:
      'Lengkapi bagian kode yang rumpang pada algoritma Insertion Sort dan Shell Sort untuk mengurutkan angka secara Descending (besar ke kecil) sesuai Codelab Modul 2 hal. 14.',
    instructions:
      'Isi 7 bagian rumpang pada batas perulangan, syarat pergeseran Descending, pengurangan indeks, dan pembaruan gap, lalu klik Periksa & Jalankan.',
    blanks: {
      b1: {
        id: 'b1',
        acceptedAnswers: ['i < arr.length', 'i < n'],
        placeholder: 'kondisi i',
        hint: 'Perulangan Insertion Sort berjalan dari i = 1 selama i < arr.length.',
        widthCh: 15,
      },
      b2: {
        id: 'b2',
        acceptedAnswers: ['<'],
        placeholder: 'op',
        hint: 'Untuk Descending, geser elemen kiri yang nilainya lebih kecil (<) dari key.',
        widthCh: 4,
      },
      b3: {
        id: 'b3',
        acceptedAnswers: ['j--', 'j -= 1', 'j = j - 1'],
        placeholder: 'langkah j',
        hint: 'Mundurkan indeks j satu posisi ke kiri pada tiap iterasi while (j--).',
        widthCh: 8,
      },
      b4: {
        id: 'b4',
        acceptedAnswers: ['arr.length / 2', 'n / 2'],
        placeholder: 'gap awal',
        hint: 'Nilai gap awal Shell Sort adalah setengah ukuran array (arr.length / 2).',
        widthCh: 15,
      },
      b5: {
        id: 'b5',
        acceptedAnswers: ['gap /= 2', 'gap = gap / 2'],
        placeholder: 'update gap',
        hint: 'Bagi dua nilai gap di akhir setiap tahap (gap /= 2).',
        widthCh: 11,
      },
      b6: {
        id: 'b6',
        acceptedAnswers: ['<'],
        placeholder: 'op',
        hint: 'Untuk Descending pada Shell Sort, geser jika arr[j - gap] lebih kecil (<) dari temp.',
        widthCh: 4,
      },
      b7: {
        id: 'b7',
        acceptedAnswers: ['j -= gap', 'j = j - gap'],
        placeholder: 'langkah j',
        hint: 'Mundurkan indeks j sejauh gap (j -= gap).',
        widthCh: 10,
      },
    },
    lines: [
      { lineNumber: 1, parts: [{ type: 'text', value: 'public class InsertionShellDescending {' }] },
      { lineNumber: 2, parts: [{ type: 'text', value: '    static void insertionSortDesc(int[] arr) {' }] },
      {
        lineNumber: 3,
        parts: [
          { type: 'text', value: '        for (int i = 1; ' },
          { type: 'blank', blankId: 'b1' },
          { type: 'text', value: '; i++) {' },
        ],
      },
      { lineNumber: 4, parts: [{ type: 'text', value: '            int key = arr[i]; int j = i - 1;' }] },
      {
        lineNumber: 5,
        parts: [
          { type: 'text', value: '            while (j >= 0 && arr[j] ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: ' key) {' },
        ],
      },
      { lineNumber: 6, parts: [{ type: 'text', value: '                arr[j + 1] = arr[j];' }] },
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: '                ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ';' },
        ],
      },
      { lineNumber: 8, parts: [{ type: 'text', value: '            }' }] },
      { lineNumber: 9, parts: [{ type: 'text', value: '            arr[j + 1] = key;' }] },
      { lineNumber: 10, parts: [{ type: 'text', value: '        }' }] },
      { lineNumber: 11, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 12, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 13, parts: [{ type: 'text', value: '    static void shellSortDesc(int[] arr) {' }] },
      {
        lineNumber: 14,
        parts: [
          { type: 'text', value: '        for (int gap = ' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '; gap > 0; ' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: ') {' },
        ],
      },
      { lineNumber: 15, parts: [{ type: 'text', value: '            for (int i = gap; i < arr.length; i++) {' }] },
      { lineNumber: 16, parts: [{ type: 'text', value: '                int temp = arr[i]; int j = i;' }] },
      {
        lineNumber: 17,
        parts: [
          { type: 'text', value: '                while (j >= gap && arr[j - gap] ' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ' temp) {' },
        ],
      },
      { lineNumber: 18, parts: [{ type: 'text', value: '                    arr[j] = arr[j - gap];' }] },
      {
        lineNumber: 19,
        parts: [
          { type: 'text', value: '                    ' },
          { type: 'blank', blankId: 'b7' },
          { type: 'text', value: ';' },
        ],
      },
      { lineNumber: 20, parts: [{ type: 'text', value: '                }' }] },
      { lineNumber: 21, parts: [{ type: 'text', value: '                arr[j] = temp;' }] },
      { lineNumber: 22, parts: [{ type: 'text', value: '            }' }] },
      { lineNumber: 23, parts: [{ type: 'text', value: '        }' }] },
      { lineNumber: 24, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 25, parts: [{ type: 'text', value: '}' }] },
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
    title: 'Demo Modul 2: Z-App Top 100 Influencers Leaderboard (Insertion & Shell Sort Asc/Desc)',
    projectName: 'Proyek Z-App Platform (Modul 2)',
    scenario:
      'Z-App merilis fitur peringkat "Top 100 Influencers" untuk dataset ratusan kreator (berbeda dari dataset likes kecil pada Modul 1). Implementasikan Insertion Sort dan Shell Sort secara manual tanpa Arrays.sort() yang mendukung mode Ascending maupun Descending, serta menampilkan progres array pada setiap pass / tahap gap!',
    requirements: [
      'Implementasikan insertionSort(int[] followers, boolean ascending) secara manual dengan pergeseran key dan cetak status array di setiap pass.',
      'Implementasikan shellSort(int[] followers, boolean ascending) menggunakan gap = n / 2 hingga gap = 1 dan cetak kondisi array setiap selesai satu tahap gap.',
      'Dukung penuh pengurutan Ascending maupun Descending untuk skala dataset Top 100 Influencers tanpa memanggil Arrays.sort().',
      'Tampilkan perbandingan jumlah operasi pergeseran (shifts) antara Insertion Sort dan Shell Sort.',
    ],
    starterCode: `import java.util.Arrays;

public class ZAppInfluencerRank {
    // TODO 1: Insertion Sort (mendukung Ascending & Descending + cetak tiap pass)
    public static int insertionSort(int[] followers, boolean ascending) {
        int shifts = 0;
        for (int i = 1; i < followers.length; i++) {
            // Simpan key, geser elemen sesuai mode ascending/descending, dan cetak pass
        }
        return shifts;
    }

    // TODO 2: Shell Sort (mendukung Ascending & Descending + cetak tiap tahap gap)
    public static int shellSort(int[] followers, boolean ascending) {
        int shifts = 0;
        for (int gap = followers.length / 2; gap > 0; gap /= 2) {
            // Lakukan gapped insertion sort dan cetak hasil setelah tiap tahap gap
        }
        return shifts;
    }

    public static void main(String[] args) {
        int[] sampleFollowers = {32000, 98000, 12400, 74500, 51200};
        System.out.println("Initial Followers: " + Arrays.toString(sampleFollowers));
        insertionSort(sampleFollowers.clone(), false);
        shellSort(sampleFollowers.clone(), true);
    }
}`,
    solutionCode: `import java.util.Arrays;

public class ZAppInfluencerRank {
    public static int insertionSort(int[] followers, boolean ascending) {
        int shifts = 0;
        for (int i = 1; i < followers.length; i++) {
            int key = followers[i];
            int j = i - 1;
            while (j >= 0 && (ascending ? followers[j] > key : followers[j] < key)) {
                followers[j + 1] = followers[j];
                j--;
                shifts++;
            }
            followers[j + 1] = key;
            System.out.println("Insertion Pass " + i + ": " + Arrays.toString(followers));
        }
        return shifts;
    }

    public static int shellSort(int[] followers, boolean ascending) {
        int shifts = 0;
        for (int gap = followers.length / 2; gap > 0; gap /= 2) {
            for (int i = gap; i < followers.length; i++) {
                int temp = followers[i];
                int j = i;
                while (j >= gap && (ascending ? followers[j - gap] > temp : followers[j - gap] < temp)) {
                    followers[j] = followers[j - gap];
                    j -= gap;
                    shifts++;
                }
                followers[j] = temp;
            }
            System.out.println("Shell Gap " + gap + ": " + Arrays.toString(followers));
        }
        return shifts;
    }

    public static void main(String[] args) {
        int[] sampleFollowers = {32000, 98000, 12400, 74500, 51200};
        System.out.println("Initial Followers: " + Arrays.toString(sampleFollowers));
        int insShifts = insertionSort(sampleFollowers.clone(), false);
        int shlShifts = shellSort(sampleFollowers.clone(), true);
        System.out.println("Shifts -> Insertion: " + insShifts + " | Shell: " + shlShifts);
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Implementasi key & pergeseran while (j >= 0 ...) pada Insertion Sort',
        anyPatterns: ['int\\s+key\\s*=\\s*followers\\[\\s*i\\s*\\][\\s\\S]*while\\s*\\(\\s*j\\s*>=\\s*0'],
      },
      {
        id: 'r2',
        label: 'Perulangan pengurangan gap (gap /= 2) dan j -= gap pada Shell Sort',
        anyPatterns: ['gap\\s*/=\\s*2[\\s\\S]*j\\s*-=\\s*gap'],
      },
      {
        id: 'r3',
        label: 'Mendukung urutan Ascending maupun Descending serta mencetak tahapan proses',
        anyPatterns: ['ascending\\s*\\?[\\s\\S]*System\\.out\\.print'],
      },
      {
        id: 'r4',
        label: 'Tanpa metode pengurutan bawaan Arrays.sort()',
        anyPatterns: ['^(?![\\s\\S]*Arrays\\.sort\\s*\\()[\\s\\S]*shellSort'],
      },
    ],
    expectedOutput: [
      'Initial Followers: [32000, 98000, 12400, 74500, 51200]',
      'Insertion Pass 1: [98000, 32000, 12400, 74500, 51200]',
      'Insertion Pass 2: [98000, 32000, 12400, 74500, 51200]',
      'Insertion Pass 3: [98000, 74500, 32000, 12400, 51200]',
      'Insertion Pass 4: [98000, 74500, 51200, 32000, 12400]',
      'Shell Gap 2: [12400, 74500, 32000, 98000, 51200]',
      'Shell Gap 1: [12400, 32000, 51200, 74500, 98000]',
      'Shifts -> Insertion: 5 | Shell: 3',
    ],
  },
  quiz: [
    {
      id: 'algo-m2-q1',
      question: 'Kapan Insertion Sort mencapai kinerja terbaiknya (Best Case O(n))?',
      options: [
        'Ketika data tersusun terbalik sepenuhnya',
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
      question: 'Mengapa Shell Sort tercatat penting dalam sejarah algoritma pengurutan?',
      options: [
        'Karena menggunakan rekursi dan memori tambahan O(n)',
        'Karena merupakan algoritma pertama yang berhasil melampaui batas kompleksitas kuadratik O(n²) lewat pengurutan berjarak gap',
        'Karena selalu menjamin sifat pengurutan yang Stabil (Stable)',
        'Karena tidak pernah membandingkan dua elemen array',
      ],
      correctIndex: 1,
      explanation:
        'Lompatan gap pada Shell Sort memindahkan elemen jauh dalam sedikit langkah sehingga mendobrak hambatan O(n²) dari algoritma pertukaran tetangga.',
    },
    {
      id: 'algo-m2-q3',
      question: 'Pada array 9 elemen [22, 34, 25, 12, 67, 11, 90, 88, 45] menggunakan gap awal n / 2, berapakah urutan nilai gap yang dijalankan Shell Sort?',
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
        'Ketika gap bernilai 1, operasi arr[j - gap] menjadi arr[j - 1] dan j -= 1 yang sama persis dengan Insertion Sort biasa pada data yang sudah hampir rapi.',
    },
    {
      id: 'algo-m2-q5',
      question: 'Berapakah Space Complexity dari Insertion Sort dan Shell Sort?',
      options: ['O(n) dan O(n)', 'O(1) dan O(n)', 'O(1) dan O(1) karena keduanya bekerja In-Place', 'O(log n) dan O(n log n)'],
      correctIndex: 2,
      explanation:
        'Keduanya memanipulasi elemen langsung di dalam array asli hanya dengan beberapa variabel lokal sehingga kebutuhan ruang tambahannya konstan O(1).',
    },
  ],
};
