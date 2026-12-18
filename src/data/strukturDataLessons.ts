import type {
  CodingChallenge,
  LessonSection,
  ModuleId,
  SimulatorGuide,
} from '../types';

export interface ModuleLessonPack {
  lessonIntro: LessonSection[];
  simulatorGuide: SimulatorGuide;
  lessonDeepDive: LessonSection[];
  challenge: CodingChallenge;
}

export const STRUKTUR_DATA_LESSONS: Record<ModuleId, ModuleLessonPack> = {
  1: {
    lessonIntro: [
      {
        id: 'sd1-intro',
        title: '1. Mengapa Java Generics Dibutuhkan?',
        paragraphs: [
          'Sebelum Generics hadir di Java, programmer sering menggunakan kelas induk Object agar sebuah container (seperti kotak atau gerbong data) bisa menyimpan tipe data apa saja. Cara ini rentan memicu ClassCastException saat runtime karena kesalahan tipe data baru ketahuan ketika program sudah berjalan.',
          'Java Generics memungkinkan kita menulis satu cetak biru class atau method dengan parameter tipe (Type Parameter) seperti <T>. Compiler akan memeriksa kecocokan tipe sejak tahap kompilasi (Compile-Time Type Safety) sekaligus menghilangkan kebutuhan casting manual.',
        ],
        analogy:
          'Bayangkan pabrik gerbong kereta Gerbong<T>. Pabrik tidak perlu membangun cetakan terpisah untuk GerbongBeras, GerbongSapi, dan GerbongBatu—cukup satu desain generik, lalu tipe muatannya ditentukan saat gerbong digunakan.',
        table: {
          caption: 'Konvensi Penamaan Type Parameter Standar di Java',
          headers: ['Simbol', 'Kepanjangan', 'Penggunaan Umum'],
          rows: [
            ['T', 'Type', 'Tipe data umum pada Generic Class (mis. Box<T>, Customer<T>)'],
            ['E', 'Element', 'Elemen di dalam koleksi (mis. List<E>, Set<E>)'],
            ['K, V', 'Key, Value', 'Pasangan kunci dan nilai pada Map<K, V>'],
            ['N', 'Number', 'Khusus tipe angka (Integer, Double, Float)'],
          ],
        },
      },
      {
        id: 'sd1-syntax',
        title: '2. Deklarasi Generic Class & Generic Method',
        paragraphs: [
          'Pada Generic Class, parameter tipe ditulis setelah nama class. Sementara pada Generic Method, parameter tipe dideklarasikan tepat sebelum tipe return agar method dapat bekerja lintas tipe secara independen.',
        ],
        codeExample: {
          title: 'Contoh Generic Class & Generic Method di Java',
          code: `public class Wagon<T> {
    private T cargo;
    public void setCargo(T cargo) { this.cargo = cargo; }
    public T getCargo() { return cargo; }
}

// Generic Method: <E> ditulis sebelum tipe return (void)
public static <E> void printArray(E[] items) {
    for (E item : items) {
        System.out.println(item);
    }
}`,
          caption:
            'Tipe primitif seperti int atau double tidak dapat langsung dipakai di dalam <...>; gunakan Wrapper Class seperti Integer atau Double.',
        },
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Uji Type Safety, Wildcard & Enum',
      description:
        'Sebelum masuk ke Wildcard dan Enum lebih dalam, coba langsung bagaimana compiler Java menolak tipe yang salah pada Generic Class, membatasi akses tulis pada Wildcard <?>, dan memvalidasi konstanta Enum.',
      tasks: [
        'Coba masukkan nilai bertipe salah ke dalam kotak Generic dan amati Compile-Time Error.',
        'Uji inspeksi Wildcard <?>: perhatikan mengapa operasi baca (get) diizinkan namun tulis (set) ditolak.',
        'Bandingkan input String bebas vs Enum FoodCategory untuk melihat perlindungan dari salah ketik.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'sd1-wildcard',
        title: '3. Wildcard <?> dan Prinsip Get-and-Put',
        paragraphs: [
          'Terkadang sebuah method ingin membaca isi dari Wagon<String>, Wagon<Integer>, maupun Wagon<Double> sekaligus. Karena Wagon<String> bukanlah turunan dari Wagon<Object>, kita menggunakan Wildcard <?>.',
          'Sesuai prinsip Get-and-Put, parameter bertipe Wagon<?> bersifat read-only: kita aman memanggil getCargo() sebagai Object, tetapi compiler melarang pemanggilan setCargo(...) agar tidak terjadi korupsi tipe di dalam objek aslinya.',
        ],
        codeExample: {
          title: 'Inspeksi Aman Menggunakan Wildcard <?>',
          code: `public static void inspectWagon(Wagon<?> wagon) {
    System.out.println("Isi muatan: " + wagon.getCargo()); // Aman (Get)
    // wagon.setCargo("Batu"); -> COMPILE-TIME ERROR! (Put ditolak)
}`,
        },
      },
      {
        id: 'sd1-enum',
        title: '4. Enumerated Types (Enum) untuk Konstanta Terbatas',
        paragraphs: [
          'Enum (enum) digunakan untuk mendefinisikan sekumpulan konstanta tetap yang sudah pasti, seperti kategori makanan (FOOD, BEVERAGE, DESSERT) atau kelas tiket kereta.',
        ],
        prosCons: {
          title: 'Keunggulan Generics & Enum dalam Proyek Java',
          pros: [
            'Mendeteksi bug tipe data lebih awal saat kompilasi (Compile-Time Error).',
            'Menghilangkan casting manual yang rawan ClassCastException saat runtime.',
            'Kode jauh lebih ringkas dan reusable untuk berbagai tipe objek.',
          ],
          cons: [
            'Tidak mendukung tipe primitif secara langsung (harus memakai Wrapper Class seperti Integer).',
            'Type Erasure menghapus informasi tipe generik saat runtime sehingga tidak bisa menulis new T().',
          ],
        },
      },
    ],
    challenge: {
      title: 'Tantangan Proyek: Food Ordering System — Customer<T> & FoodCategory',
      projectName: 'Proyek Food Ordering System (Modul 1)',
      scenario:
        'Bangun fondasi awal Food Ordering System menggunakan Java Generics dan Enum. Pelanggan restoran dapat memiliki ID berupa angka (Long) maupun kode teks (String), sementara setiap pesanan memiliki kategori tetap menggunakan Enum FoodCategory.',
      requirements: [
        'Buat enum FoodCategory berisi konstanta FOOD, BEVERAGE, dan DESSERT.',
        'Buat class generik Customer<T> dengan field name (String) dan customerId (T) beserta constructor & getter.',
        'Buat method displayInfo() yang mencetak nama, ID pelanggan, serta tipe ID menggunakan getClass().getSimpleName().',
        'Di method main, instansiasi minimal satu Customer<Long> dan satu Customer<String>.',
      ],
      starterCode: `public class FoodOrderSystemM1 {
    // 1. Definisikan enum FoodCategory (FOOD, BEVERAGE, DESSERT)

    // 2. Buat static class Customer<T> dengan field name & customerId

    public static void main(String[] args) {
        // 3. Buat objek Customer<Long> dan Customer<String>, lalu tampilkan informasinya
    }
}`,
      solutionCode: `public class FoodOrderSystemM1 {
    enum FoodCategory {
        FOOD, BEVERAGE, DESSERT
    }

    static class Customer<T> {
        private String name;
        private T customerId;

        public Customer(String name, T customerId) {
            this.name = name;
            this.customerId = customerId;
        }

        public String getName() { return name; }
        public T getCustomerId() { return customerId; }

        public void displayInfo() {
            System.out.println("Customer Name : " + name);
            System.out.println("Customer ID   : " + customerId);
            System.out.println("ID Type       : " + customerId.getClass().getSimpleName());
        }
    }

    public static void main(String[] args) {
        Customer<Long> c1 = new Customer<>("Ibrahim", 12345678L);
        Customer<String> c2 = new Customer<>("Nero", "VIP-001");
        c1.displayInfo();
        System.out.println("Category      : " + FoodCategory.FOOD);
        c2.displayInfo();
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Mendefinisikan enum FoodCategory dengan FOOD, BEVERAGE, DESSERT',
          anyPatterns: ['enum\\s+FoodCategory[\\s\\S]*FOOD[\\s\\S]*BEVERAGE[\\s\\S]*DESSERT'],
        },
        {
          id: 'r2',
          label: 'Membuat class generik Customer<T> dengan type parameter',
          anyPatterns: ['class\\s+Customer\\s*<\\s*[A-Z]\\w*\\s*>'],
        },
        {
          id: 'r3',
          label: 'Menampilkan tipe ID dinamis menggunakan getClass().getSimpleName()',
          anyPatterns: ['getClass\\(\\)\\s*\\.\\s*getSimpleName\\(\\)'],
        },
        {
          id: 'r4',
          label: 'Menginstansiasi Customer dengan dua tipe berbeda (mis. Long/Integer dan String)',
          anyPatterns: ['Customer\\s*<\\s*(Long|Integer)\\s*>[\\s\\S]*Customer\\s*<\\s*String\\s*>|Customer\\s*<\\s*String\\s*>[\\s\\S]*Customer\\s*<\\s*(Long|Integer)\\s*>'],
        },
      ],
      expectedOutput: [
        'Customer Name : Ibrahim',
        'Customer ID   : 12345678',
        'ID Type       : Long',
        'Category      : FOOD',
        'Customer Name : Nero',
        'Customer ID   : VIP-001',
        'ID Type       : String',
      ],
    },
  },

  2: {
    lessonIntro: [
      {
        id: 'sd2-arraylist',
        title: '1. ArrayList: Array Dinamis Berbasis Indeks',
        paragraphs: [
          'ArrayList adalah implementasi List di Java yang menggunakan array standar di balik layar, namun ukurannya dapat bertambah secara otomatis (Auto-Resizing) ketika kapasitas penuh. Setiap elemen menempati blok memori kontigu dengan indeks 0, 1, 2, dst.',
          'Karena berbasis indeks, membaca atau mengubah data di posisi tertentu via get(index) dan set(index, val) berjalan sangat cepat dalam waktu konstan O(1). Namun, menyisipkan atau menghapus elemen di awal/tengah memaksa seluruh elemen setelahnya bergeser (shifting) sehingga memakan waktu O(n).',
        ],
        analogy:
          'Seperti deretan kursi di bioskop: menemukan penonton di kursi nomor 5 sangat instan, tetapi jika seseorang ingin duduk menyempil di tengah, seluruh penonton di sebelahnya harus bergeser satu kursi.',
        table: {
          caption: 'Perbandingan Array Tradisional vs ArrayList',
          headers: ['Fitur', 'Array Tradisional', 'ArrayList'],
          rows: [
            ['Ukuran', 'Tetap (Fixed size)', 'Dinamis (Auto-resizing)'],
            ['Tipe Data', 'Primitif dan Objek', 'Hanya Objek (Wrapper Class)'],
            ['Dukungan Generics', 'Tidak', 'Ya (Type-Safe)'],
            ['Method Bawaan', 'Sangat minim (.length)', 'Lengkap (add, get, set, remove, size, clear)'],
          ],
        },
      },
      {
        id: 'sd2-linkedlist',
        title: '2. LinkedList: Rantai Node & Pointer',
        paragraphs: [
          'Berbeda dengan ArrayList, LinkedList menyimpan setiap elemen dalam objek terpisah bernama Node yang tersebar di memori. Setiap Node berisi dua komponen utama: Data dan Pointer (next pada Singly Linked List, atau prev & next pada Doubly Linked List).',
          'Navigasi selalu dimulai dari HEAD (node pertama) hingga TAIL (node terakhir). Karena elemen dihubungkan lewat pointer, penambahan atau penghapusan di HEAD (addFirst/removeFirst) tidak memerlukan pergeseran elemen—cukup memperbarui referensi pointer dalam O(1).',
        ],
        analogy:
          'Seperti rangkaian gerbong kereta api: untuk menambah gerbong VIP di paling depan atau melepas satu gerbong, petugas cukup mengubah kait penghubungnya tanpa memindahkan penumpang di gerbong lain.',
        codeExample: {
          title: 'Struktur Dasar Node & Insert di Head (Singly Linked List)',
          code: `class Node {
    String name;
    Node next;
    Node(String name) { this.name = name; this.next = null; }
}

public void addPriorityPassenger(String name) {
    Node newNode = new Node(name);
    newNode.next = head; // kaitkan node baru ke head lama
    head = newNode;      // pindahkan pointer head
    if (tail == null) tail = newNode;
}`,
        },
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Memori ArrayList vs Rantai Node LinkedList',
      description:
        'Amati perbedaan nyata saat menyisipkan data di posisi awal/tengah antara ArrayList (terjadi shifting & auto-resizing kapasitas) dan LinkedList (cukup mengubah arah pointer HEAD/TAIL).',
      tasks: [
        'Pada mode ArrayList, sisipkan item di indeks 0 dan perhatikan pergeseran indeks elemen lain.',
        'Tambahkan elemen hingga melewati kapasitas awal untuk melihat proses Auto-Resizing.',
        'Beralih ke mode LinkedList, lalu bandingkan Singly, Doubly, dan Circular LinkedList saat menambah/menghapus node.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'sd2-variants',
        title: '3. Empat Variasi LinkedList & Kapan Memilihnya',
        paragraphs: [
          'Berdasarkan arah pointer dan sambungan ujungnya, LinkedList terbagi menjadi 4 variasi: Singly Linked List (searah, tail.next = null), Doubly Linked List (dua arah dengan prev & next), Singly Circular (tail.next menunjuk kembali ke head), dan Doubly Circular (dua arah melingkar tanpa akhir).',
        ],
        table: {
          caption: 'Ringkasan Kompleksitas Waktu: ArrayList vs LinkedList',
          headers: ['Operasi', 'ArrayList', 'LinkedList (Doubly)', 'Catatan'],
          rows: [
            ['Akses indeks get(i)', 'O(1)', 'O(n)', 'ArrayList unggul untuk pencarian berdasarkan indeks'],
            ['Tambah di awal (index 0)', 'O(n) shifting', 'O(1)', 'LinkedList cukup ubah pointer HEAD'],
            ['Tambah di akhir', 'O(1) amortized', 'O(1)', 'Sama cepat jika LinkedList menyimpan pointer TAIL'],
            ['Hapus di tengah', 'O(n) shifting', 'O(n) cari + O(1) lepas', 'LinkedList tidak perlu menggeser memori'],
          ],
        },
        prosCons: {
          title: 'Panduan Pemilihan ArrayList vs LinkedList',
          pros: [
            'Pilih ArrayList jika aplikasi sering membaca data acak menggunakan indeks (get/set) dan jarang menyisipkan di depan.',
            'Pilih LinkedList jika aplikasi sering menambah/menghapus elemen di ujung depan/belakang (antrean dinamis) atau butuh navigasi maju-mundur.',
          ],
          cons: [
            'ArrayList lambat saat sering menyisipkan/menghapus di indeks awal pada data besar karena shifting.',
            'LinkedList memakai memori ekstra di tiap node untuk menyimpan referensi pointer dan lambat untuk random access.',
          ],
        },
      },
    ],
    challenge: {
      title: 'Tantangan Proyek: Food Ordering System — OrderManager (ArrayList & LinkedList)',
      projectName: 'Proyek Food Ordering System (Modul 2)',
      scenario:
        'Perluas Food Ordering System agar satu pesanan (FoodOrder) dapat menampung banyak item menu menggunakan LinkedList<OrderItem>, sedangkan seluruh daftar pesanan aktif dikelola oleh OrderManager menggunakan ArrayList<FoodOrder>.',
      requirements: [
        'Buat class OrderItem (menuName, category, quantity).',
        'Buat class FoodOrder yang menyimpan daftar item dalam LinkedList<OrderItem> serta method addItem(OrderItem item).',
        'Buat class OrderManager yang menyimpan pesanan aktif dalam ArrayList<FoodOrder> dengan method addOrder, displayAllOrders, dan removeOrderByCode.',
        'Uji di method main dengan menambahkan minimal 2 item ke dalam pesanan lalu menampilkannya.',
      ],
      starterCode: `import java.util.ArrayList;
import java.util.LinkedList;

public class OrderSystemM2 {
    static class OrderItem {
        String menuName;
        int quantity;
        OrderItem(String menuName, int quantity) {
            this.menuName = menuName;
            this.quantity = quantity;
        }
    }

    static class FoodOrder {
        String orderCode;
        // Gunakan LinkedList<OrderItem> untuk menyimpan daftar item
        public void addItem(OrderItem item) {
            // TODO: tambahkan item ke LinkedList
        }
    }

    static class OrderManager {
        // Gunakan ArrayList<FoodOrder> untuk menyimpan semua pesanan aktif
    }

    public static void main(String[] args) {
        // TODO: buat pesanan, tambahkan item, simpan di OrderManager, dan tampilkan
    }
}`,
      solutionCode: `import java.util.ArrayList;
import java.util.LinkedList;

public class OrderSystemM2 {
    static class OrderItem {
        String menuName;
        int quantity;
        OrderItem(String menuName, int quantity) {
            this.menuName = menuName;
            this.quantity = quantity;
        }
    }

    static class FoodOrder {
        String orderCode;
        LinkedList<OrderItem> items = new LinkedList<>();

        FoodOrder(String orderCode) { this.orderCode = orderCode; }

        public void addItem(OrderItem item) {
            items.add(item);
        }
    }

    static class OrderManager {
        ArrayList<FoodOrder> activeOrders = new ArrayList<>();

        public void addOrder(FoodOrder order) {
            activeOrders.add(order);
        }

        public void removeOrderByCode(String code) {
            activeOrders.removeIf(o -> o.orderCode.equals(code));
        }

        public void displayAllOrders() {
            for (FoodOrder order : activeOrders) {
                System.out.println("Order Code: " + order.orderCode);
                for (OrderItem item : order.items) {
                    System.out.println("  - " + item.menuName + " x" + item.quantity);
                }
            }
        }
    }

    public static void main(String[] args) {
        OrderManager manager = new OrderManager();
        FoodOrder o1 = new FoodOrder("ODR-01");
        o1.addItem(new OrderItem("Ayam Krispi Bakar", 1));
        o1.addItem(new OrderItem("Es Teh", 1));
        manager.addOrder(o1);
        manager.displayAllOrders();
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Menggunakan LinkedList<OrderItem> di dalam class FoodOrder',
          anyPatterns: ['LinkedList\\s*<\\s*OrderItem\\s*>'],
        },
        {
          id: 'r2',
          label: 'Mengimplementasikan method addItem(OrderItem ...) dengan operasi .add(',
          anyPatterns: ['addItem\\s*\\([^)]*OrderItem[^)]*\\)[\\s\\S]*\\.add\\('],
        },
        {
          id: 'r3',
          label: 'Menggunakan ArrayList<FoodOrder> di dalam OrderManager',
          anyPatterns: ['ArrayList\\s*<\\s*FoodOrder\\s*>'],
        },
        {
          id: 'r4',
          label: 'Menyediakan method tambah & hapus pesanan pada OrderManager',
          anyPatterns: ['removeOrder|removeIf|\\.remove\\('],
        },
      ],
      expectedOutput: [
        'Order Code: ODR-01',
        '  - Ayam Krispi Bakar x1',
        '  - Es Teh x1',
      ],
    },
  },

  3: {
    lessonIntro: [
      {
        id: 'sd3-stack',
        title: '1. Stack: Prinsip LIFO (Last-In, First-Out)',
        paragraphs: [
          'Stack adalah struktur data linear dengan akses satu ujung bernama TOP. Elemen baru hanya boleh diletakkan di paling atas melalui push(data), dilihat tanpa dihapus melalui peek(), dan diambil/dihapus dari paling atas melalui pop().',
          'Karena data yang terakhir masuk adalah yang pertama keluar (LIFO), Stack sangat ideal untuk fitur Undo/Redo, riwayat pembatalan transaksi, evaluasi ekspresi matematika, serta Call Stack pemanggilan fungsi.',
        ],
        analogy:
          'Seperti tumpukan piring bersih atau riwayat pemesanan tiket: transaksi yang paling baru saja dilakukan berada di puncak dan menjadi yang pertama dibatalkan saat pengguna menekan Undo.',
        codeExample: {
          title: 'Stack Manual dengan Array (top = -1 saat kosong)',
          code: `class StackManual {
    private String[] data;
    private int top = -1; // -1 menandakan stack masih kosong

    public void push(String item) {
        if (top == data.length - 1) { System.out.println("Stack penuh!"); return; }
        data[++top] = item;
    }
    public String pop() {
        if (top == -1) return null;
        return data[top--];
    }
}`,
        },
      },
      {
        id: 'sd3-queue',
        title: '2. Queue: Prinsip FIFO (First-In, First-Out)',
        paragraphs: [
          'Berbeda dengan Stack yang punya satu titik akses, Queue memiliki dua ujung: REAR (tail) tempat elemen baru masuk (enqueue), dan FRONT (head) tempat elemen dilayani dan keluar (dequeue).',
          'Di Java, Queue adalah sebuah Interface yang paling sering diimplementasikan menggunakan LinkedList: Queue<String> q = new LinkedList<>();.',
        ],
        analogy:
          'Seperti antrean loket tiket stasiun: penumpang yang datang paling pertama berdiri di FRONT dan dilayani lebih dulu secara adil, sedangkan pendatang baru masuk di REAR.',
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Bandingkan LIFO (Stack) vs FIFO (Queue)',
      description:
        'Uji langsung bagaimana data yang sama keluar dalam urutan berlawanan pada Stack dan Queue, sekaligus melihat fungsi pointer TOP, FRONT, dan REAR secara real-time.',
      tasks: [
        'Push 3 transaksi tiket ke Stack, lalu klik Pop untuk membuktikan elemen terakhir masuk keluar pertama (LIFO).',
        'Enqueue 3 pelanggan ke Queue, lalu klik Poll/Dequeue untuk melihat pelanggan pertama masuk dilayani lebih dulu (FIFO).',
        'Uji pemanggilan Peek pada keduanya: perhatikan bahwa elemen terlihat tanpa mengubah isi struktur data.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'sd3-methods',
        title: '3. Method Aman (Return null/false) vs Method Exception di Java Queue',
        paragraphs: [
          'Saat menggunakan Java Queue Interface, penting membedakan pasangan method yang mengembalikan nilai khusus (aman) dan yang melempar Exception saat antrean kosong atau penuh.',
        ],
        table: {
          caption: 'Tabel Perbandingan Method Java Queue Interface',
          headers: ['Operasi', 'Melempar Exception', 'Mengembalikan Nilai Khusus (Aman)', 'Keterangan'],
          rows: [
            ['Tambah ke belakang (Enqueue)', 'add(e)', 'offer(e) → false jika penuh', 'Menambahkan elemen di REAR'],
            ['Hapus & ambil depan (Dequeue)', 'remove()', 'poll() → null jika kosong', 'poll() lebih aman dipakai di loop'],
            ['Lihat depan tanpa hapus', 'element()', 'peek() → null jika kosong', 'Melihat elemen pada posisi FRONT'],
          ],
        },
        prosCons: {
          title: 'Ringkasan Karakteristik Stack & Queue',
          pros: [
            'Semua operasi inti (push, pop, enqueue, dequeue, peek) sangat cepat dengan kompleksitas waktu O(1).',
            'Menjamin disiplin urutan proses: LIFO untuk riwayat/backtracking, FIFO untuk penjadwalan layanan adil.',
          ],
          cons: [
            'Tidak mendukung Random Access (tidak bisa langsung mengambil elemen di tengah menggunakan indeks).',
            'Stack berbasis array statis memiliki kapasitas tetap sehingga bisa terjadi Stack Overflow.',
          ],
        },
      },
    ],
    challenge: {
      title: 'Tantangan Proyek: Food Ordering System — Queue Antrean & Stack Undo',
      projectName: 'Proyek Food Ordering System (Modul 3)',
      scenario:
        'Tambahkan pemrosesan antrean pesanan FIFO menggunakan Queue<String> dan riwayat transaksi LIFO dengan fitur Undo menggunakan Stack<String> ke dalam OrderManager.',
      requirements: [
        'Deklarasikan Queue<String> orderQueue = new LinkedList<>() dan Stack<String> transactionHistory = new Stack<>().',
        'Method enqueueOrder(String orderCode) memasukkan pesanan ke antrean Queue.',
        'Method processNextOrder() mengambil pesanan terdepan memakai poll() dan menyimpannya ke Stack memakai push().',
        'Method undoLastTransaction() membatalkan transaksi terakhir memakai pop() dan mengembalikannya ke orderQueue.',
      ],
      starterCode: `import java.util.LinkedList;
import java.util.Queue;
import java.util.Stack;

public class OrderProcessorM3 {
    // 1. Deklarasikan Queue<String> orderQueue dan Stack<String> transactionHistory

    public void enqueueOrder(String orderCode) {
        // TODO: tambahkan ke Queue
    }

    public void processNextOrder() {
        // TODO: poll() dari Queue, lalu push() ke Stack
    }

    public void undoLastTransaction() {
        // TODO: pop() dari Stack, lalu kembalikan ke Queue
    }

    public static void main(String[] args) {
        OrderProcessorM3 p = new OrderProcessorM3();
        p.enqueueOrder("cs-01");
        p.enqueueOrder("cs-02");
        p.processNextOrder();
        p.undoLastTransaction();
    }
}`,
      solutionCode: `import java.util.LinkedList;
import java.util.Queue;
import java.util.Stack;

public class OrderProcessorM3 {
    private Queue<String> orderQueue = new LinkedList<>();
    private Stack<String> transactionHistory = new Stack<>();

    public void enqueueOrder(String orderCode) {
        orderQueue.offer(orderCode);
        System.out.println("Order " + orderCode + " masuk antrean.");
    }

    public void processNextOrder() {
        String order = orderQueue.poll();
        if (order != null) {
            transactionHistory.push(order);
            System.out.println("Memproses order: " + order);
        }
    }

    public void undoLastTransaction() {
        if (!transactionHistory.isEmpty()) {
            String undone = transactionHistory.pop();
            orderQueue.offer(undone);
            System.out.println("Undo transaksi: " + undone + " kembali ke antrean.");
        }
    }

    public static void main(String[] args) {
        OrderProcessorM3 p = new OrderProcessorM3();
        p.enqueueOrder("cs-01");
        p.enqueueOrder("cs-02");
        p.processNextOrder();
        p.undoLastTransaction();
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Menginisialisasi Queue<String> menggunakan LinkedList<>',
          anyPatterns: ['Queue\\s*<\\s*String\\s*>[^;]*new\\s+LinkedList'],
        },
        {
          id: 'r2',
          label: 'Menginisialisasi Stack<String> untuk riwayat transaksi',
          anyPatterns: ['Stack\\s*<\\s*String\\s*>[^;]*new\\s+Stack'],
        },
        {
          id: 'r3',
          label: 'Memproses antrean dengan poll() dan menyimpan ke Stack dengan push()',
          anyPatterns: ['\\.poll\\(\\)[\\s\\S]*\\.push\\('],
        },
        {
          id: 'r4',
          label: 'Mengimplementasikan Undo dengan pop() dan mengembalikan ke Queue',
          anyPatterns: ['\\.pop\\(\\)[\\s\\S]*(\\.offer\\(|\\.add\\()'],
        },
      ],
      expectedOutput: [
        'Order cs-01 masuk antrean.',
        'Order cs-02 masuk antrean.',
        'Memproses order: cs-01',
        'Undo transaksi: cs-01 kembali ke antrean.',
      ],
    },
  },

  4: {
    lessonIntro: [
      {
        id: 'sd4-terminology',
        title: '1. Konsep & Terminologi Struktur Data Tree',
        paragraphs: [
          'Tree adalah struktur data non-linear berbentuk hierarki yang tersusun dari node-node dengan hubungan parent–child dan bersifat asiklik (tidak memiliki siklus). Titik puncak disebut Root, node ujung tanpa anak disebut Leaf, dan garis penghubungnya disebut Edge.',
          'Pada Binary Tree, setiap node maksimal memiliki dua anak: left child dan right child. Binary Tree diklasifikasikan lagi menjadi Full (0 atau 2 anak), Skewed (miring satu sisi), Complete (terisi kiri ke kanan tanpa celah), dan Perfect (seluruh level penuh simetris).',
        ],
        analogy:
          'Seperti silsilah keluarga atau struktur folder di komputer: Root adalah folder utama, Internal Node adalah subfolder, dan Leaf adalah file di ujung cabang.',
        bullets: [
          'Depth: jumlah langkah dari Root ke suatu node (Root memiliki depth = 0).',
          'Height: jarak terpanjang dari suatu node menuju Leaf terdalam di bawahnya.',
          'Sibling: node-node yang berbagi parent yang sama; Ancestor: semua leluhur hingga Root.',
        ],
      },
      {
        id: 'sd4-bst',
        title: '2. Binary Search Tree (BST) & Aturan Pengurutan',
        paragraphs: [
          'Binary Search Tree (BST) menambahkan aturan ketat pada Binary Tree: semua nilai di subtree kiri selalu lebih kecil dari induknya, dan semua nilai di subtree kanan selalu lebih besar dari induknya.',
          'Aturan ini membuat operasi Search dan Insert menyingkirkan separuh subtree pada setiap langkah perbandingan (O(log n) bila pohon seimbang). Nilai minimum selalu berada di node paling kiri (leftmost), dan nilai maksimum di node paling kanan (rightmost).',
        ],
        codeExample: {
          title: 'Logika Rekursif Insert pada Binary Search Tree',
          code: `private Node insertRec(Node root, int data) {
    if (root == null) return new Node(data);
    if (data < root.data)
        root.left = insertRec(root.left, data);
    else if (data > root.data)
        root.right = insertRec(root.right, data);
    return root;
}`,
        },
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Eksplorasi BST, Balance Factor AVL & Traversal',
      description:
        'Sisipkan dan hapus angka di BST untuk melihat langsung bagaimana struktur pohon terbentuk, cek apakah Balance Factor AVL tetap di rentang {-1, 0, 1}, dan jalankan animasi Preorder, Inorder, serta Postorder.',
      tasks: [
        'Sisipkan angka 50, 30, 70, 20, 40, 60, 80 lalu jalankan Inorder Traversal—amati hasilnya terurut menaik!',
        'Coba masukkan angka berurutan (mis. 10, 20, 30, 40) untuk melihat Skewed Tree dan Balance Factor tidak seimbang.',
        'Hapus node yang memiliki 2 anak dan lihat penggantian menggunakan In-Order Successor.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'sd4-avl-traversal',
        title: '3. AVL Balance Factor & Tiga Metode Tree Traversal',
        paragraphs: [
          'Jika data dimasukkan berurutan ke BST biasa, pohon menjadi miring (Skewed) sehingga pencarian melambat menjadi O(n). AVL Tree mengatasi masalah ini dengan memantau Balance Factor = tinggi(subtree kiri) − tinggi(subtree kanan) agar selalu berada pada rentang {-1, 0, 1}.',
          'Untuk mengunjungi seluruh node tepat satu kali, digunakan tiga metode traversal rekursif utama dengan kegunaan masing-masing:',
        ],
        table: {
          caption: 'Perbandingan 3 Metode Traversal pada Binary Tree',
          headers: ['Metode', 'Urutan Kunjungan', 'Kegunaan Utama'],
          rows: [
            ['Preorder', 'Root → Left → Right', 'Menyalin struktur tree atau mencetak ekspresi prefix'],
            ['Inorder', 'Left → Root → Right', 'Menghasilkan output terurut menaik (ascending) pada BST'],
            ['Postorder', 'Left → Right → Root', 'Menghapus tree dari bawah ke atas atau evaluasi postfix'],
          ],
        },
      },
    ],
    challenge: {
      title: 'Tantangan Proyek: Food Ordering System — MenuCatalog (General Tree)',
      projectName: 'Proyek Food Ordering System (Modul 4)',
      scenario:
        'Bangun class MenuCatalog berbasis General Tree di mana satu node kategori (mis. "Restaurant Menu") dapat memiliki banyak anak (FOOD, BEVERAGE, DESSERT, beserta sub-menunya) dan dicetak secara rekursif dengan indentasi sesuai kedalaman (depth).',
      requirements: [
        'Buat nested class Node yang menyimpan name (String) dan children (List<Node>).',
        'Bangun root "Restaurant Menu" lalu tambahkan anak kategori FOOD, BEVERAGE, dan DESSERT.',
        'Buat method rekursif printCatalog(Node node, int depth) yang mencetak indentasi sesuai kedalaman lalu memanggil dirinya sendiri untuk setiap anak.',
      ],
      starterCode: `import java.util.ArrayList;
import java.util.List;

public class MenuCatalog {
    static class Node {
        String name;
        List<Node> children = new ArrayList<>();
        Node(String name) { this.name = name; }
        void addChild(Node child) { children.add(child); }
    }

    private Node root;

    public MenuCatalog() {
        // TODO: Inisialisasi root "Restaurant Menu" & tambahkan FOOD, BEVERAGE, DESSERT
    }

    public void printCatalog(Node node, int depth) {
        // TODO: Cetak indentasi + node.name lalu traversal rekursif ke node.children
    }

    public static void main(String[] args) {
        MenuCatalog catalog = new MenuCatalog();
        catalog.printCatalog(catalog.root, 0);
    }
}`,
      solutionCode: `import java.util.ArrayList;
import java.util.List;

public class MenuCatalog {
    static class Node {
        String name;
        List<Node> children = new ArrayList<>();
        Node(String name) { this.name = name; }
        void addChild(Node child) { children.add(child); }
    }

    private Node root;

    public MenuCatalog() {
        root = new Node("Restaurant Menu");
        Node food = new Node("FOOD");
        food.addChild(new Node("Ayam Krispi Bakar"));
        Node beverage = new Node("BEVERAGE");
        beverage.addChild(new Node("Es Teh"));
        Node dessert = new Node("DESSERT");
        root.addChild(food);
        root.addChild(beverage);
        root.addChild(dessert);
    }

    public void printCatalog(Node node, int depth) {
        if (node == null) return;
        System.out.println("  ".repeat(depth) + node.name);
        for (Node child : node.children) {
            printCatalog(child, depth + 1);
        }
    }

    public static void main(String[] args) {
        MenuCatalog catalog = new MenuCatalog();
        catalog.printCatalog(catalog.root, 0);
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Menginisialisasi root "Restaurant Menu" pada konstruktor',
          anyPatterns: ['new\\s+Node\\s*\\(\\s*"Restaurant Menu"\\s*\\)'],
        },
        {
          id: 'r2',
          label: 'Menambahkan kategori FOOD, BEVERAGE, dan DESSERT menggunakan addChild',
          anyPatterns: ['addChild[\\s\\S]*FOOD[\\s\\S]*BEVERAGE[\\s\\S]*DESSERT'],
        },
        {
          id: 'r3',
          label: 'Melakukan traversal rekursif terhadap daftar children dengan depth + 1',
          anyPatterns: ['for\\s*\\([^)]*children[^)]*\\)[\\s\\S]*printCatalog\\s*\\([^,]+,\\s*depth\\s*\\+\\s*1\\)'],
        },
      ],
      expectedOutput: [
        'Restaurant Menu',
        '  FOOD',
        '    Ayam Krispi Bakar',
        '  BEVERAGE',
        '    Es Teh',
        '  DESSERT',
      ],
    },
  },

  5: {
    lessonIntro: [
      {
        id: 'sd5-hashing',
        title: '1. Definisi HashMap & Cara Kerja Fungsi Hashing',
        paragraphs: [
          'HashMap menyimpan data dalam pasangan Key–Value di mana setiap Key bersifat unik. Alih-alih mencari data satu per satu seperti pada array atau list, HashMap memproses Key melalui Hash Function menjadi angka indeks bucket di dalam Hash Table.',
          'Karena lokasi penyimpanan langsung dihitung dari Key-nya, operasi put(), get(), remove(), dan containsKey() rata-rata berjalan dalam waktu konstan O(1)—tidak peduli apakah isi map ada 10 atau 1 juta data.',
        ],
        analogy:
          'Seperti petugas lost-and-found di stasiun kereta: cukup masukkan nomor klaim (Key), sistem langsung memberi tahu nomor loker persis tempat barang (Value) disimpan.',
        table: {
          caption: 'Karakteristik Utama HashMap di Java',
          headers: ['Karakteristik', 'Penjelasan'],
          rows: [
            ['Akses Cepat O(1)', 'Operasi put, get, remove, containsKey rata-rata konstan O(1)'],
            ['Key Unik, Value Duplikat', 'Key tidak boleh ganda (put pada key lama akan menimpa value), tetapi Value boleh sama'],
            ['Tidak Berurutan', 'Urutan iterasi tidak dijamin sesuai urutan penyisipan'],
            ['Mendukung null', 'Mengizinkan maksimal 1 null sebagai Key dan beberapa null sebagai Value'],
          ],
        },
      },
      {
        id: 'sd5-collision',
        title: '2. Collision Handling: Separate Chaining vs Linear Probing',
        paragraphs: [
          'Collision terjadi ketika dua Key yang berbeda menghasilkan indeks bucket yang sama dari fungsi hash. HashMap tetap aman menyimpan kedua data tanpa saling menimpa dengan strategi penanganan tabrakan:',
        ],
        bullets: [
          'Separate Chaining: setiap bucket menyimpan rantai Linked List (seperti folder dengan pembatas di dalam satu loker). Ini adalah pendekatan utama Java HashMap.',
          'Open Addressing (Linear Probing): jika slot target sudah terisi, sistem bergeser mencari slot kosong berikutnya (index + 1, + 2, ...) tanpa Linked List.',
        ],
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Hashing & Tabrakan Bucket (Collision)',
      description:
        'Masukkan berbagai kode tiket untuk melihat perhitungan hash(key) % bucketSize secara langsung, lalu bandingkan bagaimana Separate Chaining dan Linear Probing menyelesaikan Collision.',
      tasks: [
        'Masukkan dua key yang menghasilkan indeks bucket sama untuk memicu Collision.',
        'Bandingkan tampilan Separate Chaining (Linked List dalam bucket) dengan Linear Probing (mencari slot kosong berikutnya).',
        'Coba operasi put() dengan Key yang sudah ada untuk melihat pembaruan (overwrite) Value.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'sd5-ops',
        title: '3. Operasi Dasar & Iterasi Efisien Menggunakan entrySet()',
        paragraphs: [
          'Perhatikan perbedaan penting antara put() dan replace(): put() akan menambahkan entry baru jika Key belum ada, sedangkan replace() hanya memperbarui nilai jika Key tersebut sudah terdaftar. Untuk mencetak seluruh data sekaligus, gunakan entrySet() agar Key dan Value terbaca dalam satu kali lintasan.',
        ],
        codeExample: {
          title: 'Iterasi Seluruh Pasangan Key-Value dengan entrySet()',
          code: `HashMap<String, String> passengers = new HashMap<>();
passengers.put("KA001", "Andi");
passengers.put("KA002", "Budi");

for (Map.Entry<String, String> entry : passengers.entrySet()) {
    System.out.println(entry.getKey() + " -> " + entry.getValue());
}`,
          caption:
            'Catatan efisiensi: containsKey() berjalan O(1), sedangkan containsValue() berjalan O(n) karena harus memeriksa seluruh bucket.',
        },
      },
    ],
    challenge: {
      title: 'Tantangan Proyek: Food Ordering System — Menu Management dengan HashMap',
      projectName: 'Proyek Food Ordering System (Modul 5)',
      scenario:
        'Bangun fitur manajemen daftar menu restoran menggunakan HashMap<String, MenuItem> di mana nama menu menjadi Key sehingga pencarian menu, pembaruan stok, pembaruan harga, dan penghapusan menu berlangsung instan O(1).',
      requirements: [
        'Buat class MenuItem berisi menuName, stock, dan price.',
        'Simpan menu dalam HashMap<String, MenuItem> menuMap = new HashMap<>().',
        'Implementasikan addMenu(MenuItem item) menggunakan put(), searchMenu(String name) menggunakan get(), updateStock(String name, int add) menggunakan containsKey(), dan displayMenus() menggunakan entrySet().',
      ],
      starterCode: `import java.util.HashMap;
import java.util.Map;

public class MenuManagerM5 {
    static class MenuItem {
        String name;
        int stock;
        double price;
        MenuItem(String name, int stock, double price) {
            this.name = name; this.stock = stock; this.price = price;
        }
    }

    private HashMap<String, MenuItem> menuMap = new HashMap<>();

    public void addMenu(MenuItem item) {
        // TODO: simpan ke menuMap memakai put()
    }

    public MenuItem searchMenu(String name) {
        // TODO: ambil menu memakai get()
        return null;
    }

    public void addStock(String name, int extra) {
        // TODO: cek containsKey(), lalu tambah stock
    }

    public void displayMenus() {
        // TODO: iterasi memakai entrySet()
    }
}`,
      solutionCode: `import java.util.HashMap;
import java.util.Map;

public class MenuManagerM5 {
    static class MenuItem {
        String name;
        int stock;
        double price;
        MenuItem(String name, int stock, double price) {
            this.name = name; this.stock = stock; this.price = price;
        }
    }

    private HashMap<String, MenuItem> menuMap = new HashMap<>();

    public void addMenu(MenuItem item) {
        menuMap.put(item.name, item);
    }

    public MenuItem searchMenu(String name) {
        return menuMap.get(name);
    }

    public void addStock(String name, int extra) {
        if (menuMap.containsKey(name)) {
            MenuItem item = menuMap.get(name);
            item.stock += extra;
        }
    }

    public void displayMenus() {
        for (Map.Entry<String, MenuItem> entry : menuMap.entrySet()) {
            MenuItem m = entry.getValue();
            System.out.println(entry.getKey() + " | Stok: " + m.stock + " | Rp " + m.price);
        }
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Menyimpan objek MenuItem ke HashMap menggunakan put()',
          anyPatterns: ['menuMap\\.put\\('],
        },
        {
          id: 'r2',
          label: 'Mencari menu berdasarkan Key menggunakan get()',
          anyPatterns: ['menuMap\\.get\\('],
        },
        {
          id: 'r3',
          label: 'Memvalidasi keberadaan menu dengan containsKey() sebelum update stok',
          anyPatterns: ['menuMap\\.containsKey\\('],
        },
        {
          id: 'r4',
          label: 'Menampilkan seluruh menu melalui iterasi entrySet()',
          anyPatterns: ['menuMap\\.entrySet\\(\\)'],
        },
      ],
      expectedOutput: [
        '=== MENU LIST ===',
        'ChikenMac | Stok: 20 | Rp 15000.0',
      ],
    },
  },

  6: {
    lessonIntro: [
      {
        id: 'sd6-basics',
        title: '1. Konsep Dasar Graf G = (V, E) & Klasifikasinya',
        paragraphs: [
          'Graf adalah struktur data non-linear yang ditulis secara formal sebagai G = (V, E), di mana V adalah himpunan simpul (Vertex/Node) dan E adalah himpunan sisi (Edge) yang menghubungkan pasangan simpul. Tidak seperti Tree, Graf mendukung hubungan banyak-ke-banyak tanpa hierarki tetap dan boleh mengandung siklus.',
          'Berdasarkan sifat sisinya, graf diklasifikasikan menjadi Graf Tak Berarah (koneksi simetris dua arah {u, v}), Graf Berarah / Digraf (koneksi satu arah ⟨u, v⟩ dengan In-Degree dan Out-Degree), serta Graf Berbobot (setiap sisi memiliki angka jarak, biaya, atau waktu).',
        ],
        table: {
          caption: 'Perbandingan Klasifikasi Graf & Metrik Derajat',
          headers: ['Jenis Graf', 'Notasi Sisi', 'Properti Utama', 'Konsep Derajat'],
          rows: [
            ['Tak Berarah', '{u, v}', 'Simetris dua arah', 'Total derajat = 2 × |E|'],
            ['Berarah (Digraf)', '⟨u, v⟩', 'Asimetris satu arah', 'In-Degree (masuk) & Out-Degree (keluar); total = |E|'],
            ['Berbobot', '(u, v, w)', 'Memiliki bobot numerik', 'Lintasan dievaluasi dari total bobot sisi'],
          ],
        },
      },
      {
        id: 'sd6-repr',
        title: '2. Representasi Graf: Matriks vs Daftar Ketetanggaan',
        paragraphs: [
          'Agar dapat diproses program Java, graf disimpan menggunakan Matriks Ketetanggaan (array 2D berukuran V × V, cek koneksi O(1), tetapi boros memori O(V²) untuk graf jarang) atau Daftar Ketetanggaan (Map<String, List<String>>, hemat memori O(V + E) dan ideal untuk BFS/DFS).',
        ],
        analogy:
          'Matriks Ketetanggaan seperti tabel penuh semua kombinasi kota di peta (banyak sel berisi 0), sedangkan Daftar Ketetanggaan seperti daftar khusus rute penerbangan langsung yang benar-benar ada dari tiap bandara.',
      },
    ],
    simulatorGuide: {
      title: 'Simulasi Tengah Materi: Visualisasi Graf, Matriks & Traversal BFS/DFS',
      description:
        'Eksplorasi graf jaringan rute secara interaktif: ubah mode Tak Berarah vs Berarah, pantau perubahan Matriks & Daftar Ketetanggaan secara sinkron, lalu jalankan BFS dan DFS langkah demi langkah.',
      tasks: [
        'Bandingkan tampilan Matriks Ketetanggaan (simetris vs asimetris) saat mengganti Graf Tak Berarah ke Berarah.',
        'Jalankan BFS dari simpul awal dan perhatikan bagaimana Queue (FIFO) menelusuri level demi level.',
        'Jalankan DFS dari simpul yang sama dan bandingkan urutan kunjungannya saat menyelam dalam lalu backtrack.',
      ],
    },
    lessonDeepDive: [
      {
        id: 'sd6-traversal',
        title: '3. Alur Traversal BFS (Queue) vs DFS (Stack / Rekursi)',
        paragraphs: [
          'Kedua algoritma traversal menandai simpul pada himpunan visited agar tidak terjebak perulangan tak berujung pada siklus, dan keduanya memiliki kompleksitas waktu O(V + E) pada Daftar Ketetanggaan.',
        ],
        table: {
          caption: 'Perbedaan Strategi BFS dan DFS',
          headers: ['Aspek', 'Breadth-First Search (BFS)', 'Depth-First Search (DFS)'],
          rows: [
            ['Struktur Data', 'Queue (FIFO)', 'Stack (LIFO) atau Rekursi'],
            ['Pola Eksplorasi', 'Melebar lapis demi lapis (level-by-level)', 'Mendalam ke satu cabang hingga mentok, lalu backtrack'],
            ['Penerapan Utama', 'Jalur terpendek graf tak berbobot, radius jarak', 'Deteksi siklus, pengurutan topologi, pemecahan labirin'],
            ['Kompleksitas Waktu', 'O(V + E)', 'O(V + E)'],
          ],
        },
      },
    ],
    challenge: {
      title: 'Tantangan Proyek: Food Ordering System — DeliveryGraph (BFS & DFS)',
      projectName: 'Proyek Food Ordering System (Modul 6)',
      scenario:
        'Lengkapi sistem pengiriman restoran menggunakan class DeliveryGraph berbasis Daftar Ketetanggaan (Adjacency List) tak berarah. Implementasikan BFS untuk mencari zona pengiriman terdekat lapis demi lapis dan DFS untuk mengaudit seluruh jalur jangkauan.',
      requirements: [
        'Gunakan Map<String, List<String>> adjList = new HashMap<>() untuk menyimpan lokasi dan tetangganya.',
        'Method addRoute(String from, String to) menambahkan rute dua arah (tak berarah).',
        'Method bfs(String start) menggunakan Queue<String> dan Set<String> visited.',
        'Method dfs(String start) memanggil helper rekursif untuk menelusuri rute sedalam mungkin.',
      ],
      starterCode: `import java.util.*;

public class DeliveryGraph {
    private Map<String, List<String>> adjList = new HashMap<>();

    public void addLocation(String name) {
        adjList.putIfAbsent(name, new ArrayList<>());
    }

    public void addRoute(String from, String to) {
        // TODO: pastikan kedua lokasi ada, lalu hubungkan dua arah
    }

    public void bfs(String start) {
        // TODO: gunakan Set<String> visited dan Queue<String> queue
    }

    public void dfs(String start) {
        Set<String> visited = new HashSet<>();
        dfsHelper(start, visited);
    }

    private void dfsHelper(String current, Set<String> visited) {
        // TODO: tandai visited, cetak, lalu rekursi ke tetangga yang belum dikunjungi
    }
}`,
      solutionCode: `import java.util.*;

public class DeliveryGraph {
    private Map<String, List<String>> adjList = new HashMap<>();

    public void addLocation(String name) {
        adjList.putIfAbsent(name, new ArrayList<>());
    }

    public void addRoute(String from, String to) {
        addLocation(from);
        addLocation(to);
        adjList.get(from).add(to);
        adjList.get(to).add(from);
    }

    public void bfs(String start) {
        Set<String> visited = new HashSet<>();
        Queue<String> queue = new LinkedList<>();
        visited.add(start);
        queue.add(start);
        while (!queue.isEmpty()) {
            String current = queue.poll();
            System.out.println("BFS: " + current);
            for (String neighbor : adjList.getOrDefault(current, List.of())) {
                if (!visited.contains(neighbor)) {
                    visited.add(neighbor);
                    queue.add(neighbor);
                }
            }
        }
    }

    public void dfs(String start) {
        Set<String> visited = new HashSet<>();
        dfsHelper(start, visited);
    }

    private void dfsHelper(String current, Set<String> visited) {
        visited.add(current);
        System.out.println("DFS: " + current);
        for (String neighbor : adjList.getOrDefault(current, List.of())) {
            if (!visited.contains(neighbor)) {
                dfsHelper(neighbor, visited);
            }
        }
    }
}`,
      rules: [
        {
          id: 'r1',
          label: 'Menghubungkan sisi dua arah (from -> to dan to -> from) di addRoute',
          anyPatterns: ['adjList\\.get\\(from\\)\\.add\\(to\\)[\\s\\S]*adjList\\.get\\(to\\)\\.add\\(from\\)'],
        },
        {
          id: 'r2',
          label: 'Menggunakan Queue (LinkedList) dan loop while (!queue.isEmpty()) di bfs()',
          anyPatterns: ['Queue\\s*<\\s*String\\s*>[\\s\\S]*while\\s*\\(\\s*!queue\\.isEmpty\\(\\)\\s*\\)'],
        },
        {
          id: 'r3',
          label: 'Mengambil simpul dari antrean menggunakan queue.poll() di bfs()',
          anyPatterns: ['queue\\.poll\\(\\)'],
        },
        {
          id: 'r4',
          label: 'Memanggil dfsHelper secara rekursif untuk tetangga yang belum dikunjungi',
          anyPatterns: ['!visited\\.contains\\([^)]+\\)[\\s\\S]*dfsHelper\\('],
        },
      ],
      expectedOutput: [
        'BFS: Restoran -> Klojen -> Lowokwaru -> Blimbing -> Sukun',
        'DFS: Restoran -> Klojen -> Blimbing -> Sukun -> Lowokwaru',
      ],
    },
  },
};
