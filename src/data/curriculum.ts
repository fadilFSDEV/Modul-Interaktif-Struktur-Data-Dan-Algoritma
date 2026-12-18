import type {
  CodelabExercise,
  ConceptNote,
  LabId,
  ModuleDefinition,
  ModuleId,
  QuizQuestion,
} from '../types';
import { ALGORITMA_MODULES } from './algoritmaCurriculum';
import { STRUKTUR_DATA_LESSONS } from './strukturDataLessons';

interface BaseStrukturDataModule {
  id: ModuleId;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  keywords: string[];
  learningGoal: string;
  concepts: ConceptNote[];
  codelab: CodelabExercise;
  quiz: QuizQuestion[];
}

const STRUKTUR_DATA_BASE: BaseStrukturDataModule[] = [
  // =========================================================================
  // MODUL 1 - GENERICS JAVA
  // =========================================================================
  {
    id: 1,
    code: 'Modul 01',
    title: 'Generics Java',
    shortTitle: 'Generics',
    subtitle: 'Type Parameter, Generic Class & Method, Wildcards, dan Enumerated Types',
    keywords: ['Generics', 'Type Safety', 'Wildcard <?>', 'Enum'],
    learningGoal:
      'Memahami cara menulis class dan method yang aman terhadap tipe data (Type Safety) serta dapat digunakan ulang (Code Reusability) dengan Java Generics, Wildcard, dan Enum.',
    concepts: [
      {
        title: 'Type Safety & Code Reusability',
        summary:
          'Generics menangkap kesalahan tipe data saat kompilasi (Compile-Time Error) dan menghindari ClassCastException saat runtime tanpa perlu membuat class duplikat seperti WagonString atau WagonInteger.',
        analogy:
          'Seperti cetakan gerbong kereta Gerbong<T>: tipe muatan (Sapi, Beras, Batu) ditentukan saat gerbong dipakai, bukan dibuatkan pabrik baru tiap jenis barang.',
      },
      {
        title: 'Wildcard <?> & Prinsip Get and Put',
        summary:
          'Wildcard <?> menerima objek Generic dengan tipe apa pun untuk dibaca (read-only), namun melarang operasi tulis (write) demi mencegah korupsi tipe.',
        analogy:
          'Inspektur stasiun boleh memeriksa isi gerbong apa saja (getCargo), tetapi tidak boleh sembarangan memasukkan barang baru tanpa tahu jenis gerbongnya.',
      },
      {
        title: 'Enumerated Types (Enum)',
        summary:
          'Enum membatasi nilai ke sekumpulan konstanta tetap seperti FOOD, BEVERAGE, dan DESSERT sehingga salah ketik ditolak sejak Compile-Time.',
        analogy:
          'Kelas tiket kereta (ECONOMY, BUSINESS, EXECUTIVE) yang sudah tercetak resmi sehingga petugas tidak mungkin mengetik "ekonomi" secara keliru.',
      },
    ],
    codelab: {
      title: 'Codelab 1: GenericTicket<T>',
      fileName: 'GenericTicket.java',
      context:
        'Lengkapi class generik GenericTicket<T> agar mampu menyimpan kode tiket bertipe String ("KA-001") maupun Integer (1002) secara aman tanpa casting manual.',
      instructions:
        'Isi 4 bagian kosong pada deklarasi class, konstruktor, dan getter sesuai materi Modul 1, lalu klik Periksa & Jalankan.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['T'],
          placeholder: 'type',
          hint: 'Gunakan konvensi satu huruf untuk Type Parameter umum (Type).',
          widthCh: 4,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['T'],
          placeholder: 'type',
          hint: 'Parameter ticketCode harus menggunakan tipe parameter yang sama dengan field class.',
          widthCh: 4,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['return ticketCode;', 'return this.ticketCode;'],
          placeholder: 'return ...;',
          hint: 'Kembalikan nilai field ticketCode dari method getter.',
          widthCh: 20,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['return passengerName;', 'return this.passengerName;'],
          placeholder: 'return ...;',
          hint: 'Kembalikan nilai field passengerName dari method getter.',
          widthCh: 23,
        },
      },
      lines: [
        {
          lineNumber: 1,
          parts: [
            { type: 'text', value: 'public class GenericTicket<' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: '> {' },
          ],
        },
        { lineNumber: 2, parts: [{ type: 'text', value: '    private T ticketCode;' }] },
        { lineNumber: 3, parts: [{ type: 'text', value: '    private String passengerName;' }] },
        { lineNumber: 4, parts: [{ type: 'text', value: '' }] },
        {
          lineNumber: 5,
          parts: [
            { type: 'text', value: '    public GenericTicket(' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: ' ticketCode, String passengerName) {' },
          ],
        },
        { lineNumber: 6, parts: [{ type: 'text', value: '        this.ticketCode = ticketCode;' }] },
        { lineNumber: 7, parts: [{ type: 'text', value: '        this.passengerName = passengerName;' }] },
        { lineNumber: 8, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 9, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 10, parts: [{ type: 'text', value: '    public T getTicketCode() {' }] },
        {
          lineNumber: 11,
          parts: [
            { type: 'text', value: '        ' },
            { type: 'blank', blankId: 'b3' },
          ],
        },
        { lineNumber: 12, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 13, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 14, parts: [{ type: 'text', value: '    public String getPassengerName() {' }] },
        {
          lineNumber: 15,
          parts: [
            { type: 'text', value: '        ' },
            { type: 'blank', blankId: 'b4' },
          ],
        },
        { lineNumber: 16, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 17, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 18, parts: [{ type: 'text', value: '    public void displayTicket() {' }] },
        { lineNumber: 19, parts: [{ type: 'text', value: '        System.out.println("=== Railway Ticket Information ===");' }] },
        { lineNumber: 20, parts: [{ type: 'text', value: '        System.out.println("Booking Code    : " + ticketCode);' }] },
        { lineNumber: 21, parts: [{ type: 'text', value: '        System.out.println("Passenger Name  : " + passengerName);' }] },
        { lineNumber: 22, parts: [{ type: 'text', value: '        System.out.println("Booking Code Type: " + ticketCode.getClass().getSimpleName());' }] },
        { lineNumber: 23, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 24, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 25, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
        { lineNumber: 26, parts: [{ type: 'text', value: '        GenericTicket<String> ticket1 = new GenericTicket<>("KA-001", "Andi");' }] },
        { lineNumber: 27, parts: [{ type: 'text', value: '        GenericTicket<Integer> ticket2 = new GenericTicket<>(1002, "Budi");' }] },
        { lineNumber: 28, parts: [{ type: 'text', value: '        ticket1.displayTicket();' }] },
        { lineNumber: 29, parts: [{ type: 'text', value: '        System.out.println();' }] },
        { lineNumber: 30, parts: [{ type: 'text', value: '        ticket2.displayTicket();' }] },
        { lineNumber: 31, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 32, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        '=== Railway Ticket Information ===',
        'Booking Code    : KA-001',
        'Passenger Name  : Andi',
        'Booking Code Type: String',
        '',
        '=== Railway Ticket Information ===',
        'Booking Code    : 1002',
        'Passenger Name  : Budi',
        'Booking Code Type: Integer',
        '',
        'Process finished with exit code 0',
      ],
    },
    quiz: [
      {
        id: 'm1-q1',
        question:
          'Apa risiko utama saat menggunakan tipe Object sebagai container universal sebelum Java Generics hadir?',
        options: [
          'Compiler otomatis menolak tipe String dan Integer',
          'Memerlukan casting manual dan berisiko crash ClassCastException saat runtime',
          'Objek tidak dapat disimpan di dalam memori Heap',
          'Tidak bisa membuat lebih dari satu instance class',
        ],
        correctIndex: 1,
        explanation:
          'Tanpa Generics, compiler hanya melihat data sebagai Object sehingga programmer harus melakukan casting manual. Jika tipe yang di-cast salah, program baru crash saat runtime dengan ClassCastException.',
      },
      {
        id: 'm1-q2',
        question:
          'Dalam konvensi penamaan parameter Generics Java, huruf E, K, dan V secara berturut-turut merepresentasikan:',
        options: [
          'Enum, Kind, Variable',
          'Element, Key, Value',
          'Exception, Key, Void',
          'Entity, Kernel, Vector',
        ],
        correctIndex: 1,
        explanation:
          'Konvensi standar Java menggunakan E (Element), K (Key), V (Value), T (Type), dan N (Number) agar placeholder tipe mudah dibedakan dari nama class biasa.',
      },
      {
        id: 'm1-q3',
        question: 'Di manakah type parameter <E> dideklarasikan pada sebuah Generic Method?',
        codeSnippet: 'public static ___ void printArray(E[] input) { ... }',
        options: [
          'Setelah nama method printArray',
          'Sebelum tipe return (void)',
          'Di dalam blok kurung kurawal method',
          'Hanya boleh ditulis di level deklarasi class',
        ],
        correctIndex: 1,
        explanation:
          'Sebuah Generic Method mendeklarasikan type parameter-nya sendiri tepat sebelum tipe return, misalnya public static <E> void printArray(E[] input).',
      },
      {
        id: 'm1-q4',
        question:
          'Mengapa pemanggilan w.setCargo("New Item") pada method inspectWagon(Wagon<?> w) menyebabkan Compile-Time Error?',
        options: [
          'Karena Wildcard <?> hanya mengizinkan operasi baca (read-only) untuk menjaga keamanan tipe',
          'Karena tipe String tidak bisa dimasukkan ke dalam class Wagon',
          'Karena method static tidak boleh mengakses parameter objek',
          'Karena Wildcard hanya mendukung tipe primitif int dan double',
        ],
        correctIndex: 0,
        explanation:
          'Sesuai prinsip "Get and Put", compiler tidak tahu tipe pasti di balik <?> sehingga operasi tulis ditolak agar tidak merusak integritas tipe (misalnya memasukkan String ke Wagon<Integer>).',
      },
      {
        id: 'm1-q5',
        question:
          'Manakah keuntungan utama menggunakan Enum FoodCategory { FOOD, BEVERAGE, DESSERT } dibandingkan String bebas?',
        options: [
          'Mengizinkan pengguna mengetik huruf besar atau kecil secara bebas',
          'Membatasi nilai hanya pada konstanta yang valid dan memvalidasinya sejak Compile-Time',
          'Menghapus kebutuhan konstruktor pada class FoodOrder',
          'Mengubah seluruh tipe data objek menjadi primitif',
        ],
        correctIndex: 1,
        explanation:
          'Enum menjamin Type Safety dengan membatasi pilihan pada daftar konstanta tetap yang diperiksa compiler, sehingga kesalahan penulisan (typo) langsung dicegah.',
      },
    ],
  },

  // =========================================================================
  // MODUL 2 - ARRAY LIST & LINKED LIST
  // =========================================================================
  {
    id: 2,
    code: 'Modul 02',
    title: 'ArrayList & LinkedList',
    shortTitle: 'List & Pointer',
    subtitle: 'Memori Kontigu, Auto-Resizing, Node, Pointer, dan Variasi LinkedList',
    keywords: ['ArrayList', 'LinkedList', 'Node & Pointer', 'Head & Tail'],
    learningGoal:
      'Membandingkan struktur internal ArrayList (array dinamis berindeks) dengan LinkedList (rantai node terhubung pointer) serta menguasai operasi inti keduanya.',
    concepts: [
      {
        title: 'Internal Resizing & Shifting ArrayList',
        summary:
          'ArrayList menyimpan elemen berurutan berdasarkan indeks sehingga get(index) sangat cepat O(1). Saat penuh, array baru yang lebih besar dibuat dan data lama disalin. Penyisipan/penghapusan di tengah memicu pergeseran (shifting) O(n).',
        analogy:
          'Seperti baris kursi bioskop: mencari kursi nomor 5 langsung ketemu, tetapi menyisipkan orang di tengah memaksa penonton di sebelahnya bergeser.',
      },
      {
        title: 'Struktur Node, Head, dan Tail pada LinkedList',
        summary:
          'Setiap Node menyimpan Data dan Pointer (next / prev) di lokasi memori terpisah. Penambahan atau penghapusan cukup memperbarui referensi pointer tanpa menggeser elemen lain.',
        analogy:
          'Seperti rangkaian gerbong kereta: menambah atau melepas gerbong di depan cukup mengubah kait penghubungnya, tidak perlu memindahkan seluruh penumpang.',
      },
      {
        title: '4 Jenis LinkedList',
        summary:
          'Singly (maju saja, tail -> null), Doubly (punya prev & next untuk maju-mundur), Singly Circular (tail -> head membentuk lingkaran), dan Doubly Circular (lingkaran dua arah).',
        analogy:
          'Dari jalur satu arah (Singly) hingga navigasi playlist bolak-balik (Doubly) dan rotasi giliran tanpa akhir (Circular).',
      },
    ],
    codelab: {
      title: 'Codelab 2: ArrayAndLinked',
      fileName: 'ArrayAndLinked.java',
      context:
        'Lengkapi operasi dasar ArrayList (daftar tiket kereta) dan LinkedList (antrean tiket pesawat) menggunakan metode bawaan Java Collections.',
      instructions:
        'Isi konstruktor dan nama method pada 10 bagian kosong di bawah ini, lalu klik Periksa & Jalankan.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['ArrayList', 'ArrayList<String>'],
          placeholder: 'Class',
          hint: 'Nama class untuk membuat instance ArrayList baru.',
          widthCh: 11,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['add'],
          placeholder: 'method',
          hint: 'Method untuk menambahkan elemen ke akhir ArrayList.',
          widthCh: 6,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['get'],
          placeholder: 'method',
          hint: 'Method untuk mengambil elemen berdasarkan indeks.',
          widthCh: 6,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['add'],
          placeholder: 'method',
          hint: 'Overload method add(index, element) menyisipkan di posisi tertentu.',
          widthCh: 6,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['set'],
          placeholder: 'method',
          hint: 'Method untuk mengganti/memperbarui nilai pada indeks tertentu.',
          widthCh: 6,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['remove'],
          placeholder: 'method',
          hint: 'Method untuk menghapus elemen tertentu dari ArrayList.',
          widthCh: 8,
        },
        b7: {
          id: 'b7',
          acceptedAnswers: ['LinkedList', 'LinkedList<String>'],
          placeholder: 'Class',
          hint: 'Nama class untuk membuat instance LinkedList baru.',
          widthCh: 12,
        },
        b8: {
          id: 'b8',
          acceptedAnswers: ['addFirst'],
          placeholder: 'method',
          hint: 'Method LinkedList untuk menambah tiket prioritas tepat di HEAD.',
          widthCh: 10,
        },
        b9: {
          id: 'b9',
          acceptedAnswers: ['getFirst'],
          placeholder: 'method',
          hint: 'Method LinkedList untuk melihat elemen pertama (HEAD).',
          widthCh: 10,
        },
        b10: {
          id: 'b10',
          acceptedAnswers: ['removeFirst'],
          placeholder: 'method',
          hint: 'Method LinkedList untuk menghapus elemen pertama setelah dilayani.',
          widthCh: 13,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'import java.util.ArrayList;' }] },
        { lineNumber: 2, parts: [{ type: 'text', value: 'import java.util.LinkedList;' }] },
        { lineNumber: 3, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 4, parts: [{ type: 'text', value: 'public class ArrayAndLinked {' }] },
        { lineNumber: 5, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
        {
          lineNumber: 6,
          parts: [
            { type: 'text', value: '        ArrayList<String> tickets = new ' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: '<>();' },
          ],
        },
        {
          lineNumber: 7,
          parts: [
            { type: 'text', value: '        tickets.' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: '("T001"); tickets.add("T002"); tickets.add("T003");' },
          ],
        },
        {
          lineNumber: 8,
          parts: [
            { type: 'text', value: '        System.out.println("First ticket: " + tickets.' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: '(0));' },
          ],
        },
        {
          lineNumber: 9,
          parts: [
            { type: 'text', value: '        tickets.' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: '(0, "T000-PRIORITY");' },
          ],
        },
        {
          lineNumber: 10,
          parts: [
            { type: 'text', value: '        tickets.' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: '(1, "T001-UPDATED");' },
          ],
        },
        {
          lineNumber: 11,
          parts: [
            { type: 'text', value: '        tickets.' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: '("T002");' },
          ],
        },
        { lineNumber: 12, parts: [{ type: 'text', value: '        System.out.println("Final ArrayList: " + tickets);' }] },
        { lineNumber: 13, parts: [{ type: 'text', value: '' }] },
        {
          lineNumber: 14,
          parts: [
            { type: 'text', value: '        LinkedList<String> queue = new ' },
            { type: 'blank', blankId: 'b7' },
            { type: 'text', value: '<>();' },
          ],
        },
        { lineNumber: 15, parts: [{ type: 'text', value: '        queue.add("GA031"); queue.add("GA037");' }] },
        {
          lineNumber: 16,
          parts: [
            { type: 'text', value: '        queue.' },
            { type: 'blank', blankId: 'b8' },
            { type: 'text', value: '("GA045-PRIORITY");' },
          ],
        },
        { lineNumber: 17, parts: [{ type: 'text', value: '        queue.addLast("GA048");' }] },
        {
          lineNumber: 18,
          parts: [
            { type: 'text', value: '        System.out.println("First ticket (HEAD): " + queue.' },
            { type: 'blank', blankId: 'b9' },
            { type: 'text', value: '());' },
          ],
        },
        {
          lineNumber: 19,
          parts: [
            { type: 'text', value: '        queue.' },
            { type: 'blank', blankId: 'b10' },
            { type: 'text', value: '();' },
          ],
        },
        { lineNumber: 20, parts: [{ type: 'text', value: '        System.out.println("After serving first: " + queue);' }] },
        { lineNumber: 21, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 22, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        'First ticket: T001',
        'Final ArrayList: [T000-PRIORITY, T001-UPDATED, T003]',
        'First ticket (HEAD): GA045-PRIORITY',
        'After serving first: [GA031, GA037, GA048]',
        '',
        'Process finished with exit code 0',
      ],
    },
    quiz: [
      {
        id: 'm2-q1',
        question: 'Apa yang terjadi secara internal ketika kapasitas ArrayList sudah penuh dan elemen baru ditambahkan?',
        options: [
          'Program langsung melempar ArrayIndexOutOfBoundsException',
          'ArrayList otomatis membuat array baru yang lebih besar dan menyalin seluruh data lama ke dalamnya',
          'Elemen pertama pada indeks 0 otomatis dihapus untuk memberi ruang',
          'ArrayList berubah otomatis menjadi LinkedList di memori',
        ],
        correctIndex: 1,
        explanation:
          'ArrayList mengelola memori secara otomatis: ketika kapasitas internal penuh, ia mengalokasikan array yang lebih besar, menyalin data lama, lalu menyisipkan elemen baru.',
      },
      {
        id: 'm2-q2',
        question: 'Mengapa operasi add(0, element) di awal ArrayList lebih lambat dibanding addFirst() pada LinkedList?',
        options: [
          'ArrayList harus menggeser (shift) seluruh elemen yang sudah ada ke kanan',
          'ArrayList tidak mendukung penyimpanan tipe String',
          'LinkedList menyimpan data dalam satu blok memori kontigu',
          'LinkedList dapat melompat langsung ke indeks tengah tanpa traversal',
        ],
        correctIndex: 0,
        explanation:
          'Karena ArrayList berurutan secara kontigu, menyisipkan di indeks 0 memaksa semua elemen lain bergeser O(n). LinkedList cukup mengarahkan newNode.next = head lalu head = newNode dalam O(1).',
      },
      {
        id: 'm2-q3',
        question: 'Manakah perbedaan yang benar antara Array tradisional dan ArrayList di Java?',
        options: [
          'ArrayList hanya bisa menyimpan tipe primitif int, sedangkan Array menyimpan objek',
          'Array memiliki ukuran tetap (fixed), sedangkan ArrayList dinamis dan mendukung Generics',
          'Array memiliki method built-in add() dan remove(), sedangkan ArrayList hanya punya length',
          'ArrayList tidak memiliki indeks elemen',
        ],
        correctIndex: 1,
        explanation:
          'Array berukuran tetap dan dapat menyimpan primitif/objek dengan fitur minim (length). ArrayList berukuran fleksibel, mendukung Generics, hanya menyimpan objek (Wrapper), dan kaya method built-in.',
      },
      {
        id: 'm2-q4',
        question: 'Jenis LinkedList manakah yang paling tepat untuk fitur navigasi playlist lagu maju-mundur yang berputar terus-menerus?',
        options: [
          'Singly Linked List',
          'Doubly Linked List linear',
          'Singly Circular Linked List',
          'Doubly Circular Linked List',
        ],
        correctIndex: 3,
        explanation:
          'Doubly Circular Linked List memiliki pointer prev dan next (bisa maju & mundur) serta node terakhir terhubung kembali ke node pertama (berputar tanpa akhir).',
      },
      {
        id: 'm2-q5',
        question: 'Pada Singly Linked List linear (bukan circular), bernilai apakah pointer next dari node TAIL?',
        options: ['Menunjuk ke HEAD', 'Menunjuk ke dirinya sendiri', 'null', 'Indeks 0'],
        correctIndex: 2,
        explanation:
          'Pada LinkedList linear normal, node terakhir (TAIL) menandai akhir daftar dengan pointer next bernilai null.',
      },
    ],
  },

  // =========================================================================
  // MODUL 3 - STACK AND QUEUE
  // =========================================================================
  {
    id: 3,
    code: 'Modul 03',
    title: 'Stack & Queue',
    shortTitle: 'Stack & Queue',
    subtitle: 'Prinsip LIFO vs FIFO, Implementasi Library & Manual, serta Operasi Undo',
    keywords: ['Stack (LIFO)', 'Queue (FIFO)', 'Push & Pop', 'Enqueue & Dequeue'],
    learningGoal:
      'Memahami perbedaan akses satu ujung (LIFO pada Stack) dan dua ujung (FIFO pada Queue), metode library Java, serta penerapannya pada antrean dan riwayat Undo.',
    concepts: [
      {
        title: 'Stack — LIFO (Last-In, First-Out)',
        summary:
          'Seluruh operasi push(), pop(), dan peek() hanya terjadi di satu titik akses yaitu bagian paling atas (TOP). Tidak mendukung random access berbasis indeks.',
        analogy:
          'Tumpukan riwayat pemesanan tiket: transaksi terakhir yang baru terjadi adalah yang pertama kali dibatalkan saat tombol Undo ditekan.',
      },
      {
        title: 'Queue — FIFO (First-In, First-Out)',
        summary:
          'Memiliki dua ujung terpisah: elemen masuk lewat belakang (REAR / Tail) dengan add()/offer() dan keluar lewat depan (FRONT / Head) dengan poll()/remove().',
        analogy:
          'Antrean loket tiket stasiun kereta: penumpang yang datang paling awal dilayani terlebih dahulu secara adil.',
      },
      {
        title: 'Safe Methods vs Exception Methods di Queue',
        summary:
          'poll() dan peek() mengembalikan null saat Queue kosong (aman), sedangkan remove() dan element() melempar NoSuchElementException.',
        analogy:
          'Memeriksa loket kosong dengan jawaban sopan "kosong" (null) dibanding alarm error yang menghentikan program (Exception).',
      },
    ],
    codelab: {
      title: 'Codelab 3: StackQueueCodelab',
      fileName: 'StackQueueCodelab.java',
      context:
        'Lengkapi simulasi sistem pemesanan tiket yang menggabungkan Queue (antrean pelanggan FIFO) dan Stack (riwayat transaksi LIFO dengan Undo).',
      instructions:
        'Isi 9 TODO sesuai petunjuk library Java Queue (LinkedList) dan Stack pada Modul 3, lalu klik Periksa & Jalankan.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['new LinkedList<>()', 'new LinkedList<String>()'],
          placeholder: 'new ...<>()',
          hint: 'Queue adalah interface; implementasi standarnya di modul menggunakan LinkedList.',
          widthCh: 20,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['add', 'offer'],
          placeholder: 'method',
          hint: 'Tambahkan pelanggan ke belakang antrean menggunakan add() atau offer().',
          widthCh: 7,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['poll'],
          placeholder: 'method',
          hint: 'Ambil sekaligus hapus pelanggan terdepan secara aman menggunakan poll().',
          widthCh: 7,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['peek'],
          placeholder: 'method',
          hint: 'Lihat pelanggan berikutnya tanpa menghapus dari Queue dengan peek().',
          widthCh: 7,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['new Stack<>()', 'new Stack<String>()'],
          placeholder: 'new ...<>()',
          hint: 'Inisialisasi objek Stack baru menggunakan class Stack.',
          widthCh: 15,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['push'],
          placeholder: 'method',
          hint: 'Masukkan transaksi baru ke puncak Stack menggunakan push().',
          widthCh: 7,
        },
        b7: {
          id: 'b7',
          acceptedAnswers: ['pop'],
          placeholder: 'method',
          hint: 'Batalkan (ambil & hapus) transaksi teratas Stack menggunakan pop().',
          widthCh: 7,
        },
        b8: {
          id: 'b8',
          acceptedAnswers: ['peek'],
          placeholder: 'method',
          hint: 'Lihat transaksi paling atas tanpa menghapusnya menggunakan peek().',
          widthCh: 7,
        },
        b9: {
          id: 'b9',
          acceptedAnswers: ['isEmpty'],
          placeholder: 'method',
          hint: 'Periksa apakah Stack kosong dengan isEmpty().',
          widthCh: 9,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'import java.util.LinkedList;' }] },
        { lineNumber: 2, parts: [{ type: 'text', value: 'import java.util.Queue;' }] },
        { lineNumber: 3, parts: [{ type: 'text', value: 'import java.util.Stack;' }] },
        { lineNumber: 4, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 5, parts: [{ type: 'text', value: 'public class StackQueueCodelab {' }] },
        { lineNumber: 6, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
        {
          lineNumber: 7,
          parts: [
            { type: 'text', value: '        Queue<String> ticketQueue = ' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: ';' },
          ],
        },
        {
          lineNumber: 8,
          parts: [
            { type: 'text', value: '        ticketQueue.' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: '("Ayub"); ticketQueue.add("Reno"); ticketQueue.add("Budi");' },
          ],
        },
        { lineNumber: 9, parts: [{ type: 'text', value: '        System.out.println("Initial Queue: " + ticketQueue);' }] },
        {
          lineNumber: 10,
          parts: [
            { type: 'text', value: '        String served = ticketQueue.' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: '();' },
          ],
        },
        { lineNumber: 11, parts: [{ type: 'text', value: '        System.out.println("Serving customer: " + served);' }] },
        {
          lineNumber: 12,
          parts: [
            { type: 'text', value: '        String next = ticketQueue.' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: '();' },
          ],
        },
        { lineNumber: 13, parts: [{ type: 'text', value: '        System.out.println("Next customer to serve: " + next);' }] },
        { lineNumber: 14, parts: [{ type: 'text', value: '' }] },
        {
          lineNumber: 15,
          parts: [
            { type: 'text', value: '        Stack<String> transactionHistory = ' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: ';' },
          ],
        },
        {
          lineNumber: 16,
          parts: [
            { type: 'text', value: '        transactionHistory.' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: '("Ticket-Transaction-1");' },
          ],
        },
        { lineNumber: 17, parts: [{ type: 'text', value: '        transactionHistory.push("Ticket-Transaction-2");' }] },
        { lineNumber: 18, parts: [{ type: 'text', value: '        transactionHistory.push("Ticket-Transaction-3");' }] },
        {
          lineNumber: 19,
          parts: [
            { type: 'text', value: '        String undone = transactionHistory.' },
            { type: 'blank', blankId: 'b7' },
            { type: 'text', value: '();' },
          ],
        },
        { lineNumber: 20, parts: [{ type: 'text', value: '        System.out.println("Undo last transaction: " + undone);' }] },
        {
          lineNumber: 21,
          parts: [
            { type: 'text', value: '        System.out.println("Current top: " + transactionHistory.' },
            { type: 'blank', blankId: 'b8' },
            { type: 'text', value: '());' },
          ],
        },
        {
          lineNumber: 22,
          parts: [
            { type: 'text', value: '        if (!transactionHistory.' },
            { type: 'blank', blankId: 'b9' },
            { type: 'text', value: '()) {' },
          ],
        },
        { lineNumber: 23, parts: [{ type: 'text', value: '            System.out.println("History size: " + transactionHistory.size());' }] },
        { lineNumber: 24, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 25, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 26, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        'Initial Queue: [Ayub, Reno, Budi]',
        'Serving customer: Ayub',
        'Next customer to serve: Reno',
        'Undo last transaction: Ticket-Transaction-3',
        'Current top: Ticket-Transaction-2',
        'History size: 2',
        '',
        'Process finished with exit code 0',
      ],
    },
    quiz: [
      {
        id: 'm3-q1',
        question:
          'Jika data "KA-001", "KA-002", lalu "KA-003" dimasukkan berurutan ke sebuah Stack, elemen manakah yang pertama keluar saat pop() dipanggil?',
        options: ['KA-001', 'KA-002', 'KA-003', 'Semua keluar bersamaan'],
        correctIndex: 2,
        explanation:
          'Stack menerapkan prinsip LIFO (Last-In, First-Out), sehingga elemen yang terakhir masuk ("KA-003") berada di TOP dan menjadi yang pertama keluar saat pop().',
      },
      {
        id: 'm3-q2',
        question: 'Apa perbedaan perilaku poll() dan remove() ketika dipanggil pada Queue yang kosong?',
        options: [
          'poll() mengembalikan null, sedangkan remove() melempar exception',
          'poll() menghapus elemen belakang, sedangkan remove() menghapus elemen depan',
          'poll() hanya melihat elemen tanpa menghapus, sedangkan remove() menghapusnya',
          'Keduanya memiliki perilaku yang persis sama saat Queue kosong',
        ],
        correctIndex: 0,
        explanation:
          'Pada Java Queue Interface, poll() lebih aman karena mengembalikan null jika Queue kosong, sedangkan remove() akan melempar NoSuchElementException.',
      },
      {
        id: 'm3-q3',
        question: 'Pada implementasi Stack manual berbasis Array, mengapa variabel top diinisialisasi dengan nilai -1?',
        options: [
          'Agar elemen pertama masuk ke indeks 1',
          'Menandakan bahwa Stack masih kosong (belum menunjuk indeks array mana pun)',
          'Menandakan kapasitas array sudah penuh',
          'Karena indeks array di Java dimulai dari -1',
        ],
        correctIndex: 1,
        explanation:
          'Karena indeks array dimulai dari 0, nilai top = -1 menunjukkan belum ada elemen di dalam Stack. Saat push pertama (data[++top]), elemen diletakkan di indeks 0.',
      },
      {
        id: 'm3-q4',
        question: 'Pada Queue manual berbasis LinkedList dengan referensi head dan tail, operasi enqueue dan dequeue masing-masing terjadi di:',
        options: [
          'Enqueue di head, Dequeue di tail',
          'Enqueue di tail, Dequeue di head',
          'Keduanya dilakukan di head',
          'Keduanya dilakukan di tail',
        ],
        correctIndex: 1,
        explanation:
          'Queue bekerja dengan dua ujung: elemen baru masuk dari belakang (tail / rear) dan dilayani/keluar dari depan (head / front) mengikuti aturan FIFO.',
      },
      {
        id: 'm3-q5',
        question:
          'Dalam studi kasus Food Order Processing System, pasangan struktur data yang tepat untuk antrean pesanan masuk dan riwayat pembatalan (Undo) adalah:',
        options: [
          'Stack untuk antrean pesanan, Queue untuk riwayat Undo',
          'Queue untuk antrean pesanan (FIFO), Stack untuk riwayat Undo (LIFO)',
          'Keduanya wajib menggunakan Array statis',
          'Queue untuk riwayat Undo, ArrayList untuk pencarian hash',
        ],
        correctIndex: 1,
        explanation:
          'Pesanan pelanggan harus diproses sesuai urutan kedatangan (Queue FIFO), sementara pembatalan transaksi terakhir (Undo) mengikuti urutan terbalik (Stack LIFO).',
      },
    ],
  },

  // =========================================================================
  // MODUL 4 - TREE (BINARY TREE, BST, & AVL)
  // =========================================================================
  {
    id: 4,
    code: 'Modul 04',
    title: 'Tree, BST & AVL',
    shortTitle: 'Tree & BST',
    subtitle: 'Terminologi Pohon, Binary Search Tree, Balance Factor AVL, & Tree Traversal',
    keywords: ['Binary Tree', 'BST', 'AVL Balance Factor', 'Pre/In/Postorder'],
    learningGoal:
      'Menguasai terminologi hierarkis Tree, operasi BST (Insert, Search, Delete, Min/Max), deteksi keseimbangan AVL Tree, serta urutan kunjungan Preorder, Inorder, dan Postorder.',
    concepts: [
      {
        title: 'Aturan Binary Search Tree (BST)',
        summary:
          'Setiap nilai pada subtree kiri selalu lebih kecil dari parent, dan setiap nilai pada subtree kanan selalu lebih besar. Penghapusan node dengan 2 anak digantikan oleh In-Order Successor (nilai terkecil di subtree kanan).',
        analogy:
          'Seperti mencari nama di buku telepon dengan membuka halaman tengah lalu langsung menyingkirkan separuh halaman di kiri atau kanan.',
      },
      {
        title: 'AVL Tree & Balance Factor',
        summary:
          'AVL adalah BST yang menjaga keseimbangan otomatis menggunakan Balance Factor = height(subtree kiri) - height(subtree kanan). Node seimbang jika bernilai -1, 0, atau 1.',
        analogy:
          'Timbangan cabang pohon: jika salah satu sisi tumbuh lebih dari 1 level lebih dalam, sistem memicu penyeimbangan ulang agar pencarian tetap cepat.',
      },
      {
        title: '3 Metode Traversal Rekursif',
        summary:
          'Preorder (Root → Left → Right) menangkap struktur awal, Inorder (Left → Root → Right) menghasilkan urutan menaik (sorted) pada BST, dan Postorder (Left → Right → Root) memproses dari bawah ke atas.',
        analogy:
          'Tiga cara memeriksa pohon keluarga: catat orang tua dulu (Preorder), urut dari kiri ke kanan (Inorder), atau selesaikan semua anak dulu baru orang tua (Postorder).',
      },
    ],
    codelab: {
      title: 'Codelab 4: TicketBST',
      fileName: 'TicketBST.java',
      context:
        'Lengkapi implementasi Binary Search Tree untuk buku besar kode tiket (TIX-001 hingga TIX-004) lengkap dengan Insert, Inorder Traversal, Search, FindMin, dan Delete.',
      instructions:
        'Lengkapi 10 bagian kosong pada logika rekursif BST di bawah ini sesuai Modul 4, lalu klik Periksa & Jalankan.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['null'],
          placeholder: 'val',
          hint: 'Base case rekursi: buat node baru jika posisi root masih kosong (null).',
          widthCh: 6,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['ticketCode'],
          placeholder: 'arg',
          hint: 'Kirimkan parameter kode tiket ke konstruktor Node.',
          widthCh: 12,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['left'],
          placeholder: 'dir',
          hint: 'Jika ticketCode lebih kecil (< 0), telusuri cabang kiri.',
          widthCh: 6,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['right'],
          placeholder: 'dir',
          hint: 'Jika ticketCode lebih besar (> 0), telusuri cabang kanan.',
          widthCh: 7,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['left'],
          placeholder: 'dir',
          hint: 'Urutan Inorder: Left -> Root -> Right.',
          widthCh: 6,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['right'],
          placeholder: 'dir',
          hint: 'Setelah mencetak Root, Inorder mengunjungi cabang kanan.',
          widthCh: 7,
        },
        b7: {
          id: 'b7',
          acceptedAnswers: ['false'],
          placeholder: 'bool',
          hint: 'Jika mencapai null, data tidak ditemukan.',
          widthCh: 7,
        },
        b8: {
          id: 'b8',
          acceptedAnswers: ['true'],
          placeholder: 'bool',
          hint: 'Jika cocok (equals), kembalikan true.',
          widthCh: 6,
        },
        b9: {
          id: 'b9',
          acceptedAnswers: ['left'],
          placeholder: 'dir',
          hint: 'Nilai minimum pada BST selalu berada di node paling kiri (leftmost).',
          widthCh: 6,
        },
        b10: {
          id: 'b10',
          acceptedAnswers: ['right'],
          placeholder: 'dir',
          hint: 'Nilai maksimum pada BST selalu berada di node paling kanan (rightmost).',
          widthCh: 7,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'public class TicketBST {' }] },
        { lineNumber: 2, parts: [{ type: 'text', value: '    static class Node { String ticketCode; Node left, right; Node(String c) { ticketCode = c; } }' }] },
        { lineNumber: 3, parts: [{ type: 'text', value: '    private Node root;' }] },
        { lineNumber: 4, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 5, parts: [{ type: 'text', value: '    private Node insertRec(Node root, String ticketCode) {' }] },
        {
          lineNumber: 6,
          parts: [
            { type: 'text', value: '        if (root == ' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: ') return new Node(' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: ');' },
          ],
        },
        { lineNumber: 7, parts: [{ type: 'text', value: '        if (ticketCode.compareTo(root.ticketCode) < 0) {' }] },
        {
          lineNumber: 8,
          parts: [
            { type: 'text', value: '            root.left = insertRec(root.' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: ', ticketCode);' },
          ],
        },
        { lineNumber: 9, parts: [{ type: 'text', value: '        } else if (ticketCode.compareTo(root.ticketCode) > 0) {' }] },
        {
          lineNumber: 10,
          parts: [
            { type: 'text', value: '            root.right = insertRec(root.' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: ', ticketCode);' },
          ],
        },
        { lineNumber: 11, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 12, parts: [{ type: 'text', value: '        return root;' }] },
        { lineNumber: 13, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 14, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 15, parts: [{ type: 'text', value: '    private void inorderRec(Node root) {' }] },
        { lineNumber: 16, parts: [{ type: 'text', value: '        if (root != null) {' }] },
        {
          lineNumber: 17,
          parts: [
            { type: 'text', value: '            inorderRec(root.' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: ');' },
          ],
        },
        { lineNumber: 18, parts: [{ type: 'text', value: '            System.out.print(root.ticketCode + " ");' }] },
        {
          lineNumber: 19,
          parts: [
            { type: 'text', value: '            inorderRec(root.' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: ');' },
          ],
        },
        { lineNumber: 20, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 21, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 22, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 23, parts: [{ type: 'text', value: '    private boolean searchRec(Node root, String ticketCode) {' }] },
        {
          lineNumber: 24,
          parts: [
            { type: 'text', value: '        if (root == null) return ' },
            { type: 'blank', blankId: 'b7' },
            { type: 'text', value: ';' },
          ],
        },
        {
          lineNumber: 25,
          parts: [
            { type: 'text', value: '        if (root.ticketCode.equals(ticketCode)) return ' },
            { type: 'blank', blankId: 'b8' },
            { type: 'text', value: ';' },
          ],
        },
        { lineNumber: 26, parts: [{ type: 'text', value: '        return ticketCode.compareTo(root.ticketCode) < 0 ? searchRec(root.left, ticketCode) : searchRec(root.right, ticketCode);' }] },
        { lineNumber: 27, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 28, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 29, parts: [{ type: 'text', value: '    public String findMin() {' }] },
        {
          lineNumber: 30,
          parts: [
            { type: 'text', value: '        Node current = root; while (current.' },
            { type: 'blank', blankId: 'b9' },
            { type: 'text', value: ' != null) current = current.left; return current.ticketCode;' },
          ],
        },
        { lineNumber: 31, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 32, parts: [{ type: 'text', value: '    public String findMax() {' }] },
        {
          lineNumber: 33,
          parts: [
            { type: 'text', value: '        Node current = root; while (current.' },
            { type: 'blank', blankId: 'b10' },
            { type: 'text', value: ' != null) current = current.right; return current.ticketCode;' },
          ],
        },
        { lineNumber: 34, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 35, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        'Booking TIX-003, TIX-001, TIX-004, TIX-002...',
        '',
        '=== SORTED TICKET LEDGER (Inorder) ===',
        'TIX-001 TIX-002 TIX-003 TIX-004',
        'Search TIX-002: Found',
        'Search TIX-099: Not Found',
        '',
        'First ticket booked: TIX-001',
        'Last ticket booked: TIX-004',
        '',
        'Process finished with exit code 0',
      ],
    },
    quiz: [
      {
        id: 'm4-q1',
        question:
          'Pada struktur Tree dengan Root A, anak kiri B (memiliki anak D dan E), dan anak kanan C, manakah hasil urutan Inorder Traversal?',
        options: ['A B D E C', 'D B E A C', 'D E B C A', 'A B C D E'],
        correctIndex: 1,
        explanation:
          'Inorder mengikuti pola Left → Root → Right: telusuri kiri hingga D, kembali ke B, ke kanan E, naik ke Root A, lalu ke kanan C, menghasilkan D B E A C.',
      },
      {
        id: 'm4-q2',
        question: 'Binary Tree di mana setiap node internal memiliki tepat 2 anak dan semua node leaf berada pada level yang sama disebut:',
        options: [
          'Skewed Binary Tree',
          'Perfect Binary Tree',
          'Degenerate Tree',
          'General Tree',
        ],
        correctIndex: 1,
        explanation:
          'Perfect Binary Tree memiliki seluruh level terisi penuh secara simetris: setiap internal node punya tepat 2 anak dan seluruh leaf berada di level yang sama.',
      },
      {
        id: 'm4-q3',
        question:
          'Saat menghapus node pada BST yang memiliki DUA anak, nilai pengganti menggunakan strategi In-Order Successor diambil dari:',
        options: [
          'Nilai terbesar pada subtree kanan',
          'Nilai terkecil pada subtree kanan',
          'Nilai terkecil pada subtree kiri',
          'Nilai dari node Root utama',
        ],
        correctIndex: 1,
        explanation:
          'In-Order Successor adalah nilai terkecil pada subtree kanan (leftmost node di cabang kanan), sehingga aturan BST (kiri < node < kanan) tetap terjaga.',
      },
      {
        id: 'm4-q4',
        question:
          'Jika pada AVL Tree sebuah node memiliki tinggi subtree kiri = 3 dan tinggi subtree kanan = 1, berapa Balance Factor-nya dan bagaimana statusnya?',
        options: [
          'Balance Factor = +2 (Tidak seimbang / perlu rebalancing)',
          'Balance Factor = -2 (Seimbang)',
          'Balance Factor = +1 (Seimbang)',
          'Balance Factor = 0 (Seimbang)',
        ],
        correctIndex: 0,
        explanation:
          'Balance Factor = tinggi(subtree kiri) − tinggi(subtree kanan) = 3 − 1 = +2. Karena berada di luar rentang {-1, 0, 1}, node tidak seimbang dan memicu rebalancing.',
      },
      {
        id: 'm4-q5',
        question: 'Metode traversal manakah yang menghasilkan elemen terurut menaik (ascending) saat diterapkan pada Binary Search Tree?',
        options: ['Preorder Traversal', 'Inorder Traversal', 'Postorder Traversal', 'Random Traversal'],
        correctIndex: 1,
        explanation:
          'Karena semua node di subtree kiri lebih kecil dan di subtree kanan lebih besar, urutan Left → Root → Right pada Inorder otomatis mencetak seluruh nilai BST secara menaik.',
      },
    ],
  },

  // =========================================================================
  // MODUL 5 - HASHMAP
  // =========================================================================
  {
    id: 5,
    code: 'Modul 05',
    title: 'HashMap & Hashing',
    shortTitle: 'HashMap',
    subtitle: 'Key-Value O(1), Fungsi Hashing, Separate Chaining vs Linear Probing, & Iterasi',
    keywords: ['HashMap', 'Hashing', 'Collision Handling', 'entrySet()'],
    learningGoal:
      'Memahami mekanisme pemetaan Key-Value dalam waktu rata-rata O(1), penanganan tabrakan (Collision Handling), operasi dasar HashMap, dan iterasi entrySet().',
    concepts: [
      {
        title: 'Key-Value & Fungsi Hashing',
        summary:
          'HashMap mengubah Key unik melalui Hash Function menjadi indeks bucket di Hash Table sehingga operasi put(), get(), dan remove() rata-rata berjalan dalam waktu konstan O(1).',
        analogy:
          'Petugas lost-and-found di stasiun: cukup masukkan nomor klaim (Key) untuk langsung menuju nomor loker penyimpanan tanpa mencari satu per satu.',
      },
      {
        title: 'Collision: Separate Chaining vs Linear Probing',
        summary:
          'Saat dua Key berbeda menghasilkan indeks bucket yang sama (Collision), Separate Chaining menyimpannya dalam Linked List pada bucket tersebut, sedangkan Open Addressing (Linear Probing) mencari slot kosong berikutnya.',
        analogy:
          'Separate Chaining seperti folder berpembatas di satu loker; Linear Probing seperti penumpang yang dipindahkan ke kursi kosong terdekat berikutnya.',
      },
      {
        title: 'Iterasi Efisien dengan entrySet()',
        summary:
          'HashMap tidak menjamin urutan penyimpanan. Untuk menelusuri seluruh pasangan Key dan Value sekaligus secara efisien, gunakan entrySet() dengan Map.Entry<K, V>.',
        analogy:
          'Mencetak manifes lengkap seluruh penumpang kereta beserta kode booking-nya dalam satu kali penyisiran.',
      },
    ],
    codelab: {
      title: 'Codelab 5: TicketManagement',
      fileName: 'TicketManagement.java',
      context:
        'Lengkapi program manajemen tiket berbasis HashMap<String, String> untuk menyimpan, menampilkan seluruh entry, mencari, mengecek keberadaan key, dan menghapus data tiket.',
      instructions:
        'Isi 8 bagian kosong terkait method inti HashMap sesuai Modul 5, lalu klik Periksa & Jalankan.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['HashMap', 'HashMap<String, String>'],
          placeholder: 'Class',
          hint: 'Buat instance baru dari class HashMap.',
          widthCh: 10,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['put'],
          placeholder: 'method',
          hint: 'Gunakan put(key, value) untuk menambahkan pasangan data ke HashMap.',
          widthCh: 6,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['entrySet'],
          placeholder: 'method',
          hint: 'Gunakan entrySet() untuk mengiterasi seluruh pasangan Map.Entry.',
          widthCh: 10,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['getKey'],
          placeholder: 'method',
          hint: 'Ambil Key (Ticket ID) dari objek Map.Entry.',
          widthCh: 8,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['getValue'],
          placeholder: 'method',
          hint: 'Ambil Value (Nama Passenger) dari objek Map.Entry.',
          widthCh: 10,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['get'],
          placeholder: 'method',
          hint: 'Ambil nama penumpang berdasarkan Key menggunakan get(key).',
          widthCh: 6,
        },
        b7: {
          id: 'b7',
          acceptedAnswers: ['containsKey'],
          placeholder: 'method',
          hint: 'Periksa apakah Ticket ID tertentu terdaftar menggunakan containsKey().',
          widthCh: 13,
        },
        b8: {
          id: 'b8',
          acceptedAnswers: ['remove'],
          placeholder: 'method',
          hint: 'Hapus data tiket berdasarkan Key menggunakan remove().',
          widthCh: 8,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'import java.util.HashMap;' }] },
        { lineNumber: 2, parts: [{ type: 'text', value: 'import java.util.Map;' }] },
        { lineNumber: 3, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 4, parts: [{ type: 'text', value: 'public class TicketManagement {' }] },
        { lineNumber: 5, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
        {
          lineNumber: 6,
          parts: [
            { type: 'text', value: '        HashMap<String, String> ticketData = new ' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: '<>();' },
          ],
        },
        {
          lineNumber: 7,
          parts: [
            { type: 'text', value: '        ticketData.' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: '("TKT001", "Andi");' },
          ],
        },
        { lineNumber: 8, parts: [{ type: 'text', value: '        ticketData.put("TKT002", "Budi");' }] },
        { lineNumber: 9, parts: [{ type: 'text', value: '        ticketData.put("TKT003", "Citra");' }] },
        { lineNumber: 10, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 11, parts: [{ type: 'text', value: '        System.out.println("=== Ticket List ===");' }] },
        {
          lineNumber: 12,
          parts: [
            { type: 'text', value: '        for (Map.Entry<String, String> ticket : ticketData.' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: '()) {' },
          ],
        },
        {
          lineNumber: 13,
          parts: [
            { type: 'text', value: '            System.out.println("Ticket ID: " + ticket.' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: '() + " | Passenger: " + ticket.' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: '());' },
          ],
        },
        { lineNumber: 14, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 15, parts: [{ type: 'text', value: '' }] },
        {
          lineNumber: 16,
          parts: [
            { type: 'text', value: '        String passengerName = ticketData.' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: '("TKT002");' },
          ],
        },
        { lineNumber: 17, parts: [{ type: 'text', value: '        System.out.println("\\nPassenger for TKT002: " + passengerName);' }] },
        { lineNumber: 18, parts: [{ type: 'text', value: '' }] },
        {
          lineNumber: 19,
          parts: [
            { type: 'text', value: '        if (!ticketData.' },
            { type: 'blank', blankId: 'b7' },
            { type: 'text', value: '("TKT004")) {' },
          ],
        },
        { lineNumber: 20, parts: [{ type: 'text', value: '            System.out.println("Ticket TKT004 is not available.");' }] },
        { lineNumber: 21, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 22, parts: [{ type: 'text', value: '' }] },
        {
          lineNumber: 23,
          parts: [
            { type: 'text', value: '        ticketData.' },
            { type: 'blank', blankId: 'b8' },
            { type: 'text', value: '("TKT001");' },
          ],
        },
        { lineNumber: 24, parts: [{ type: 'text', value: '        System.out.println("After removing TKT001: " + ticketData);' }] },
        { lineNumber: 25, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 26, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        '=== Ticket List ===',
        'Ticket ID: TKT003 | Passenger: Citra',
        'Ticket ID: TKT001 | Passenger: Andi',
        'Ticket ID: TKT002 | Passenger: Budi',
        '',
        'Passenger for TKT002: Budi',
        'Ticket TKT004 is not available.',
        'After removing TKT001: {TKT003=Citra, TKT002=Budi}',
        '',
        'Process finished with exit code 0',
      ],
    },
    quiz: [
      {
        id: 'm5-q1',
        question: 'Apa yang terjadi jika kita memanggil put("KA001", "Siti") padahal key "KA001" sudah ada dengan value "Andi"?',
        options: [
          'HashMap menyimpan dua entry dengan key "KA001"',
          'Value lama ("Andi") diperbarui/ditimpa menjadi "Siti" dan put() mengembalikan nilai lama',
          'Program melempar DuplicateKeyException',
          'Operasi diabaikan dan nilai tetap "Andi"',
        ],
        correctIndex: 1,
        explanation:
          'Setiap Key pada HashMap bersifat unik. Memanggil put() pada key yang sudah ada akan mengganti value lamanya dan mengembalikan value sebelum diganti.',
      },
      {
        id: 'm5-q2',
        question: 'Apa perbedaan utama antara put(key, value) dan replace(key, value) ketika key belum ada di dalam HashMap?',
        options: [
          'put() menambahkan entry baru, sedangkan replace() tidak menambahkan apa pun jika key belum ada',
          'replace() menambahkan entry baru, sedangkan put() gagal',
          'Keduanya selalu menambahkan entry baru',
          'replace() menghapus seluruh isi HashMap',
        ],
        correctIndex: 0,
        explanation:
          'Seperti dicontohkan di Modul 5 (days.replace(5, "Kamis")), replace() hanya memperbarui nilai jika key tersebut sudah ada di map; jika tidak ada, map tidak berubah.',
      },
      {
        id: 'm5-q3',
        question: 'Mengapa operasi containsValue(value) pada HashMap memiliki kompleksitas O(n) lebih lambat dibanding containsKey(key) O(1)?',
        options: [
          'Karena Value selalu bertipe String panjang',
          'Karena Hashing memetakan lokasi berdasarkan Key, sehingga mencari Value harus memeriksa seluruh isi bucket satu per satu',
          'Karena containsValue() otomatis menyortir seluruh map dulu',
          'Karena Java HashMap tidak mengizinkan duplikasi Value',
        ],
        correctIndex: 1,
        explanation:
          'Fungsi hash dihitung dari Key untuk melompat langsung ke indeks bucket dalam O(1). Sebaliknya, pencarian berdasarkan Value harus memindai setiap entry yang tersimpan O(n).',
      },
      {
        id: 'm5-q4',
        question: 'Pada strategi Collision Handling Open Addressing (Linear Probing), apa yang dilakukan ketika bucket hasil hash sudah terisi?',
        options: [
          'Membuat Linked List di dalam bucket yang sama',
          'Memeriksa slot indeks berikutnya secara berurutan hingga menemukan slot kosong',
          'Menghapus data lama agar data baru bisa masuk',
          'Menggandakan nilai key secara otomatis',
        ],
        correctIndex: 1,
        explanation:
          'Linear Probing tidak menggunakan Linked List; ketika slot target penuh, sistem memeriksa indeks berikutnya secara linier (index + 1, + 2, ...) sampai menemukan slot kosong.',
      },
      {
        id: 'm5-q5',
        question: 'Manakah pernyataan yang BENAR mengenai karakteristik HashMap di Java?',
        options: [
          'Menjamin urutan data sesuai urutan penyisipan dan Thread-Safe secara default',
          'Tidak menjamin urutan data, mengizinkan 1 null Key dan banyak null Value, serta tidak Thread-Safe',
          'Tidak mengizinkan nilai Value yang sama (duplikat)',
          'Hanya bisa menggunakan tipe Integer sebagai Key',
        ],
        correctIndex: 1,
        explanation:
          'HashMap bersifat tidak berurutan, mengizinkan maksimal satu null sebagai Key dan beberapa null sebagai Value, mengizinkan Value duplikat, dan tidak Thread-Safe tanpa sinkronisasi.',
      },
    ],
  },

  // =========================================================================
  // MODUL 6 - GRAF
  // =========================================================================
  {
    id: 6,
    code: 'Modul 06',
    title: 'Graf & Traversal (BFS / DFS)',
    shortTitle: 'Graf & BFS/DFS',
    subtitle: 'Notasi G = (V, E), Matriks & Daftar Ketetanggaan, Derajat, serta BFS & DFS',
    keywords: ['Graph G=(V,E)', 'Adjacency Matrix', 'Adjacency List', 'BFS & DFS'],
    learningGoal:
      'Memahami klasifikasi Graf, metrik derajat & konektivitas, representasi Matriks vs Daftar Ketetanggaan, serta merancang alur traversal BFS (Queue) dan DFS (Stack/Rekursi).',
    concepts: [
      {
        title: 'Klasifikasi & Derajat Graf G = (V, E)',
        summary:
          'Graf Tak Berarah memiliki sisi simetris {u, v} (total derajat = 2|E|). Graf Berarah (Digraf) memiliki sisi terurut (u, v) dengan In-Degree (masuk) dan Out-Degree (keluar) di mana total keduanya = |E|.',
        analogy:
          'Jalan dua arah antar kota (Tak Berarah) vs jalan satu arah dan ketergantungan tugas (Berarah), dengan jarak/biaya sebagai Bobot sisi.',
      },
      {
        title: 'Matriks Ketetanggaan vs Daftar Ketetanggaan',
        summary:
          'Matriks Ketetanggaan (n × n) sangat cepat O(1) mengecek koneksi namun boros memori O(V²) pada graf jarang. Daftar Ketetanggaan hemat memori O(V + E) dan ideal untuk graf besar dunia nyata.',
        analogy:
          'Tabel jadwal penuh seluruh pasangan kota (Matriks) vs daftar tujuan penerbangan langsung khusus dari masing-masing bandara (Daftar Ketetanggaan).',
      },
      {
        title: 'BFS (Queue FIFO) vs DFS (Stack LIFO / Rekursi)',
        summary:
          'BFS menjelajahi simpul lapis demi lapis (level-by-level) menggunakan Queue — ideal mencari jalur terpendek tak berbobot. DFS menelusuri satu jalur sedalam mungkin lalu backtrack menggunakan Stack/Rekursi.',
        analogy:
          'BFS seperti riak air yang menyebar merata dari pusat; DFS seperti menelusuri lorong labirin sampai mentok baru mundur memilih cabang lain.',
      },
    ],
    codelab: {
      title: 'Codelab 6: FlightRouteGraph',
      fileName: 'FlightRouteGraph.java',
      context:
        'Lengkapi jaringan rute penerbangan menggunakan Daftar Ketetanggaan (HashMap) beserta algoritma traversal BFS (Queue) dan DFS (Rekursi) dimulai dari Jakarta.',
      instructions:
        'Isi 10 bagian kosong pada inisialisasi Graph, BFS, dan DFS sesuai hal. 35–37 Modul 6, lalu klik Periksa & Jalankan.',
      blanks: {
        b1: {
          id: 'b1',
          acceptedAnswers: ['HashMap<>', 'HashMap<String, List<String>>'],
          placeholder: 'HashMap<>',
          hint: 'Inisialisasi struktur Map Daftar Ketetanggaan dengan HashMap<>.',
          widthCh: 11,
        },
        b2: {
          id: 'b2',
          acceptedAnswers: ['HashSet<>', 'HashSet<String>'],
          placeholder: 'HashSet<>',
          hint: 'Gunakan HashSet<> untuk mencatat simpul yang sudah dikunjungi.',
          widthCh: 11,
        },
        b3: {
          id: 'b3',
          acceptedAnswers: ['LinkedList<>', 'LinkedList<String>'],
          placeholder: 'LinkedList<>',
          hint: 'Implementasikan interface Queue dengan LinkedList<>.',
          widthCh: 14,
        },
        b4: {
          id: 'b4',
          acceptedAnswers: ['start'],
          placeholder: 'node',
          hint: 'Tandai simpul awal (start) sebagai dikunjungi dan masukkan ke Queue.',
          widthCh: 7,
        },
        b5: {
          id: 'b5',
          acceptedAnswers: ['isEmpty'],
          placeholder: 'method',
          hint: 'Loop BFS berjalan selama Queue tidak kosong (!queue.isEmpty()).',
          widthCh: 9,
        },
        b6: {
          id: 'b6',
          acceptedAnswers: ['poll'],
          placeholder: 'method',
          hint: 'Ambil simpul terdepan dari antrean FIFO menggunakan poll().',
          widthCh: 6,
        },
        b7: {
          id: 'b7',
          acceptedAnswers: ['neighbor'],
          placeholder: 'var',
          hint: 'Periksa apakah tetangga (neighbor) belum ada di himpunan visited.',
          widthCh: 10,
        },
        b8: {
          id: 'b8',
          acceptedAnswers: ['start'],
          placeholder: 'node',
          hint: 'Mulai rekursi dfsHelper dari simpul awal (start).',
          widthCh: 7,
        },
        b9: {
          id: 'b9',
          acceptedAnswers: ['current'],
          placeholder: 'var',
          hint: 'Ambil daftar tetangga dari simpul yang sedang diproses (current).',
          widthCh: 9,
        },
        b10: {
          id: 'b10',
          acceptedAnswers: ['neighbor'],
          placeholder: 'var',
          hint: 'Panggil dfsHelper secara rekursif ke simpul tetangga (neighbor).',
          widthCh: 10,
        },
      },
      lines: [
        { lineNumber: 1, parts: [{ type: 'text', value: 'public class FlightRouteGraph {' }] },
        {
          lineNumber: 2,
          parts: [
            { type: 'text', value: '    private Map<String, List<String>> adjList = new ' },
            { type: 'blank', blankId: 'b1' },
            { type: 'text', value: '();' },
          ],
        },
        { lineNumber: 3, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 4, parts: [{ type: 'text', value: '    public void bfs(String start) {' }] },
        {
          lineNumber: 5,
          parts: [
            { type: 'text', value: '        Set<String> visited = new ' },
            { type: 'blank', blankId: 'b2' },
            { type: 'text', value: '();' },
          ],
        },
        {
          lineNumber: 6,
          parts: [
            { type: 'text', value: '        Queue<String> queue = new ' },
            { type: 'blank', blankId: 'b3' },
            { type: 'text', value: '();' },
          ],
        },
        {
          lineNumber: 7,
          parts: [
            { type: 'text', value: '        visited.add(' },
            { type: 'blank', blankId: 'b4' },
            { type: 'text', value: '); queue.add(start);' },
          ],
        },
        { lineNumber: 8, parts: [{ type: 'text', value: '' }] },
        {
          lineNumber: 9,
          parts: [
            { type: 'text', value: '        while (!queue.' },
            { type: 'blank', blankId: 'b5' },
            { type: 'text', value: '()) {' },
          ],
        },
        {
          lineNumber: 10,
          parts: [
            { type: 'text', value: '            String current = queue.' },
            { type: 'blank', blankId: 'b6' },
            { type: 'text', value: '();' },
          ],
        },
        { lineNumber: 11, parts: [{ type: 'text', value: '            System.out.println("Visited: " + current);' }] },
        { lineNumber: 12, parts: [{ type: 'text', value: '            for (String neighbor : adjList.get(current)) {' }] },
        {
          lineNumber: 13,
          parts: [
            { type: 'text', value: '                if (!visited.contains(' },
            { type: 'blank', blankId: 'b7' },
            { type: 'text', value: ')) {' },
          ],
        },
        { lineNumber: 14, parts: [{ type: 'text', value: '                    visited.add(neighbor); queue.add(neighbor);' }] },
        { lineNumber: 15, parts: [{ type: 'text', value: '                }' }] },
        { lineNumber: 16, parts: [{ type: 'text', value: '            }' }] },
        { lineNumber: 17, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 18, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 19, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 20, parts: [{ type: 'text', value: '    public void dfs(String start) {' }] },
        { lineNumber: 21, parts: [{ type: 'text', value: '        Set<String> visited = new HashSet<>();' }] },
        {
          lineNumber: 22,
          parts: [
            { type: 'text', value: '        dfsHelper(' },
            { type: 'blank', blankId: 'b8' },
            { type: 'text', value: ', visited);' },
          ],
        },
        { lineNumber: 23, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 24, parts: [{ type: 'text', value: '' }] },
        { lineNumber: 25, parts: [{ type: 'text', value: '    private void dfsHelper(String current, Set<String> visited) {' }] },
        { lineNumber: 26, parts: [{ type: 'text', value: '        visited.add(current);' }] },
        { lineNumber: 27, parts: [{ type: 'text', value: '        System.out.println("Visited: " + current);' }] },
        {
          lineNumber: 28,
          parts: [
            { type: 'text', value: '        for (String neighbor : adjList.get(' },
            { type: 'blank', blankId: 'b9' },
            { type: 'text', value: ')) {' },
          ],
        },
        { lineNumber: 29, parts: [{ type: 'text', value: '            if (!visited.contains(neighbor)) {' }] },
        {
          lineNumber: 30,
          parts: [
            { type: 'text', value: '                dfsHelper(' },
            { type: 'blank', blankId: 'b10' },
            { type: 'text', value: ', visited);' },
          ],
        },
        { lineNumber: 31, parts: [{ type: 'text', value: '            }' }] },
        { lineNumber: 32, parts: [{ type: 'text', value: '        }' }] },
        { lineNumber: 33, parts: [{ type: 'text', value: '    }' }] },
        { lineNumber: 34, parts: [{ type: 'text', value: '}' }] },
      ],
      expectedOutput: [
        '=== BFS FROM: Jakarta ===',
        'Visited: Jakarta',
        'Visited: Surabaya',
        'Visited: Bali',
        'Visited: Yogyakarta',
        'Visited: Makassar',
        'Visited: Semarang',
        '',
        '=== DFS FROM: Jakarta ===',
        'Visited: Jakarta',
        'Visited: Surabaya',
        'Visited: Yogyakarta',
        'Visited: Semarang',
        'Visited: Makassar',
        'Visited: Bali',
        '',
        'Process finished with exit code 0',
      ],
    },
    quiz: [
      {
        id: 'm6-q1',
        question: 'Pada graf tak berarah sederhana dengan 5 simpul dan 6 sisi, berapakah jumlah total derajat seluruh simpulnya?',
        options: ['6', '10', '12', '25'],
        correctIndex: 2,
        explanation:
          'Pada graf tak berarah, setiap sisi berkontribusi 1 derajat pada kedua ujungnya sehingga Total Derajat = 2 × |E| = 2 × 6 = 12.',
      },
      {
        id: 'm6-q2',
        question: 'Pada Graf Berarah (Digraf), simpul dengan In-Degree = 0 dan Out-Degree > 0 menunjukkan peran sebagai:',
        options: [
          'Simpul terisolasi tanpa koneksi',
          'Titik awal (sumber) yang hanya mendistribusikan koneksi keluar',
          'Titik akhir (penerima) yang tidak memiliki jalur keluar',
          'Simpul yang pasti memiliki self-loop',
        ],
        correctIndex: 1,
        explanation:
          'Simpul dengan In-Degree nol tidak menerima sisi masuk apa pun, sehingga berperan sebagai titik awal (source) dalam struktur berarah seperti alur tugas atau pengurutan topologi.',
      },
      {
        id: 'm6-q3',
        question: 'Kapan representasi Daftar Ketetanggaan (Adjacency List) lebih disarankan dibanding Matriks Ketetanggaan?',
        options: [
          'Ketika graf sangat jarang (sparse) dan berukuran besar agar hemat memori',
          'Ketika ingin memastikan memori selalu berukuran n × n',
          'Ketika graf tidak memiliki simpul sama sekali',
          'Hanya untuk algoritma perkalian matriks Floyd-Warshall',
        ],
        correctIndex: 0,
        explanation:
          'Daftar Ketetanggaan hanya menyimpan sisi yang benar-benar ada (O(V + E)), tidak membuang ruang untuk sel bernilai 0 seperti pada Matriks Ketetanggaan (O(V²)).',
      },
      {
        id: 'm6-q4',
        question: 'Struktur data inti dan kompleksitas waktu dari algoritma Breadth-First Search (BFS) adalah:',
        options: [
          'Stack (LIFO) dengan kompleksitas O(V²)',
          'Queue (FIFO) dengan kompleksitas O(V + E)',
          'Binary Tree dengan kompleksitas O(log V)',
          'Array statis dengan kompleksitas O(1)',
        ],
        correctIndex: 1,
        explanation:
          'BFS menggunakan Queue (FIFO) untuk menjamin kunjungan level demi level dengan kompleksitas waktu O(V + E) menggunakan Daftar Ketetanggaan.',
      },
      {
        id: 'm6-q5',
        question: 'Pada contoh jaringan penerbangan (Jakarta terhubung ke Surabaya & Bali; Surabaya ke Yogyakarta & Makassar; Yogyakarta ke Semarang), urutan traversal DFS dari Jakarta adalah:',
        options: [
          'Jakarta → Surabaya → Bali → Yogyakarta → Makassar → Semarang',
          'Jakarta → Surabaya → Yogyakarta → Semarang → Makassar → Bali',
          'Jakarta → Bali → Surabaya → Semarang → Yogyakarta → Makassar',
          'Jakarta → Semarang → Yogyakarta → Surabaya → Bali → Makassar',
        ],
        correctIndex: 1,
        explanation:
          'DFS menyelam sedalam mungkin terlebih dahulu: dari Jakarta masuk ke Surabaya → Yogyakarta → Semarang (mentok, backtrack ke Surabaya) → Makassar → Bali.',
      },
    ],
  },
];

export const STRUKTUR_DATA_MODULES: ModuleDefinition[] = STRUKTUR_DATA_BASE.map((mod) => ({
  ...mod,
  labId: 'struktur-data' as const,
  ...STRUKTUR_DATA_LESSONS[mod.id],
}));

export { ALGORITMA_MODULES };

export const CURRICULUM_MODULES: ModuleDefinition[] = STRUKTUR_DATA_MODULES;

export function getModulesByLab(labId: LabId): ModuleDefinition[] {
  return labId === 'algoritma' ? ALGORITMA_MODULES : STRUKTUR_DATA_MODULES;
}

export function getModuleById(labId: LabId, id: ModuleId): ModuleDefinition {
  const list = getModulesByLab(labId);
  return list.find((m) => m.id === id) || list[0];
}
