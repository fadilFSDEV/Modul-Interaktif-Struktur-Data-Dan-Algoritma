import type { ModuleDefinition } from '../../types';

export const strukturDataModul2: ModuleDefinition = {
  labId: 'struktur-data',
  id: 2,
  code: 'Modul 02',
  title: 'ArrayList & LinkedList',
  shortTitle: 'List & Pointer',
  subtitle: 'Memori Kontigu, Auto-Resizing, 6 Komponen LinkedList, dan Implementasi Manual Node',
  keywords: ['ArrayList', 'Auto-Resizing', 'LinkedList', 'Node & Pointer', 'Head & Tail'],
  learningGoal:
    'Membandingkan arsitektur memori ArrayList (array dinamis berindeks dengan auto-resizing) dan LinkedList (rantai node terhubung pointer), menguasai metode Java Collections, serta membangun Singly Linked List manual.',
  concepts: [
    {
      title: 'Auto-Resizing & Shifting pada ArrayList',
      summary:
        'ArrayList menyimpan elemen berurutan dalam blok memori kontigu sehingga get(i) berjalan instan O(1). Saat kapasitas penuh, array baru yang lebih besar dibuat otomatis. Penyisipan/penghapusan di tengah memicu pergeseran elemen (shifting) O(n).',
      analogy:
        'Seperti kotak mainan elastis dan deretan kursi bioskop: mencari kursi nomor 5 langsung ketemu, tetapi menyisipkan penonton di kursi pertama memaksa seluruh barisan bergeser.',
    },
    {
      title: '6 Komponen Dasar LinkedList',
      summary:
        'Tersusun atas Node, Data, Next & Previous Point, Pointer penghubung, Head (awal), dan Tail (akhir). Penambahan/penghapusan di ujung cukup membelokkan pointer dalam O(1) tanpa menggeser elemen lain.',
      analogy:
        'Rangkaian gerbong kereta api: menambah gerbong prioritas di paling depan cukup mengaitkan sambungan baru ke kepala rangkaian tanpa memindahkan penumpang di gerbong belakang.',
    },
    {
      title: '4 Variasi LinkedList',
      summary:
        'Singly (maju satu arah, tail.next = null), Doubly (punya prev & next untuk dua arah), Singly Circular (tail.next menunjuk kembali ke head), dan Doubly Circular (lingkaran penuh dua arah).',
      analogy:
        'Dari rute kereta satu arah (Singly) hingga pemutar musik maju-mundur yang berulang tanpa henti (Doubly Circular).',
    },
  ],
  lessonIntro: [
    {
      id: 'sd2-arraylist',
      title: 'ArrayList: Array Dinamis, Konstruktor & Manajemen Memori',
      paragraphs: [
        'Array tradisional di Java memiliki ukuran kaku yang tidak bisa diubah setelah dibuat (misalnya new String[5]). ArrayList mengatasi keterbatasan tersebut dengan membungkus array internal yang dapat membesar secara otomatis (Auto-Resizing) ketika kapasitasnya penuh: Java mengalokasikan array baru yang lebih besar, menyalin elemen lama, lalu menempatkan elemen baru.',
        'Karena seluruh elemen tetap disimpan bersebelahan secara berindeks (0, 1, 2, ...), akses baca get(index) dan ubah set(index, element) berjalan sangat cepat dalam waktu konstan O(1). Sebaliknya, menyisipkan atau menghapus elemen pada indeks awal/tengah menuntut pergeseran (shifting) elemen di sebelah kanannya sebesar O(n).',
      ],
      analogy:
        'Bayangkan Kotak Mainan (Toy Box) yang ketika penuh otomatis diganti oleh sistem dengan kotak berukuran 1,5 kali lebih besar tanpa Anda perlu memindahkan mainan satu per satu secara manual.',
      codeExample: {
        title: 'Tiga Konstruktor ArrayList & Studi Kasus Pembeli Tiket Kereta',
        code: `import java.util.ArrayList;
import java.util.List;

public class TrainSeatBuyers {
    public static void main(String[] args) {
        // 1. Konstruktor kosong (kapasitas awal default = 10)
        ArrayList<String> buyers = new ArrayList<>();

        // 2. Konstruktor dengan kapasitas awal khusus (mengurangi frekuensi resizing)
        ArrayList<String> reservedSeats = new ArrayList<>(20);

        buyers.add("Andi - Kursi 1A");
        buyers.add("Budi - Kursi 1B");
        buyers.add(0, "Citra VIP - Kursi Prioritas"); // Menggeser Andi & Budi ke kanan

        // 3. Konstruktor dari koleksi lain (menyalin isi koleksi awal)
        ArrayList<String> manifestCopy = new ArrayList<>(List.copyOf(buyers));

        System.out.println("Daftar Pembeli : " + buyers);
        System.out.println("Salinan Manifes: " + manifestCopy.size() + " penumpang");
        System.out.println("Kapasitas Siap : " + reservedSeats.isEmpty());
    }
}`,
      },
      table: {
        caption: 'Perbandingan Array Tradisional vs ArrayList di Java',
        headers: ['Aspek', 'Array Tradisional', 'ArrayList'],
        rows: [
          ['Ukuran (Size)', 'Tetap / Fixed sejak instansiasi', 'Dinamis (membesar sesuai kebutuhan)'],
          ['Tipe Data', 'Primitif (int, double) & Objek', 'Hanya Objek (gunakan Wrapper Class Integer, Long, dll.)'],
          ['Dukungan Generics', 'Tidak mendukung type parameter', 'Mendukung Generics penuh (Type-Safe)'],
          ['Method Bawaan', 'Sangat terbatas (properti .length)', 'Lengkap (add, get, set, remove, size, isEmpty, clear)'],
          ['Penanganan Memori', 'Manual dengan kapasitas tetap', 'Otomatis melalui mekanisme Auto-Resizing'],
        ],
      },
    },
    {
      id: 'sd2-arraylist-methods',
      title: 'Delapan Method Utama ArrayList & Analogi Rak Buku',
      paragraphs: [
        'Java menyediakan delapan operasi dasar pada class ArrayList<E> yang paling sering digunakan saat mengelola daftar data berurutan dalam aplikasi sehari-hari:',
      ],
      table: {
        caption: '8 Operasi Inti ArrayList Beserta Kompleksitas & Analogi Rak Buku',
        headers: ['Method', 'Fungsi', 'Kompleksitas', 'Analogi Rak Buku'],
        rows: [
          ['add(element)', 'Menambah elemen di ujung akhir list', 'O(1) amortized', 'Menaruh buku baru di ujung kanan rak yang kosong'],
          ['add(index, element)', 'Menyisipkan elemen pada indeks tertentu', 'O(n) shifting', 'Menyelipkan buku di urutan ke-2 lalu menggeser buku lainnya ke kanan'],
          ['get(index)', 'Mengambil elemen pada posisi indeks', 'O(1)', 'Langsung mengambil buku pada slot nomor 4'],
          ['set(index, element)', 'Mengganti elemen pada indeks tertentu', 'O(1)', 'Menukar buku di slot nomor 4 dengan edisi revisi'],
          ['remove(index / obj)', 'Menghapus elemen & merapatkan celah kosong', 'O(n) shifting', 'Mengambil satu buku lalu menggeser buku di kanannya agar rapat'],
          ['size()', 'Mengembalikan jumlah elemen yang tersimpan', 'O(1)', 'Melihat angka penghitung total buku di rak'],
          ['isEmpty()', 'Mengecek apakah list kosong (true/false)', 'O(1)', 'Memeriksa apakah rak buku benar-benar kosong'],
          ['clear()', 'Menghapus seluruh elemen sekaligus', 'O(n)', 'Mengosongkan seluruh isi rak buku dalam satu waktu'],
        ],
      },
    },
    {
      id: 'sd2-linkedlist',
      title: 'LinkedList: 6 Komponen Dasar & Implementasi Manual 8 Operasi',
      paragraphs: [
        'Berbeda dari ArrayList yang menempati satu blok memori bersebelahan, LinkedList menyimpan data dalam objek-objek Node yang tersebar di memori dan saling terhubung melalui referensi alamat (pointer).',
        'Memahami implementasi manual LinkedList sangat penting agar kita mengerti bagaimana manipulasi pointer head, tail, dan current.next bekerja di balik layar sebelum memakai java.util.LinkedList.',
      ],
      bullets: [
        'Node: Unit wadah dasar yang membungkus data beserta referensi ke node tetangganya.',
        'Data: Nilai atau muatan informasi yang disimpan di dalam sebuah Node (mis. nama penumpang atau objek OrderItem).',
        'Next & Previous Point: Atribut referensi di dalam node yang menyimpan posisi node berikutnya (next) atau sebelumnya (prev pada Doubly Linked List).',
        'Pointer: Tautan memori aktif yang menghubungkan satu Node ke Node lain hingga membentuk rantai.',
        'Head: Pointer penanda node paling depan (pertama); jika Head bernilai null berarti LinkedList kosong.',
        'Tail: Pointer penanda node paling belakang (terakhir); pada list linear non-circular, tail.next selalu bernilai null.',
      ],
      codeExample: {
        title: 'Implementasi Lengkap Singly Linked List Manual (8 Operasi Penumpang Kereta)',
        code: `public class TrainPassengerList {
    static class Node {
        String name;
        Node next;
        Node(String name) { this.name = name; this.next = null; }
    }

    private Node head = null;
    private Node tail = null;

    // 1. Tambah penumpang prioritas di HEAD — O(1)
    public void addPriorityPassenger(String name) {
        Node newNode = new Node(name);
        if (head == null) {
            head = tail = newNode;
        } else {
            newNode.next = head;
            head = newNode;
        }
    }

    // 2. Tambah penumpang reguler di TAIL — O(1)
    public void addNormalPassenger(String name) {
        Node newNode = new Node(name);
        if (tail == null) {
            head = tail = newNode;
        } else {
            tail.next = newNode;
            tail = newNode;
        }
    }

    // 3. Sisipkan penumpang tepat setelah target tertentu — O(n)
    public boolean addAfter(String targetName, String newName) {
        Node current = head;
        while (current != null) {
            if (current.name.equals(targetName)) {
                Node newNode = new Node(newName);
                newNode.next = current.next;
                current.next = newNode;
                if (current == tail) tail = newNode;
                return true;
            }
            current = current.next;
        }
        return false;
    }

    // 4. Hapus penumpang berdasarkan nama — O(n)
    public boolean removePassenger(String name) {
        if (head == null) return false;
        if (head.name.equals(name)) {
            head = head.next;
            if (head == null) tail = null;
            return true;
        }
        Node prev = head;
        Node current = head.next;
        while (current != null) {
            if (current.name.equals(name)) {
                prev.next = current.next;
                if (current == tail) tail = prev;
                return true;
            }
            prev = current;
            current = current.next;
        }
        return false;
    }

    // 5. Cari penumpang — O(n)
    public boolean searchPassenger(String name) {
        Node current = head;
        while (current != null) {
            if (current.name.equals(name)) return true;
            current = current.next;
        }
        return false;
    }

    // 6. Perbarui nama penumpang — O(n)
    public boolean updatePassenger(String oldName, String newName) {
        Node current = head;
        while (current != null) {
            if (current.name.equals(oldName)) {
                current.name = newName;
                return true;
            }
            current = current.next;
        }
        return false;
    }

    // 7. Hitung total penumpang — O(n)
    public int countPassengers() {
        int count = 0;
        for (Node cur = head; cur != null; cur = cur.next) count++;
        return count;
    }

    // 8. Tampilkan seluruh rangkaian antrean — O(n)
    public void displayQueue() {
        Node current = head;
        while (current != null) {
            System.out.print(current.name + " -> ");
            current = current.next;
        }
        System.out.println("null");
    }
}`,
        caption:
          'Perhatikan bagaimana setiap perubahan di ujung depan atau belakang selalu menjaga konsistensi referensi head dan tail.',
      },
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Memori ArrayList vs Rantai Node LinkedList',
    description:
      'Amati perbedaan nyata saat menyisipkan data di posisi awal/tengah antara ArrayList (memicu shifting & auto-resizing kapasitas) dan LinkedList (memperbarui referensi pointer HEAD/TAIL).',
    tasks: [
      'Pada mode ArrayList, sisipkan elemen di indeks 0 dan amati pergeseran indeks seluruh elemen sesudahnya.',
      'Tambahkan elemen hingga melewati kapasitas awal untuk menyaksikan proses Auto-Resizing.',
      'Beralih ke mode LinkedList, lalu bandingkan Singly, Doubly, dan Circular LinkedList saat menambah atau melepas node.',
    ],
  },
  lessonDeepDive: [
    {
      id: 'sd2-variants',
      title: 'Empat Jenis LinkedList & Panduan Pemilihan Struktur Data',
      paragraphs: [
        'Java Collections menyediakan java.util.LinkedList yang secara internal diimplementasikan sebagai Doubly Linked List sehingga operasi di kedua ujung (addFirst, addLast, getFirst, getLast, removeFirst, removeLast) semuanya berjalan dalam waktu konstan O(1).',
        'Secara umum dalam ilmu struktur data, terdapat empat variasi LinkedList sesuai arah navigasi dan sambungan ujungnya:',
      ],
      bullets: [
        'Singly Linked List: Setiap node hanya memiliki satu pointer next ke depan; node terakhir menunjuk ke null. Paling hemat memori pointer.',
        'Doubly Linked List: Setiap node memiliki pointer prev dan next sehingga dapat ditelusuri maju maupun mundur (dipakai oleh java.util.LinkedList dan fitur riwayat browser).',
        'Singly Circular Linked List: Pointer next milik Tail menunjuk kembali ke Head membentuk lingkaran searah (cocok untuk penjadwalan giliran Round-Robin).',
        'Doubly Circular Linked List: Memiliki prev dan next di mana Tail.next menunjuk ke Head dan Head.prev menunjuk ke Tail (ideal untuk navigasi playlist lagu berulang bolak-balik).',
      ],
      table: {
        caption: 'Perbandingan Kompleksitas Waktu Operasi ArrayList vs LinkedList (Doubly)',
        headers: ['Operasi', 'ArrayList', 'LinkedList', 'Penjelasan Teknis'],
        rows: [
          ['get(index) / set(index, e)', 'O(1)', 'O(n)', 'ArrayList melompat langsung ke alamat indeks; LinkedList harus menelusuri node'],
          ['addFirst(e) / add(0, e)', 'O(n)', 'O(1)', 'ArrayList menggeser seluruh elemen; LinkedList cukup memperbarui pointer Head'],
          ['addLast(e) / add(e)', 'O(1) amortized', 'O(1)', 'Keduanya cepat (ArrayList sesekali resizing, LinkedList langsung lewat Tail)'],
          ['removeFirst() / remove(0)', 'O(n)', 'O(1)', 'LinkedList melepas Head dalam waktu konstan tanpa shifting'],
        ],
      },
      prosCons: {
        title: 'Kapan Memilih ArrayList vs LinkedList?',
        pros: [
          'Gunakan ArrayList bila aplikasi dominan membaca data acak berdasarkan indeks (random access) dan jarang menyisipkan data di depan.',
          'Gunakan LinkedList bila aplikasi sering menyisipkan atau menghapus item secara dinamis di ujung depan/belakang seperti antrean dan daftar item aktif.',
        ],
        cons: [
          'ArrayList mahal O(n) untuk operasi insert/remove berulang di bagian awal pada koleksi besar.',
          'LinkedList membutuhkan memori tambahan di setiap Node untuk menyimpan pointer prev/next dan buruk untuk pencarian indeks acak.',
        ],
      },
    },
  ],
  codelab: {
    title: 'Codelab 2: ArrayAndLinked (Operasi Lengkap)',
    fileName: 'ArrayAndLinked.java',
    context:
      'Lengkapi seluruh tahapan eksperimen ArrayList (tiket kereta: add, get, sisip prioritas, set, remove, size, isEmpty, clear) dan LinkedList (antrean pesawat: addFirst, addLast, getFirst, getLast, removeFirst) sesuai Codelab Modul 2.',
    instructions:
      'Isi 12 bagian rumpang pada konstruktor dan pemanggilan method ArrayList serta LinkedList di bawah ini, lalu klik Periksa & Jalankan.',
    blanks: {
      b1: {
        id: 'b1',
        acceptedAnswers: ['ArrayList', 'ArrayList<String>'],
        placeholder: 'Class',
        hint: 'Nama class koleksi berbasis array dinamis di java.util.',
        widthCh: 11,
      },
      b2: {
        id: 'b2',
        acceptedAnswers: ['add'],
        placeholder: 'method',
        hint: 'Method untuk menambahkan elemen baru ke bagian akhir ArrayList.',
        widthCh: 6,
      },
      b3: {
        id: 'b3',
        acceptedAnswers: ['get'],
        placeholder: 'method',
        hint: 'Method untuk membaca elemen pada indeks ke-0.',
        widthCh: 6,
      },
      b4: {
        id: 'b4',
        acceptedAnswers: ['set'],
        placeholder: 'method',
        hint: 'Method untuk memperbarui nilai elemen pada indeks tertentu.',
        widthCh: 6,
      },
      b5: {
        id: 'b5',
        acceptedAnswers: ['remove'],
        placeholder: 'method',
        hint: 'Method untuk menghapus objek tiket "T002" dari ArrayList.',
        widthCh: 8,
      },
      b6: {
        id: 'b6',
        acceptedAnswers: ['size'],
        placeholder: 'method',
        hint: 'Method untuk mengetahui jumlah elemen di dalam ArrayList.',
        widthCh: 6,
      },
      b7: {
        id: 'b7',
        acceptedAnswers: ['clear'],
        placeholder: 'method',
        hint: 'Method untuk mengosongkan seluruh isi ArrayList sekaligus.',
        widthCh: 7,
      },
      b8: {
        id: 'b8',
        acceptedAnswers: ['LinkedList', 'LinkedList<String>'],
        placeholder: 'Class',
        hint: 'Nama class koleksi berbasis rantai node di java.util.',
        widthCh: 12,
      },
      b9: {
        id: 'b9',
        acceptedAnswers: ['addFirst'],
        placeholder: 'method',
        hint: 'Method LinkedList untuk menyisipkan penerbangan prioritas tepat di HEAD.',
        widthCh: 10,
      },
      b10: {
        id: 'b10',
        acceptedAnswers: ['addLast'],
        placeholder: 'method',
        hint: 'Method LinkedList untuk menambahkan penerbangan baru tepat di TAIL.',
        widthCh: 9,
      },
      b11: {
        id: 'b11',
        acceptedAnswers: ['getLast'],
        placeholder: 'method',
        hint: 'Method LinkedList untuk memeriksa elemen paling belakang (TAIL).',
        widthCh: 9,
      },
      b12: {
        id: 'b12',
        acceptedAnswers: ['removeFirst'],
        placeholder: 'method',
        hint: 'Method LinkedList untuk menghapus elemen pertama (HEAD) setelah dilayani.',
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
          { type: 'text', value: '("T001"); tickets.add("T002"); tickets.add("T003"); tickets.add("T004");' },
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
      { lineNumber: 9, parts: [{ type: 'text', value: '        tickets.add(0, "T000-PRIORITY");' }] },
      {
        lineNumber: 10,
        parts: [
          { type: 'text', value: '        tickets.' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '(1, "T001-UPDATED");' },
        ],
      },
      {
        lineNumber: 11,
        parts: [
          { type: 'text', value: '        tickets.' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '("T002");' },
        ],
      },
      {
        lineNumber: 12,
        parts: [
          { type: 'text', value: '        System.out.println("Tickets (" + tickets.' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: '() + "): " + tickets);' },
        ],
      },
      {
        lineNumber: 13,
        parts: [
          { type: 'text', value: '        tickets.' },
          { type: 'blank', blankId: 'b7' },
          { type: 'text', value: '();' },
        ],
      },
      { lineNumber: 14, parts: [{ type: 'text', value: '        System.out.println("ArrayList empty after clear? " + tickets.isEmpty());' }] },
      { lineNumber: 15, parts: [{ type: 'text', value: '' }] },
      {
        lineNumber: 16,
        parts: [
          { type: 'text', value: '        LinkedList<String> queue = new ' },
          { type: 'blank', blankId: 'b8' },
          { type: 'text', value: '<>();' },
        ],
      },
      { lineNumber: 17, parts: [{ type: 'text', value: '        queue.add("GA031"); queue.add("GA037"); queue.add("GA042");' }] },
      {
        lineNumber: 18,
        parts: [
          { type: 'text', value: '        queue.' },
          { type: 'blank', blankId: 'b9' },
          { type: 'text', value: '("GA045-PRIORITY");' },
        ],
      },
      {
        lineNumber: 19,
        parts: [
          { type: 'text', value: '        queue.' },
          { type: 'blank', blankId: 'b10' },
          { type: 'text', value: '("GA048");' },
        ],
      },
      {
        lineNumber: 20,
        parts: [
          { type: 'text', value: '        System.out.println("HEAD: " + queue.getFirst() + " | TAIL: " + queue.' },
          { type: 'blank', blankId: 'b11' },
          { type: 'text', value: '());' },
        ],
      },
      {
        lineNumber: 21,
        parts: [
          { type: 'text', value: '        queue.' },
          { type: 'blank', blankId: 'b12' },
          { type: 'text', value: '();' },
        ],
      },
      { lineNumber: 22, parts: [{ type: 'text', value: '        System.out.println("Queue (" + queue.size() + "): " + queue);' }] },
      { lineNumber: 23, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 24, parts: [{ type: 'text', value: '}' }] },
    ],
    expectedOutput: [
      'First ticket: T001',
      'Tickets (4): [T000-PRIORITY, T001-UPDATED, T003, T004]',
      'ArrayList empty after clear? true',
      'HEAD: GA045-PRIORITY | TAIL: GA048',
      'Queue (4): [GA031, GA037, GA042, GA048]',
      '',
      'Process finished with exit code 0',
    ],
  },
  challenge: {
    title: 'Demo Modul 2: Food Ordering System — OrderItem, LinkedList Item & OrderManager',
    projectName: 'Proyek Food Ordering System (Modul 2)',
    scenario:
      'Lanjutkan proyek Food Ordering System dari Modul 1! Pertahankan enum FoodCategory serta Customer<T> (dengan Customer<Long> & Customer<String>). Kini setiap FoodOrder menyimpan banyak OrderItem menggunakan LinkedList<OrderItem>, sedangkan seluruh pesanan aktif dikelola oleh OrderManager menggunakan ArrayList<FoodOrder> lengkap dengan fitur tambah, tampilkan, cari berdasarkan kode, dan hapus berdasarkan kode.',
    requirements: [
      'Pertahankan enum FoodCategory (FOOD, BEVERAGE, DESSERT) dan class generik Customer<T>.',
      'Buat class OrderItem yang menyimpan menuName (String), category (FoodCategory), dan quantity (int).',
      'Buat class FoodOrder (orderCode, Customer<?> customer, LinkedList<OrderItem> items) beserta method addItem(OrderItem item).',
      'Buat class OrderManager dengan ArrayList<FoodOrder> activeOrders serta 4 method: addOrder, displayAllOrders, findOrderByCode (search), dan removeOrderByCode.',
      'Uji di method main dengan membuat pesanan untuk Customer<Long> dan Customer<String>, mencari kode pesanan, serta menghapus pesanan.',
    ],
    starterCode: `import java.util.ArrayList;
import java.util.LinkedList;

public class OrderSystemM2 {
    enum FoodCategory { FOOD, BEVERAGE, DESSERT }

    static class Customer<T> {
        String name;
        T customerId;
        Customer(String name, T customerId) { this.name = name; this.customerId = customerId; }
    }

    static class OrderItem {
        String menuName;
        FoodCategory category;
        int quantity;
        // TODO: Lengkapi konstruktor OrderItem
    }

    static class FoodOrder {
        String orderCode;
        Customer<?> customer;
        // TODO: Deklarasikan LinkedList<OrderItem> items dan method addItem(OrderItem item)
    }

    static class OrderManager {
        // TODO: Gunakan ArrayList<FoodOrder> activeOrders
        // Implementasikan addOrder, displayAllOrders, findOrderByCode, dan removeOrderByCode
    }

    public static void main(String[] args) {
        // TODO: Uji tambah pesanan multi-item, pencarian kode pesanan, dan penghapusan pesanan
    }
}`,
    solutionCode: `import java.util.ArrayList;
import java.util.LinkedList;

public class OrderSystemM2 {
    enum FoodCategory { FOOD, BEVERAGE, DESSERT }

    static class Customer<T> {
        String name;
        T customerId;
        Customer(String name, T customerId) {
            this.name = name;
            this.customerId = customerId;
        }
    }

    static class OrderItem {
        String menuName;
        FoodCategory category;
        int quantity;

        OrderItem(String menuName, FoodCategory category, int quantity) {
            this.menuName = menuName;
            this.category = category;
            this.quantity = quantity;
        }
    }

    static class FoodOrder {
        String orderCode;
        Customer<?> customer;
        LinkedList<OrderItem> items = new LinkedList<>();

        FoodOrder(String orderCode, Customer<?> customer) {
            this.orderCode = orderCode;
            this.customer = customer;
        }

        public void addItem(OrderItem item) {
            items.add(item);
        }
    }

    static class OrderManager {
        private ArrayList<FoodOrder> activeOrders = new ArrayList<>();

        public void addOrder(FoodOrder order) {
            activeOrders.add(order);
        }

        public FoodOrder findOrderByCode(String code) {
            for (FoodOrder order : activeOrders) {
                if (order.orderCode.equalsIgnoreCase(code)) {
                    return order;
                }
            }
            return null;
        }

        public boolean removeOrderByCode(String code) {
            return activeOrders.removeIf(o -> o.orderCode.equalsIgnoreCase(code));
        }

        public void displayAllOrders() {
            System.out.println("=== ACTIVE ORDERS (" + activeOrders.size() + ") ===");
            for (FoodOrder order : activeOrders) {
                System.out.println(order.orderCode + " | Customer: " + order.customer.name
                        + " (" + order.customer.customerId + ")");
                for (OrderItem item : order.items) {
                    System.out.println("  - " + item.menuName + " [" + item.category + "] x" + item.quantity);
                }
            }
        }
    }

    public static void main(String[] args) {
        OrderManager manager = new OrderManager();
        Customer<Long> c1 = new Customer<>("Ibrahim", 20260012L);
        Customer<String> c2 = new Customer<>("Nero", "VIP-001");

        FoodOrder o1 = new FoodOrder("ORD-01", c1);
        o1.addItem(new OrderItem("Ayam Krispi Bakar", FoodCategory.FOOD, 2));
        o1.addItem(new OrderItem("Es Teh Lemon", FoodCategory.BEVERAGE, 2));

        FoodOrder o2 = new FoodOrder("ORD-02", c2);
        o2.addItem(new OrderItem("Puding Cokelat", FoodCategory.DESSERT, 1));

        manager.addOrder(o1);
        manager.addOrder(o2);
        manager.displayAllOrders();

        FoodOrder found = manager.findOrderByCode("ORD-02");
        System.out.println("Search ORD-02: " + (found != null ? "Found for " + found.customer.name : "Not Found"));

        manager.removeOrderByCode("ORD-01");
        System.out.println("After removing ORD-01 -> Remaining: " + manager.activeOrders.size());
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Menyertakan FoodCategory pada OrderItem dan Customer<?> pada FoodOrder',
        anyPatterns: ['class\\s+OrderItem[\\s\\S]*FoodCategory[\\s\\S]*class\\s+FoodOrder[\\s\\S]*Customer\\s*<'],
      },
      {
        id: 'r2',
        label: 'Menggunakan LinkedList<OrderItem> untuk daftar menu dalam FoodOrder',
        anyPatterns: ['LinkedList\\s*<\\s*OrderItem\\s*>'],
      },
      {
        id: 'r3',
        label: 'Menggunakan ArrayList<FoodOrder> di dalam OrderManager',
        anyPatterns: ['ArrayList\\s*<\\s*FoodOrder\\s*>'],
      },
      {
        id: 'r4',
        label: 'Menyediakan fitur pencarian pesanan berdasarkan kode (findOrderByCode / search)',
        anyPatterns: ['(findOrder|searchOrder)\\w*\\s*\\(\\s*String'],
      },
      {
        id: 'r5',
        label: 'Menyediakan fitur hapus pesanan berdasarkan kode (removeOrderByCode / removeIf / remove)',
        anyPatterns: ['removeOrder\\w*|removeIf|\\.remove\\('],
      },
    ],
    expectedOutput: [
      '=== ACTIVE ORDERS (2) ===',
      'ORD-01 | Customer: Ibrahim (20260012)',
      '  - Ayam Krispi Bakar [FOOD] x2',
      '  - Es Teh Lemon [BEVERAGE] x2',
      'ORD-02 | Customer: Nero (VIP-001)',
      '  - Puding Cokelat [DESSERT] x1',
      'Search ORD-02: Found for Nero',
      'After removing ORD-01 -> Remaining: 1',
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
        'ArrayList mengelola memori secara otomatis (Auto-Resizing): ketika kapasitas internal penuh, ia mengalokasikan array baru yang lebih besar, menyalin data lama, lalu menempatkan elemen baru.',
    },
    {
      id: 'm2-q2',
      question: 'Mengapa operasi add(0, element) di awal ArrayList lebih lambat dibanding addFirst() pada LinkedList?',
      options: [
        'ArrayList harus menggeser (shift) seluruh elemen yang sudah ada satu posisi ke kanan',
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
        'Array berukuran tetap (fixed), sedangkan ArrayList dinamis (auto-resizing) dan mendukung Generics',
        'Array memiliki method built-in add() dan clear(), sedangkan ArrayList hanya punya properti .length',
        'ArrayList tidak memiliki indeks elemen',
      ],
      correctIndex: 1,
      explanation:
        'Array berukuran tetap dan dapat menyimpan primitif/objek dengan fitur minim (.length). ArrayList berukuran dinamis, mendukung Generics, hanya menyimpan objek (Wrapper), dan lengkap dengan method manipulasi.',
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
        'Pada LinkedList linear normal, node terakhir (TAIL) menandai akhir rantai dengan pointer next bernilai null.',
    },
  ],
};
