import type { ModuleDefinition } from '../../types';

export const strukturDataModul1: ModuleDefinition = {
  labId: 'struktur-data',
  id: 1,
  code: 'Modul 01',
  title: 'Generics Java',
  shortTitle: 'Generics',
  subtitle: 'Type Parameter, Generic Class & Method, Wildcards <?>, dan Enumerated Types',
  keywords: ['Generics <T>', 'Type Safety', 'Multiple Type <K, V>', 'Wildcard <?>', 'Enum'],
  learningGoal:
    'Memahami cara menulis class dan method yang aman terhadap tipe data (Compile-Time Type Safety) serta dapat digunakan ulang (Code Reusability) dengan Java Generics, Wildcard, dan Enumerated Types.',
  concepts: [
    {
      title: 'Type Safety & Code Reusability',
      summary:
        'Generics menangkap kesalahan tipe data sejak kompilasi (Compile-Time Error) dan meniadakan ClassCastException saat runtime tanpa perlu membuat class duplikat seperti WagonString atau WagonInteger.',
      analogy:
        'Seperti cetakan gerbong kereta ModernWagon<T>: tipe muatan ditentukan saat gerbong dipakai, bukan dibuatkan pabrik baru untuk setiap jenis barang.',
    },
    {
      title: 'Wildcard <?> & Prinsip Get-and-Put',
      summary:
        'Wildcard <?> menerima objek Generic dengan tipe parameter apa pun untuk dibaca (read-only), namun menolak operasi tulis (write) demi mencegah korupsi tipe.',
      analogy:
        'Inspektur stasiun boleh memeriksa isi gerbong apa saja (getCargo), tetapi tidak boleh sembarangan memasukkan barang baru tanpa mengetahui tipe resmi gerbong tersebut.',
    },
    {
      title: 'Enumerated Types (Enum)',
      summary:
        'Enum membatasi nilai variabel hanya pada sekumpulan konstanta resmi seperti ECONOMY, BUSINESS, EXECUTIVE atau FOOD, BEVERAGE, DESSERT.',
      analogy:
        'Kelas tiket kereta yang sudah tercetak baku pada sistem sehingga petugas tidak mungkin salah ketik "ekonomi" atau "vip-bebas".',
    },
  ],
  lessonIntro: [
    {
      id: 'sd1-intro',
      title: 'Mengapa Java Generics Dibutuhkan?',
      paragraphs: [
        'Sebelum Java 5 memperkenalkan Generics, programmer sering menggunakan tipe induk Object agar sebuah container (misalnya gerbong kereta OldWagon) dapat menampung berbagai jenis objek. Sayangnya, pendekatan berbasis Object memiliki dua kelemahan fatal: setiap pembacaan data wajib memakai casting manual, dan kesalahan tipe data baru meledak saat program berjalan di produksi dalam bentuk ClassCastException.',
        'Java Generics menyelesaikan masalah tersebut melalui Type Parameter seperti <T>. Dengan mendefinisikan ModernWagon<T> dan memanfaatkan Diamond Operator (<>), compiler memeriksa kecocokan tipe secara ketat sejak tahap kompilasi (Compile-Time Type Safety) sekaligus menghapus kebutuhan casting manual.',
      ],
      analogy:
        'Bayangkan gerbong kargo OldWagon tanpa label: siapa pun bisa mencampur karung beras dengan angka inventaris, lalu petugas bongkar muat celaka saat membukanya. Sebaliknya, ModernWagon<String> memasang segel resmi di pintu gerbong sehingga barang non-String langsung ditolak sebelum kereta berangkat.',
      codeExamples: [
        {
          title: 'Perbandingan OldWagon (Raw Object) vs ModernWagon<T> (Generics)',
          code: `// 1. TANPA GENERICS: Rawan ClassCastException saat Runtime
class OldWagon {
    private Object cargo;
    public void setCargo(Object cargo) { this.cargo = cargo; }
    public Object getCargo() { return cargo; }
}

// 2. DENGAN GENERICS: Aman sejak Compile-Time & Tanpa Casting Manual
class ModernWagon<T> {
    private T cargo;
    public void setCargo(T cargo) { this.cargo = cargo; }
    public T getCargo() { return cargo; }
}

public class WagonComparison {
    public static void main(String[] args) {
        OldWagon oldWagon = new OldWagon();
        oldWagon.setCargo("Beras Organik");
        // Kompilasi lolos, tetapi CRASH ClassCastException saat dijalankan!
        // Integer berat = (Integer) oldWagon.getCargo();

        // Diamond Operator <> otomatis menyesuaikan tipe String
        ModernWagon<String> modernWagon = new ModernWagon<>();
        modernWagon.setCargo("Beras Organik");
        // modernWagon.setCargo(100); // -> COMPILE-TIME ERROR! Langsung dicegah compiler
        String isi = modernWagon.getCargo(); // Aman tanpa casting
        System.out.println("Muatan aman: " + isi);
    }
}`,
          caption:
            'Kesalahan pada OldWagon lolos kompilasi dan baru gagal saat runtime, sedangkan ModernWagon<T> langsung menghentikan bug sejak kode ditulis.',
        },
        {
          title: 'Pengenalan Dasar Generic Class Box<T>',
          code: `public class Box<T> {
    private T item;

    public void set(T item) { this.item = item; }
    public T get() { return item; }
}`,
          caption:
            'Huruf T adalah placeholder tipe yang akan diganti tipe nyata seperti Box<String> atau Box<Integer> saat objek dibuat.',
        },
      ],
      table: {
        caption: 'Konvensi Penamaan Type Parameter Standar di Java',
        headers: ['Simbol', 'Kepanjangan', 'Penggunaan Umum pada Struktur Data'],
        rows: [
          ['T', 'Type', 'Tipe objek umum pada Generic Class (mis. Box<T>, GenericTicket<T>, Customer<T>)'],
          ['E', 'Element', 'Elemen di dalam koleksi Java Collections Framework (mis. List<E>, Set<E>)'],
          ['K, V', 'Key, Value', 'Pasangan kunci unik dan nilai pada struktur pemetaan (mis. Ticket<K, V>, Map<K, V>)'],
          ['N', 'Number', 'Tipe numerik turunan Number (Integer, Long, Double, Float)'],
        ],
      },
    },
    {
      id: 'sd1-syntax',
      title: 'Multi-Parameter <K, V> dan Generic Method <E>',
      paragraphs: [
        'Sebuah Generic Class tidak dibatasi hanya pada satu parameter tipe. Kita dapat mendeklarasikan dua atau lebih parameter tipe yang dipisahkan tanda koma, seperti Ticket<K, V> untuk memisahkan tipe kode booking (K) dan data penumpang (V).',
        'Selain di level class, Generics juga dapat diterapkan hanya pada satu method tertentu (Generic Method). Ciri khasnya: deklarasi parameter tipe <E> wajib ditulis tepat sebelum tipe return method tersebut.',
      ],
      callout: {
        title: 'Aturan Penting: Tipe Primitif vs Wrapper Class',
        body: 'Java Generics hanya menerima Reference Type (objek). Tipe primitif seperti int, long, double, atau char tidak dapat ditulis langsung sebagai Box<int>; gunakan Wrapper Class resminya yaitu Integer, Long, Double, atau Character. Java menyediakan Autoboxing otomatis saat memasukkan nilai primitif.',
      },
      codeExamples: [
        {
          title: 'Generic Class dengan Dua Parameter Tipe: Ticket<K, V>',
          code: `public class Ticket<K, V> {
    private K code;
    private V passenger;

    public Ticket(K code, V passenger) {
        this.code = code;
        this.passenger = passenger;
    }

    public K getCode() { return code; }
    public V getPassenger() { return passenger; }

    public void printTicket() {
        System.out.println("Kode: " + code + " | Penumpang: " + passenger);
    }
}`,
          caption:
            'Memungkinkan kombinasi fleksibel seperti Ticket<String, String> maupun Ticket<Integer, Customer>.',
        },
        {
          title: 'Deklarasi Generic Method Independen <E>',
          code: `public class ArrayPrinter {
    // <E> dideklarasikan tepat sebelum tipe return void
    public static <E> void printArray(E[] inputArray) {
        for (E element : inputArray) {
            System.out.print(element + " ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Integer[] nomorGerbong = {1, 2, 3, 4};
        String[] stasiun = {"Malang", "Surabaya", "Yogyakarta"};
        printArray(nomorGerbong);
        printArray(stasiun);
    }
}`,
        },
      ],
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Uji Type Safety, Wildcard & Enum',
    description:
      'Uji secara interaktif bagaimana compiler Java menolak tipe yang salah pada Generic Class, membatasi akses tulis pada Wildcard <?>, serta memvalidasi konstanta Enum.',
    tasks: [
      'Masukkan nilai bertipe salah ke dalam container Generic dan amati penolakan Compile-Time Error.',
      'Uji inspeksi Wildcard <?>: perhatikan mengapa operasi baca (get) diizinkan tetapi operasi tulis (set) ditolak.',
      'Bandingkan input String bebas dengan Enum FoodCategory untuk melihat pencegahan salah ketik.',
    ],
  },
  lessonDeepDive: [
    {
      id: 'sd1-wildcard',
      title: 'Wildcard <?> dan Prinsip Get-and-Put',
      paragraphs: [
        'Dalam pewarisan Java, String memang turunan dari Object, tetapi ModernWagon<String> BUKAN turunan dari ModernWagon<Object>. Akibatnya, sebuah method bertipe parameter ModernWagon<Object> tidak bisa menerima argumen ModernWagon<String> maupun ModernWagon<Integer>.',
        'Solusinya adalah Unbounded Wildcard <?> (dibaca: "unknown type"). Sesuai prinsip Get-and-Put, referensi dengan Wildcard <?> bersifat read-only: kita aman mengambil isinya (Get) sebagai Object, namun dilarang keras memasukkan data baru selain null (Put) karena compiler tidak tahu tipe asli gerbong yang sedang diperiksa.',
      ],
      codeExample: {
        title: 'Inspeksi Lintas Tipe Menggunakan Wildcard <?>',
        code: `public static void inspectWagon(ModernWagon<?> wagon) {
    Object isi = wagon.getCargo(); // AMAN (Get): semua tipe pasti turunan Object
    System.out.println("Inspeksi muatan: " + isi);

    // wagon.setCargo("Batu Bara"); // COMPILE-TIME ERROR! (Put ditolak)
}`,
        caption:
          'Penolakan setCargo() pada Wildcard <?> mencegah seseorang menyelundupkan String ke dalam ModernWagon<Integer>.',
      },
    },
    {
      id: 'sd1-enum',
      title: 'Enumerated Types (Enum) untuk Kelompok Konstanta Baku',
      paragraphs: [
        'Enumerated Type (enum) adalah tipe data khusus di Java untuk mendefinisikan himpunan konstanta tetap yang sudah diketahui seluruh anggotanya sejak awal perancangan, seperti kelas layanan kereta (ECONOMY, BUSINESS, EXECUTIVE) atau kategori menu restoran (FOOD, BEVERAGE, DESSERT).',
        'Menggabungkan Generics dengan Enum menghasilkan model domain yang sangat bersih: Generics memberi fleksibilitas tipe pada identitas yang bervariasi (seperti ID pelanggan), sementara Enum mengunci pilihan kategori agar bebas dari typo.',
      ],
      codeExample: {
        title: 'Penggunaan Enum TicketClass pada Tiket Kereta Api',
        code: `enum TicketClass {
    ECONOMY, BUSINESS, EXECUTIVE
}

public class RailwayBooking {
    public static void main(String[] args) {
        TicketClass layanan = TicketClass.EXECUTIVE;
        System.out.println("Layanan dipilih: " + layanan);
        // TicketClass salah = "eksekutif"; // -> COMPILE-TIME ERROR!
    }
}`,
      },
      prosCons: {
        title: 'Evaluasi Penggunaan Generics & Enum dalam Proyek Java',
        pros: [
          'Mendeteksi ketidakcocokan tipe data sejak kompilasi (Compile-Time Error) sebelum program dijalankan.',
          'Menghapus kebutuhan casting manual dan risiko ClassCastException.',
          'Satu definisi class/method dapat dipakai ulang untuk berbagai tipe objek (Code Reusability).',
          'Enum menjamin nilai kategori selalu valid dan mendukung auto-complete di IDE.',
        ],
        cons: [
          'Tidak menerima tipe primitif secara langsung (wajib memakai Wrapper Class seperti Integer atau Long).',
          'Karena mekanisme Type Erasure di JVM, kita tidak dapat menginstansiasi objek generik secara langsung seperti new T() atau membuat array new T[10].',
        ],
      },
    },
  ],
  codelab: {
    title: 'Codelab 1: GenericTicket<T>',
    fileName: 'GenericTicket.java',
    context:
      'Lengkapi class generik GenericTicket<T> agar mampu menyimpan kode tiket kereta bertipe String ("KA-001") maupun Integer (1002) secara aman tanpa casting manual.',
    instructions:
      'Isi 4 bagian rumpang pada deklarasi parameter tipe class, parameter konstruktor, serta dua method getter sesuai Modul 1, lalu klik Periksa & Jalankan.',
    blanks: {
      b1: {
        id: 'b1',
        acceptedAnswers: ['T'],
        placeholder: 'type',
        hint: 'Gunakan simbol satu huruf standar untuk Type Parameter umum pada Generic Class.',
        widthCh: 4,
      },
      b2: {
        id: 'b2',
        acceptedAnswers: ['T'],
        placeholder: 'type',
        hint: 'Parameter ticketCode di konstruktor harus bertipe generik yang sama dengan field ticketCode.',
        widthCh: 4,
      },
      b3: {
        id: 'b3',
        acceptedAnswers: ['return ticketCode;', 'return this.ticketCode;'],
        placeholder: 'return ...;',
        hint: 'Kembalikan nilai field ticketCode dari getter getTicketCode().',
        widthCh: 20,
      },
      b4: {
        id: 'b4',
        acceptedAnswers: ['return passengerName;', 'return this.passengerName;'],
        placeholder: 'return ...;',
        hint: 'Kembalikan nilai field passengerName dari getter getPassengerName().',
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
  challenge: {
    title: 'Demo Modul 1: Food Ordering System — Customer<T>, FoodOrder, Wildcard <?> & Enum',
    projectName: 'Proyek Food Ordering System (Modul 1)',
    scenario:
      'Bangun fondasi lengkap Food Ordering System sesuai spesifikasi Demo Modul 1. Pelanggan dapat memiliki ID bertipe angka (Long) maupun teks (String) melalui class generik Customer<T>. Setiap pesanan direpresentasikan oleh class FoodOrder dengan kategori Enum FoodCategory serta minimal satu method inspeksi yang memanfaatkan Wildcard <?>.',
    requirements: [
      'Definisikan enum FoodCategory berisi konstanta FOOD, BEVERAGE, dan DESSERT.',
      'Buat class generik Customer<T> dengan atribut name (String) dan customerId (T) beserta constructor & getter.',
      'Buat class FoodOrder yang menyimpan orderCode, Customer<?> customer, menuName, dan FoodCategory category.',
      'Sediakan minimal satu method dengan parameter Wildcard <?> (mis. inspectCustomer(Customer<?> c) atau pada pencetakan FoodOrder) yang menampilkan Order Code, Customer Name, Customer ID, Customer ID Type (getClass().getSimpleName()), Menu Name, dan Food Category.',
      'Di method main, uji pesanan untuk minimal satu Customer<Long> dan satu Customer<String>.',
    ],
    starterCode: `public class FoodOrderSystemM1 {
    // 1. Definisikan enum FoodCategory (FOOD, BEVERAGE, DESSERT)

    // 2. Buat static class Customer<T> dengan field name & customerId

    // 3. Buat static class FoodOrder (orderCode, Customer<?>, menuName, FoodCategory)

    // 4. Buat method menggunakan Wildcard <?> untuk menginspeksi Customer<?>

    public static void main(String[] args) {
        // 5. Uji pesanan untuk Customer<Long> dan Customer<String>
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
    }

    static class FoodOrder {
        private String orderCode;
        private Customer<?> customer;
        private String menuName;
        private FoodCategory category;

        public FoodOrder(String orderCode, Customer<?> customer, String menuName, FoodCategory category) {
            this.orderCode = orderCode;
            this.customer = customer;
            this.menuName = menuName;
            this.category = category;
        }

        public void displayOrder() {
            System.out.println("=== Food Order Detail ===");
            System.out.println("Order Code      : " + orderCode);
            inspectCustomer(customer);
            System.out.println("Menu Name       : " + menuName);
            System.out.println("Food Category   : " + category);
        }
    }

    public static void inspectCustomer(Customer<?> customer) {
        Object id = customer.getCustomerId();
        System.out.println("Customer Name   : " + customer.getName());
        System.out.println("Customer ID     : " + id);
        System.out.println("Customer ID Type: " + id.getClass().getSimpleName());
    }

    public static void main(String[] args) {
        Customer<Long> regular = new Customer<>("Ibrahim", 20260012L);
        Customer<String> member = new Customer<>("Nero", "VIP-001");

        FoodOrder order1 = new FoodOrder("ORD-101", regular, "Ayam Krispi Bakar", FoodCategory.FOOD);
        FoodOrder order2 = new FoodOrder("ORD-102", member, "Matcha Latte", FoodCategory.BEVERAGE);

        order1.displayOrder();
        System.out.println();
        order2.displayOrder();
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Mendefinisikan enum FoodCategory dengan FOOD, BEVERAGE, dan DESSERT',
        anyPatterns: ['enum\\s+FoodCategory[\\s\\S]*FOOD[\\s\\S]*BEVERAGE[\\s\\S]*DESSERT'],
      },
      {
        id: 'r2',
        label: 'Membuat class generik Customer<T> dengan parameter tipe',
        anyPatterns: ['class\\s+Customer\\s*<\\s*[A-Z]\\w*\\s*>'],
      },
      {
        id: 'r3',
        label: 'Membuat class FoodOrder yang menyimpan pesanan dan FoodCategory',
        anyPatterns: ['class\\s+FoodOrder[\\s\\S]*FoodCategory'],
      },
      {
        id: 'r4',
        label: 'Menggunakan Wildcard Customer<?> untuk membaca data lintas tipe ID',
        anyPatterns: ['Customer\\s*<\\s*\\?\\s*>'],
      },
      {
        id: 'r5',
        label: 'Mencetak tipe ID secara dinamis dengan getClass().getSimpleName() pada dua tipe Customer berbeda',
        anyPatterns: [
          'getClass\\(\\)\\s*\\.\\s*getSimpleName\\(\\)[\\s\\S]*Customer\\s*<\\s*(Long|Integer)\\s*>[\\s\\S]*Customer\\s*<\\s*String\\s*>|Customer\\s*<\\s*(Long|Integer)\\s*>[\\s\\S]*Customer\\s*<\\s*String\\s*>[\\s\\S]*getClass\\(\\)\\s*\\.\\s*getSimpleName\\(\\)',
        ],
      },
    ],
    expectedOutput: [
      '=== Food Order Detail ===',
      'Order Code      : ORD-101',
      'Customer Name   : Ibrahim',
      'Customer ID     : 20260012',
      'Customer ID Type: Long',
      'Menu Name       : Ayam Krispi Bakar',
      'Food Category   : FOOD',
      '',
      '=== Food Order Detail ===',
      'Order Code      : ORD-102',
      'Customer Name   : Nero',
      'Customer ID     : VIP-001',
      'Customer ID Type: String',
      'Menu Name       : Matcha Latte',
      'Food Category   : BEVERAGE',
    ],
  },
  quiz: [
    {
      id: 'm1-q1',
      question:
        'Apa risiko utama saat menggunakan tipe Object sebagai container universal (seperti OldWagon) sebelum Java Generics hadir?',
      options: [
        'Compiler otomatis menolak tipe String dan Integer',
        'Memerlukan casting manual dan berisiko crash ClassCastException saat runtime',
        'Objek tidak dapat disimpan di dalam memori Heap',
        'Tidak bisa membuat lebih dari satu instance class',
      ],
      correctIndex: 1,
      explanation:
        'Tanpa Generics, compiler hanya melihat data sebagai Object sehingga programmer harus melakukan casting manual. Jika tipe yang di-cast salah, program baru gagal saat runtime dengan ClassCastException.',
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
      question: 'Di manakah type parameter <E> wajib dideklarasikan pada sebuah Generic Method?',
      codeSnippet: 'public static ___ void printArray(E[] input) { ... }',
      options: [
        'Setelah nama method printArray',
        'Tepat sebelum tipe return (void)',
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
        'Mengapa pemanggilan w.setCargo("New Item") pada method inspectWagon(ModernWagon<?> w) menyebabkan Compile-Time Error?',
      options: [
        'Karena Wildcard <?> hanya mengizinkan operasi baca (read-only) untuk mencegah korupsi tipe',
        'Karena tipe String tidak bisa dimasukkan ke dalam class ModernWagon',
        'Karena method static tidak boleh mengakses parameter objek',
        'Karena Wildcard hanya mendukung tipe primitif int dan double',
      ],
      correctIndex: 0,
      explanation:
        'Sesuai prinsip Get-and-Put, compiler tidak mengetahui tipe pasti di balik <?> sehingga operasi tulis ditolak agar tidak merusak integritas tipe (misalnya memasukkan String ke ModernWagon<Integer>).',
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
        'Enum menjamin Type Safety dengan membatasi pilihan hanya pada daftar konstanta tetap yang diperiksa compiler, sehingga kesalahan penulisan langsung dicegah.',
    },
  ],
};
