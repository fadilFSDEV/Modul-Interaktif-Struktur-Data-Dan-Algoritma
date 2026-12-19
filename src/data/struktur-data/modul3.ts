import type { ModuleDefinition } from '../../types';

export const strukturDataModul3: ModuleDefinition = {
  labId: 'struktur-data',
  id: 3,
  code: 'Modul 03',
  title: 'Stack & Queue',
  shortTitle: 'Stack & Queue',
  subtitle: 'Disiplin LIFO vs FIFO, Implementasi Library & Manual (Array / LinkedList), serta Mekanisme Undo',
  keywords: ['Stack (LIFO)', 'Queue (FIFO)', 'Push & Pop', 'Enqueue & Dequeue', 'Undo History'],
  learningGoal:
    'Memahami perbedaan akses satu ujung (LIFO pada Stack) dan dua ujung (FIFO pada Queue), menguasai implementasi library maupun manual dari nol, serta menerapkannya pada pemrosesan pesanan dan pembatalan (Undo).',
  concepts: [
    {
      title: 'Stack — LIFO (Last-In, First-Out)',
      summary:
        'Seluruh operasi push(), pop(), dan peek() hanya terjadi di satu ujung yang disebut TOP. Tidak mengizinkan pengambilan acak di tengah tumpukan.',
      analogy:
        'Tumpukan riwayat pemesanan tiket: transaksi terakhir yang baru saja diproses berada paling atas dan menjadi yang pertama dibatalkan saat menekan Undo.',
    },
    {
      title: 'Queue — FIFO (First-In, First-Out)',
      summary:
        'Memiliki dua ujung berbeda: elemen baru masuk dari belakang (REAR / Tail) lewat enqueue/offer dan dilayani dari depan (FRONT / Head) lewat dequeue/poll.',
      analogy:
        'Antrean loket tiket stasiun kereta: penumpang yang datang paling awal berdiri paling depan dan dilayani lebih dahulu secara adil.',
    },
    {
      title: 'Method Aman vs Method Exception pada Queue',
      summary:
        'offer(), poll(), dan peek() mengembalikan nilai khusus (false/null) tanpa menghentikan program, sedangkan add(), remove(), dan element() melempar Exception.',
      analogy:
        'Petugas loket yang menjawab sopan "antrean kosong" (null) dibanding menyalakan alarm darurat yang mematikan seluruh loket (NoSuchElementException).',
    },
  ],
  lessonIntro: [
    {
      id: 'sd3-stack',
      title: 'Stack: Prinsip LIFO, 5 Karakteristik & Implementasi (Library vs Manual)',
      paragraphs: [
        'Stack adalah struktur data linear yang membatasi penambahan dan penghapusan elemen hanya pada satu ujung bernama TOP. Elemen yang paling terakhir dimasukkan adalah elemen yang paling pertama dikeluarkan (Last-In, First-Out / LIFO).',
        'Dalam rekayasa perangkat lunak, Stack menjadi tulang punggung fitur Undo/Redo pada editor, pencatatan riwayat transaksi, tombol Back pada peramban, evaluasi kurung/ekspresi aritmetika, hingga Call Stack saat fungsi rekursif dipanggil.',
      ],
      table: {
        caption: '5 Karakteristik Utama & 5 Operasi Dasar Struktur Data Stack',
        headers: ['Karakteristik / Operasi', 'Penjelasan Teknis'],
        rows: [
          ['1. Prinsip LIFO', 'Elemen terakhir yang masuk (Last-In) selalu keluar pertama kali (First-Out).'],
          ['2. One-Way Access (TOP)', 'Seluruh interaksi baca, tambah, dan hapus berpusat di satu titik puncak (TOP).'],
          ['3. No Random Access', 'Elemen di tengah/bawah tidak boleh diakses langsung lewat indeks tanpa mengeluarkan elemen di atasnya.'],
          ['4. Ordered & History-Friendly', 'Menjaga urutan kronologis terbalik sehingga ideal untuk pelacakan riwayat dan backtracking.'],
          ['5. Lima Operasi Inti', 'push(item) menambah ke TOP, pop() menghapus & mengambil TOP, peek() mengintip TOP, isEmpty() cek kosong, isFull() cek kapasitas penuh (pada array statis).'],
        ],
      },
      codeExamples: [
        {
          title: '1. Implementasi Stack Menggunakan Library java.util.Stack',
          code: `import java.util.Stack;

public class StackLibraryExample {
    public static void main(String[] args) {
        Stack<String> history = new Stack<>();
        history.push("Transaksi KA-001");
        history.push("Transaksi KA-002");
        history.push("Transaksi KA-003");

        System.out.println("Puncak saat ini (peek): " + history.peek()); // KA-003
        System.out.println("Batalkan terakhir (pop): " + history.pop()); // KA-003
        System.out.println("Sisa riwayat (" + history.size() + "): " + history);
    }
}`,
        },
        {
          title: '2. Implementasi Stack Manual Berbasis Array (Lengkap dengan isFull & tampilkan)',
          code: `public class StackManual {
    private String[] data;
    private int kapasitas;
    private int top;

    public StackManual(int kapasitas) {
        this.kapasitas = kapasitas;
        this.data = new String[kapasitas];
        this.top = -1; // -1 menandakan Stack masih kosong
    }

    public boolean isEmpty() { return top == -1; }
    public boolean isFull() { return top == kapasitas - 1; }

    public void push(String item) {
        if (isFull()) {
            System.out.println("Stack Overflow! Kapasitas penuh.");
            return;
        }
        data[++top] = item;
    }

    public String pop() {
        if (isEmpty()) {
            System.out.println("Stack Underflow! Tidak ada data.");
            return null;
        }
        return data[top--];
    }

    public String peek() {
        return isEmpty() ? null : data[top];
    }

    public void tampilkan() {
        if (isEmpty()) { System.out.println("[Stack Kosong]"); return; }
        System.out.print("Isi Stack (Bawah -> TOP): ");
        for (int i = 0; i <= top; i++) {
            System.out.print(data[i] + (i < top ? " | " : ""));
        }
        System.out.println();
    }
}`,
          caption:
            'Pre-increment ++top menaikkan indeks terlebih dahulu (dari -1 ke 0) sebelum menyimpan elemen pertama, sedangkan post-decrement top-- mengembalikan elemen puncak lalu menurunkan pointer top.',
        },
      ],
    },
    {
      id: 'sd3-queue',
      title: 'Queue: Prinsip FIFO & Implementasi Library maupun Manual Berbasis Node',
      paragraphs: [
        'Queue adalah struktur data linear dengan dua ujung terpisah yang bekerja menurut prinsip First-In, First-Out (FIFO). Penambahan elemen baru (Enqueue) selalu dilakukan melalui ujung belakang (REAR / Tail), sedangkan pelayanan dan penghapusan elemen (Dequeue) selalu diambil dari ujung depan (FRONT / Head).',
        'Di Java, Queue merupakan sebuah Interface (java.util.Queue), bukan class konkret, sehingga kita menginstansiasinya menggunakan class pengimplementasi seperti LinkedList atau ArrayDeque. Bila kita membangunnya secara manual dengan rantai Node, memelihara kedua pointer head dan tail membuat operasi enqueue maupun dequeue sama-sama berjalan instan O(1).',
      ],
      analogy:
        'Seperti jalur Drive-Thru restoran cepat saji: mobil yang masuk pertama ke jalur pemesanan pasti mencapai jendela pengambilan makanan paling pertama pula.',
      codeExamples: [
        {
          title: '1. Implementasi Queue Menggunakan Library java.util.Queue & LinkedList',
          code: `import java.util.LinkedList;
import java.util.Queue;

public class QueueLibraryExample {
    public static void main(String[] args) {
        Queue<String> ticketQueue = new LinkedList<>();

        ticketQueue.offer("Ayub");
        ticketQueue.offer("Reno");
        ticketQueue.offer("Budi");

        System.out.println("Antrean awal   : " + ticketQueue);
        System.out.println("Dilayani (poll): " + ticketQueue.poll()); // Ayub keluar
        System.out.println("Berikutnya     : " + ticketQueue.peek()); // Reno di FRONT
        System.out.println("Sisa antrean   : " + ticketQueue);
    }
}`,
        },
        {
          title: '2. Implementasi Queue Manual Berbasis Linked List (head & tail O(1))',
          code: `public class QueueList {
    static class Node {
        String customer;
        Node next;
        Node(String customer) { this.customer = customer; }
    }

    private Node head = null; // FRONT (tempat keluar / dequeue)
    private Node tail = null; // REAR  (tempat masuk  / enqueue)

    public boolean isEmpty() { return head == null; }

    // Enqueue di ujung belakang (TAIL) — O(1)
    public void enqueue(String customer) {
        Node newNode = new Node(customer);
        if (tail == null) {
            head = tail = newNode;
        } else {
            tail.next = newNode;
            tail = newNode;
        }
    }

    // Dequeue dari ujung depan (HEAD) — O(1)
    public String dequeue() {
        if (isEmpty()) return null;
        String served = head.customer;
        head = head.next;
        if (head == null) {
            tail = null; // Penting: kosongkan tail jika elemen terakhir keluar!
        }
        return served;
    }

    public String peek() {
        return isEmpty() ? null : head.customer;
    }

    public void display() {
        Node cur = head;
        System.out.print("FRONT -> ");
        while (cur != null) {
            System.out.print(cur.customer + " -> ");
            cur = cur.next;
        }
        System.out.println("REAR(null)");
    }
}`,
          caption:
            'Perhatikan baris if (head == null) tail = null; pada dequeue(): tanpa baris ini, tail masih menahan referensi ke node lama saat antrean habis.',
        },
      ],
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Bandingkan LIFO (Stack) vs FIFO (Queue)',
    description:
      'Uji langsung bagaimana urutan data yang sama menghasilkan urutan keluar yang berkebalikan pada Stack dan Queue, serta amati pergerakan pointer TOP, FRONT, dan REAR.',
    tasks: [
      'Push 3 transaksi tiket berturut-turut ke Stack, lalu klik Pop untuk membuktikan elemen terakhir keluar pertama (LIFO).',
      'Enqueue 3 pelanggan ke Queue, lalu klik Poll/Dequeue untuk melihat pelanggan pertama dilayani lebih dulu (FIFO).',
      'Klik Peek pada keduanya dan perhatikan bahwa nilai puncak/terdepan terbaca tanpa menghapus elemen.',
    ],
  },
  lessonDeepDive: [
    {
      id: 'sd3-methods',
      title: 'Perbandingan Method Queue Java & Evaluasi Stack vs Queue',
      paragraphs: [
        'Interface java.util.Queue menyediakan dua kelompok method untuk setiap operasi: satu kelompok melempar Exception ketika gagal, dan satu kelompok mengembalikan nilai aman (false atau null). Dalam pemrosesan antrean produksi, kelompok method aman (offer, poll, peek) jauh lebih direkomendasikan.',
      ],
      table: {
        caption: 'Pasangan Method Exception vs Method Aman pada java.util.Queue',
        headers: ['Operasi Queue', 'Melempar Exception', 'Mengembalikan Nilai Aman', 'Perilaku Saat Kosong / Penuh'],
        rows: [
          ['Enqueue (Tambah ke REAR)', 'add(e)', 'offer(e)', 'offer() mengembalikan false bila kapasitas terbatas penuh'],
          ['Dequeue (Ambil & hapus FRONT)', 'remove()', 'poll()', 'poll() mengembalikan null bila Queue kosong (remove melempar NoSuchElementException)'],
          ['Front Inspection (Lihat FRONT)', 'element()', 'peek()', 'peek() mengembalikan null bila Queue kosong tanpa menghapus data'],
        ],
      },
      prosCons: {
        title: 'Kelebihan & Batasan Disiplin Akses Stack dan Queue',
        pros: [
          'Seluruh operasi utama (push, pop, enqueue/offer, dequeue/poll, peek) dieksekusi dalam waktu konstan O(1).',
          'Mencegah modifikasi liar di tengah urutan sehingga alur antrean layanan (FIFO) dan riwayat pembatalan (LIFO) terjamin konsisten.',
        ],
        cons: [
          'Tidak mendukung pencarian atau akses langsung berdasarkan indeks tengah (No Random Access).',
          'Stack manual berbasis array statis berisiko mengalami Stack Overflow apabila jumlah data melampaui kapasitas array.',
        ],
      },
    },
  ],
  codelab: {
    title: 'Codelab 3: StackQueueCodelab',
    fileName: 'StackQueueCodelab.java',
    context:
      'Lengkapi simulasi sistem layanan tiket yang memadukan Queue (antrean pelanggan FIFO) dan Stack (riwayat transaksi LIFO dengan fitur Undo) sesuai 10 TODO pada Modul 3.',
    instructions:
      'Isi 10 bagian rumpang pada operasi LinkedList Queue dan Stack di bawah ini, lalu klik Periksa & Jalankan.',
    blanks: {
      b1: {
        id: 'b1',
        acceptedAnswers: ['new LinkedList<>()', 'new LinkedList<String>()'],
        placeholder: 'new ...<>()',
        hint: 'Queue adalah interface; instansiasi menggunakan new LinkedList<>().',
        widthCh: 20,
      },
      b2: {
        id: 'b2',
        acceptedAnswers: ['add', 'offer'],
        placeholder: 'method',
        hint: 'Tambahkan pelanggan ke belakang Queue menggunakan add() atau offer().',
        widthCh: 7,
      },
      b3: {
        id: 'b3',
        acceptedAnswers: ['poll'],
        placeholder: 'method',
        hint: 'Ambil sekaligus hapus pelanggan terdepan secara aman dengan poll().',
        widthCh: 7,
      },
      b4: {
        id: 'b4',
        acceptedAnswers: ['peek'],
        placeholder: 'method',
        hint: 'Lihat pelanggan terdepan berikutnya tanpa menghapusnya menggunakan peek().',
        widthCh: 7,
      },
      b5: {
        id: 'b5',
        acceptedAnswers: ['new Stack<>()', 'new Stack<String>()'],
        placeholder: 'new ...<>()',
        hint: 'Inisialisasi objek Stack baru menggunakan new Stack<>().',
        widthCh: 15,
      },
      b6: {
        id: 'b6',
        acceptedAnswers: ['push'],
        placeholder: 'method',
        hint: 'Simpan transaksi baru ke puncak Stack dengan push().',
        widthCh: 7,
      },
      b7: {
        id: 'b7',
        acceptedAnswers: ['pop'],
        placeholder: 'method',
        hint: 'Keluarkan transaksi paling atas untuk membatalkan (Undo) dengan pop().',
        widthCh: 7,
      },
      b8: {
        id: 'b8',
        acceptedAnswers: ['peek'],
        placeholder: 'method',
        hint: 'Intip transaksi yang kini berada di puncak Stack dengan peek().',
        widthCh: 7,
      },
      b9: {
        id: 'b9',
        acceptedAnswers: ['isEmpty'],
        placeholder: 'method',
        hint: 'Periksa apakah Stack riwayat kosong menggunakan isEmpty().',
        widthCh: 9,
      },
      b10: {
        id: 'b10',
        acceptedAnswers: ['size'],
        placeholder: 'method',
        hint: 'Hitung sisa transaksi yang tersimpan di Stack menggunakan size().',
        widthCh: 7,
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
      { lineNumber: 12, parts: [{ type: 'text', value: '        System.out.println("Queue after serving: " + ticketQueue);' }] },
      {
        lineNumber: 13,
        parts: [
          { type: 'text', value: '        System.out.println("Next customer to serve: " + ticketQueue.' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '());' },
        ],
      },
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
      { lineNumber: 21, parts: [{ type: 'text', value: '        System.out.println("History after undo: " + transactionHistory);' }] },
      {
        lineNumber: 22,
        parts: [
          { type: 'text', value: '        System.out.println("Current top: " + transactionHistory.' },
          { type: 'blank', blankId: 'b8' },
          { type: 'text', value: '());' },
        ],
      },
      {
        lineNumber: 23,
        parts: [
          { type: 'text', value: '        if (!transactionHistory.' },
          { type: 'blank', blankId: 'b9' },
          { type: 'text', value: '()) {' },
        ],
      },
      {
        lineNumber: 24,
        parts: [
          { type: 'text', value: '            System.out.println("History size: " + transactionHistory.' },
          { type: 'blank', blankId: 'b10' },
          { type: 'text', value: '());' },
        ],
      },
      { lineNumber: 25, parts: [{ type: 'text', value: '        }' }] },
      { lineNumber: 26, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 27, parts: [{ type: 'text', value: '}' }] },
    ],
    expectedOutput: [
      'Initial Queue: [Ayub, Reno, Budi]',
      'Serving customer: Ayub',
      'Queue after serving: [Reno, Budi]',
      'Next customer to serve: Reno',
      'Undo last transaction: Ticket-Transaction-3',
      'History after undo: [Ticket-Transaction-1, Ticket-Transaction-2]',
      'Current top: Ticket-Transaction-2',
      'History size: 2',
      '',
      'Process finished with exit code 0',
    ],
  },
  challenge: {
    title: 'Demo Modul 3: Food Ordering System — Integrasi activeOrders, Queue FIFO & Stack Undo',
    projectName: 'Proyek Food Ordering System (Modul 3)',
    scenario:
      'Integrasikan Queue dan Stack ke dalam OrderManager dari Modul 2! Setiap pesanan baru disimpan ke ArrayList<FoodOrder> activeOrders sekaligus masuk ke Queue<FoodOrder> orderQueue. Saat pesanan diproses (processNextOrder), keluarkan dari Queue, hapus dari activeOrders, dan catat ke Stack<FoodOrder> transactionHistory. Saat Undo dijalankan (undoLastTransaction), keluarkan dari Stack lalu kembalikan ke activeOrders maupun orderQueue!',
    requirements: [
      'Kelola tiga koleksi terintegrasi: ArrayList<FoodOrder> activeOrders, Queue<FoodOrder> orderQueue (LinkedList), dan Stack<FoodOrder> transactionHistory.',
      'Method addOrder(FoodOrder order) menambahkan pesanan ke activeOrders sekaligus ke orderQueue.',
      'Method processNextOrder() mengambil pesanan terdepan memakai poll(), menghapusnya dari activeOrders, dan menyimpannya ke transactionHistory memakai push().',
      'Method undoLastTransaction() mengambil transaksi terakhir memakai pop() lalu mengembalikannya ke activeOrders dan orderQueue.',
      'Sediakan method displayQueue() dan displayHistory() untuk memantau status antrean serta riwayat.',
    ],
    starterCode: `import java.util.ArrayList;
import java.util.LinkedList;
import java.util.Queue;
import java.util.Stack;

public class OrderProcessorM3 {
    static class FoodOrder {
        String orderCode;
        String customerName;
        FoodOrder(String orderCode, String customerName) {
            this.orderCode = orderCode;
            this.customerName = customerName;
        }
        @Override
        public String toString() { return orderCode + "(" + customerName + ")"; }
    }

    private ArrayList<FoodOrder> activeOrders = new ArrayList<>();
    // TODO 1: Deklarasikan Queue<FoodOrder> orderQueue dan Stack<FoodOrder> transactionHistory

    public void addOrder(FoodOrder order) {
        // TODO 2: Tambahkan ke activeOrders dan masukkan ke orderQueue
    }

    public void processNextOrder() {
        // TODO 3: poll() dari orderQueue, hapus dari activeOrders, lalu push() ke transactionHistory
    }

    public void undoLastTransaction() {
        // TODO 4: pop() dari transactionHistory, lalu kembalikan ke activeOrders dan orderQueue
    }

    public void displayQueue() {
        // TODO 5: Tampilkan isi antrean saat ini
    }

    public void displayHistory() {
        // TODO 6: Tampilkan isi riwayat transaksi selesai
    }

    public static void main(String[] args) {
        OrderProcessorM3 manager = new OrderProcessorM3();
        manager.addOrder(new FoodOrder("ORD-01", "Ibrahim"));
        manager.addOrder(new FoodOrder("ORD-02", "Nero"));
        manager.displayQueue();
        manager.processNextOrder();
        manager.displayHistory();
        manager.undoLastTransaction();
        manager.displayQueue();
    }
}`,
    solutionCode: `import java.util.ArrayList;
import java.util.LinkedList;
import java.util.Queue;
import java.util.Stack;

public class OrderProcessorM3 {
    static class FoodOrder {
        String orderCode;
        String customerName;
        FoodOrder(String orderCode, String customerName) {
            this.orderCode = orderCode;
            this.customerName = customerName;
        }
        @Override
        public String toString() { return orderCode + "(" + customerName + ")"; }
    }

    private ArrayList<FoodOrder> activeOrders = new ArrayList<>();
    private Queue<FoodOrder> orderQueue = new LinkedList<>();
    private Stack<FoodOrder> transactionHistory = new Stack<>();

    public void addOrder(FoodOrder order) {
        activeOrders.add(order);
        orderQueue.offer(order);
        System.out.println("Pesanan masuk: " + order);
    }

    public void processNextOrder() {
        FoodOrder next = orderQueue.poll();
        if (next != null) {
            activeOrders.remove(next);
            transactionHistory.push(next);
            System.out.println("Memproses pesanan: " + next);
        }
    }

    public void undoLastTransaction() {
        if (!transactionHistory.isEmpty()) {
            FoodOrder undone = transactionHistory.pop();
            activeOrders.add(undone);
            orderQueue.offer(undone);
            System.out.println("Undo berhasil -> dikembalikan ke activeOrders & Queue: " + undone);
        }
    }

    public void displayQueue() {
        System.out.println("Queue Antrean (" + orderQueue.size() + ") | Active (" + activeOrders.size() + "): " + orderQueue);
    }

    public void displayHistory() {
        System.out.println("Stack Riwayat (" + transactionHistory.size() + "): " + transactionHistory);
    }

    public static void main(String[] args) {
        OrderProcessorM3 manager = new OrderProcessorM3();
        manager.addOrder(new FoodOrder("ORD-01", "Ibrahim"));
        manager.addOrder(new FoodOrder("ORD-02", "Nero"));
        manager.displayQueue();
        manager.processNextOrder();
        manager.displayHistory();
        manager.undoLastTransaction();
        manager.displayQueue();
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Mendeklarasikan ArrayList activeOrders, Queue LinkedList, dan Stack transactionHistory',
        anyPatterns: ['ArrayList\\s*<[\\s\\S]*Queue\\s*<[^>]+>[^;]*new\\s+LinkedList[\\s\\S]*Stack\\s*<[^>]+>[^;]*new\\s+Stack'],
      },
      {
        id: 'r2',
        label: 'Menyinkronkan processNextOrder(): poll() dari Queue, remove() dari activeOrders, dan push() ke Stack',
        anyPatterns: ['\\.poll\\(\\)[\\s\\S]*activeOrders\\.remove[\\s\\S]*\\.push\\('],
      },
      {
        id: 'r3',
        label: 'Menyinkronkan undoLastTransaction(): pop() dari Stack lalu mengembalikan ke activeOrders & orderQueue',
        anyPatterns: ['\\.pop\\(\\)[\\s\\S]*activeOrders\\.add\\([\\s\\S]*(\\.offer\\(|\\.add\\()'],
      },
      {
        id: 'r4',
        label: 'Menyediakan method displayQueue() dan displayHistory()',
        anyPatterns: ['displayQueue\\s*\\([\\s\\S]*displayHistory\\s*\\(|displayHistory\\s*\\([\\s\\S]*displayQueue\\s*\\('],
      },
    ],
    expectedOutput: [
      'Pesanan masuk: ORD-01(Ibrahim)',
      'Pesanan masuk: ORD-02(Nero)',
      'Queue Antrean (2) | Active (2): [ORD-01(Ibrahim), ORD-02(Nero)]',
      'Memproses pesanan: ORD-01(Ibrahim)',
      'Stack Riwayat (1): [ORD-01(Ibrahim)]',
      'Undo berhasil -> dikembalikan ke activeOrders & Queue: ORD-01(Ibrahim)',
      'Queue Antrean (2) | Active (2): [ORD-02(Nero), ORD-01(Ibrahim)]',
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
        'poll() mengembalikan null secara aman, sedangkan remove() melempar NoSuchElementException',
        'poll() menghapus elemen belakang, sedangkan remove() menghapus elemen depan',
        'poll() hanya melihat elemen tanpa menghapus, sedangkan remove() menghapusnya',
        'Keduanya memiliki perilaku yang persis sama saat Queue kosong',
      ],
      correctIndex: 0,
      explanation:
        'Pada Java Queue Interface, poll() mengembalikan null jika Queue kosong, sedangkan remove() melempar NoSuchElementException.',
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
        'Karena indeks array dimulai dari 0, nilai top = -1 menunjukkan belum ada elemen di dalam Stack. Saat push pertama (data[++top]), elemen diletakkan tepat di indeks 0.',
    },
    {
      id: 'm3-q4',
      question: 'Pada Queue manual berbasis LinkedList dengan referensi head dan tail, operasi enqueue dan dequeue masing-masing terjadi di:',
      options: [
        'Enqueue di head, Dequeue di tail',
        'Enqueue di tail (REAR), Dequeue di head (FRONT)',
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
        'Dalam studi kasus Food Order Processing System, mengapa saat Undo dilakukan pesanan yang di-pop dari Stack harus dikembalikan ke activeOrders dan orderQueue?',
      options: [
        'Agar pesanan terhapus permanen dari memori',
        'Agar pesanan yang dibatalkan status selesainya kembali tercatat aktif dan dijadwalkan ulang untuk diproses dapur',
        'Karena Stack tidak bisa menyimpan objek FoodOrder',
        'Agar kompleksitas program berubah menjadi O(n²)',
      ],
      correctIndex: 1,
      explanation:
        'Ketika pesanan diproses, ia keluar dari antrean dan daftar pesanan aktif menuju riwayat selesai. Membatalkan transaksi tersebut berarti memulihkan statusnya sebagai pesanan aktif yang kembali mengantre.',
    },
  ],
};
