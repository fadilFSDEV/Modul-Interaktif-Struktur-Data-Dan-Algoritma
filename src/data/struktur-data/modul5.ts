import type { ModuleDefinition } from '../../types';

export const strukturDataModul5: ModuleDefinition = {
  labId: 'struktur-data',
  id: 5,
  code: 'Modul 05',
  title: 'HashMap & Hashing',
  shortTitle: 'HashMap',
  subtitle: 'Pemetaan Key-Value O(1), Kapasitas Awal, Collision Handling, & 8 Method Utilitas',
  keywords: ['HashMap<K,V>', 'Hash Function', 'Separate Chaining', 'Linear Probing', 'entrySet()'],
  learningGoal:
    'Memahami arsitektur Hash Table dan fungsi hashing O(1), strategi penanganan Collision (Separate Chaining vs Linear Probing), perilaku nilai balik operasi put/replace/get/remove, serta 8 method utilitas HashMap.',
  concepts: [
    {
      title: 'Pemetaan Key-Value & Fungsi Hashing O(1)',
      summary:
        'HashMap mengolah Key unik melalui Hash Function menjadi nomor indeks bucket pada array internal, sehingga operasi put(), get(), remove(), dan containsKey() rata-rata berjalan konstan O(1).',
      analogy:
        'Layanan penitipan koper stasiun: masukkan kode klaim (Key), petugas langsung membuka nomor loker penyimpanan tanpa perlu memeriksa loker dari nomor 1.',
    },
    {
      title: 'Collision: Separate Chaining vs Linear Probing',
      summary:
        'Ketika dua Key berbeda menghasilkan indeks bucket yang sama (Collision), Separate Chaining merangkainya sebagai Linked List/Tree dalam satu bucket, sedangkan Linear Probing mencari slot kosong berikutnya.',
      analogy:
        'Separate Chaining seperti beberapa map gantung di dalam satu laci loker; Linear Probing seperti menaruh koper di loker kosong terdekat sebelah kanannya.',
    },
    {
      title: 'put() vs replace() & Iterasi entrySet()',
      summary:
        'put() menambah data baru atau menimpa nilai lama, sedangkan replace() hanya memperbarui jika Key sudah ada. entrySet() membaca pasangan Key dan Value sekaligus dalam satu lintasan efisien.',
      analogy:
        'replace() seperti formulir revisi tiket yang ditolak jika kode tiketnya belum pernah terdaftar.',
    },
  ],
  lessonIntro: [
    {
      id: 'sd5-hashing',
      title: 'Definisi HashMap, Fungsi Hashing & Penentuan Kapasitas Awal',
      paragraphs: [
        'HashMap<K, V> adalah implementasi antarmuka Map di Java yang menyimpan pasangan Key (kunci unik) dan Value (data). Alih-alih memindai elemen satu per satu seperti ArrayList atau LinkedList (O(n)), HashMap menghitung hashCode() dari Key lalu memetakannya ke indeks array internal (disebut bucket) sehingga pencarian data rata-rata tuntas dalam waktu konstan O(1).',
        'Secara default, new HashMap<>() memulai kapasitas awalnya dari 16 bucket dengan load factor 0.75. Apabila kita sudah mengetahui estimasi jumlah item (misalnya katalog restoran berisi puluhan menu), kita dapat menentukan kapasitas awal seperti new HashMap<>(50) untuk meminimalkan operasi rehashing (pembuatan ulang tabel bucket yang lebih besar).',
      ],
      analogy:
        'Bayangkan loket pengambilan barang temuan di bandara: kode klaim "TKT002" langsung dikonversi menjadi "Loker #6", sehingga waktu ambil barang tetap secepat kilat baik saat ada 10 barang maupun 100.000 barang.',
      table: {
        caption: '5 Karakteristik Utama Struktur Data HashMap di Java',
        headers: ['Karakteristik', 'Penjelasan Teknis'],
        rows: [
          ['1. Akses Rata-Rata O(1)', 'Operasi put, get, remove, dan containsKey bekerja dalam waktu konstan rata-rata O(1).'],
          ['2. Key Unik, Value Boleh Sama', 'Memasukkan Key yang sudah ada menggunakan put() akan menimpa Value lamanya; namun beberapa Key berbeda boleh memiliki Value yang sama.'],
          ['3. Tidak Menjamin Urutan', 'Urutan elemen saat diiterasi bergantung pada posisi hash bucket, bukan urutan waktu penyisipan (gunakan LinkedHashMap bila butuh urutan).'],
          ['4. Mendukung Nilai null', 'Mengizinkan maksimal 1 null sebagai Key (disimpan di bucket 0) serta banyak null sebagai Value.'],
          ['5. Tidak Thread-Safe', 'Tidak disinkronisasi secara bawaan; untuk akses paralel multi-thread gunakan ConcurrentHashMap atau Collections.synchronizedMap().'],
        ],
      },
    },
    {
      id: 'sd5-collision',
      title: 'Collision Handling: Separate Chaining vs Open Addressing (Linear Probing)',
      paragraphs: [
        'Karena jumlah kemungkinan Key jauh lebih besar daripada jumlah slot bucket array, pasti ada kondisi di mana dua Key berbeda menghasilkan indeks bucket yang sama—peristiwa ini disebut Collision (tabrakan hash). HashMap modern menangani Collision tanpa kehilangan data menggunakan salah satu dari dua strategi klasik:',
      ],
      bullets: [
        'Separate Chaining (Digunakan oleh Java HashMap): Setiap slot bucket dapat menampung rantai simpul (Linked List, dan otomatis ditingkatkan menjadi Balanced Red-Black Tree di Java 8+ bila satu bucket melampaui ambang panjang rantai). Saat terjadi tabrakan, pasangan Key-Value baru ditambahkan ke rantai bucket tersebut.',
        'Open Addressing — Linear Probing: Seluruh elemen disimpan langsung di dalam slot array utama tanpa Linked List. Jika indeks hasil hash h(k) sudah terisi, algoritma memeriksa slot berikutnya secara berurutan (h(k)+1, h(k)+2, ... mod M) hingga menemukan slot kosong.',
      ],
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Kalkulasi Hash & Visualisasi Collision Bucket',
    description:
      'Masukkan berbagai pasangan Key-Value untuk melihat perhitungan indeks bucket hash(key) % capacity secara langsung, lalu bandingkan cara kerja Separate Chaining dengan Linear Probing.',
    tasks: [
      'Masukkan dua Key berbeda yang jatuh ke nomor bucket sama untuk mengamati terjadinya Collision.',
      'Bandingkan mode Separate Chaining (rantai node di dalam bucket) dengan Linear Probing (bergeser ke slot kosong berikutnya).',
      'Uji pemanggilan put() menggunakan Key yang sudah terdaftar untuk melihat pembaruan (overwrite) Value.',
    ],
  },
  lessonDeepDive: [
    {
      id: 'sd5-ops',
      title: 'Perilaku Return Value Operasi Dasar & 8 Method Utilitas HashMap',
      paragraphs: [
        'Banyak bug pemula muncul karena menganggap put() dan replace() bekerja identik, atau lupa memeriksa nilai null dari get(). Perhatikan perilaku nilai kembalian (return value) dari operasi-operasi dasar HashMap pada contoh berikut:',
      ],
      codeExamples: [
        {
          title: 'Perbedaan Nilai Balik put(), replace(), get(), remove(), dan clear()',
          code: `import java.util.HashMap;

public class HashMapOperationsDemo {
    public static void main(String[] args) {
        HashMap<Integer, String> days = new HashMap<>(50); // Kapasitas awal 50

        days.put(1, "Senin");
        String oldVal = days.put(1, "Monday"); // Menimpa & mengembalikan "Senin"

        // replace() pada key yang ADA -> memperbarui & mengembalikan nilai lama ("Monday")
        days.replace(1, "Senin Baru");

        // replace() pada key yang BELUM ADA (5) -> mengembalikan null & TIDAK menambah data!
        String gagalReplace = days.replace(5, "Jumat"); // null, ukuran map tetap 1

        String hasilCari = days.get(99); // Mengembalikan null jika key tidak ditemukan
        String dihapus = days.remove(1); // Menghapus key 1 & mengembalikan "Senin Baru"
        days.clear();                    // Mengosongkan seluruh isi HashMap
    }
}`,
          caption:
            'Gunakan put() untuk menambah/menimpa data, dan gunakan replace() ketika Anda hanya ingin memperbarui data yang sudah pasti terdaftar.',
        },
        {
          title: 'Iterasi Seluruh Pasangan Key-Value Sekaligus dengan entrySet()',
          code: `HashMap<String, String> passengers = new HashMap<>();
passengers.put("KA001", "Andi");
passengers.put("KA002", "Budi");

for (Map.Entry<String, String> entry : passengers.entrySet()) {
    System.out.println(entry.getKey() + " -> " + entry.getValue());
}`,
        },
      ],
      table: {
        caption: '8 Method Utilitas Penting pada Java HashMap Beserta Kompleksitasnya',
        headers: ['Method', 'Kompleksitas', 'Kegunaan & Catatan Teknis'],
        rows: [
          ['containsKey(key)', 'O(1) rata-rata', 'Mengecek apakah Key tertentu sudah terdaftar di dalam map lewat fungsi hash.'],
          ['containsValue(val)', 'O(n)', 'Lebih lambat karena harus memindai seluruh bucket satu per satu untuk mencocokkan Value.'],
          ['size()', 'O(1)', 'Mengembalikan jumlah pasangan Key-Value yang saat ini tersimpan.'],
          ['isEmpty()', 'O(1)', 'Mengembalikan true apabila HashMap tidak menyimpan satu pun entry.'],
          ['keySet()', 'O(1) view / O(n) iterasi', 'Mengembalikan himpunan unik (Set<K>) seluruh Key di dalam map.'],
          ['values()', 'O(1) view / O(n) iterasi', 'Mengembalikan koleksi (Collection<V>) seluruh Value (termasuk jika ada duplikat).'],
          ['entrySet()', 'O(1) view / O(n) iterasi', 'Cara paling efisien mengiterasi Key dan Value bersamaan tanpa memanggil get(key) berulang.'],
          ['clone()', 'O(n)', 'Membuat salinan dangkal (shallow copy) dari struktur HashMap; objek K dan V di dalamnya tidak ikut diduplikasi mendalam.'],
        ],
      },
      prosCons: {
        title: 'Kelebihan & Batasan Struktur Data HashMap',
        pros: [
          'Kecepatan akses pencarian, tambah, ubah, dan hapus O(1) jauh melampaui pencarian linear O(n) pada List.',
          'Fleksibel memetakan kunci bertipe String/ID langsung ke objek kompleks seperti MenuItem.',
        ],
        cons: [
          'Tidak memelihara urutan elemen maupun pencarian rentang (range query seperti "harga antara 10–20 ribu" lebih cocok memakai TreeMap).',
          'Key kustom wajib mengimplementasikan hashCode() dan equals() secara konsisten agar bucket tetap ditemukan.',
        ],
      },
    },
  ],
  codelab: {
    title: 'Codelab 5: TicketManagement',
    fileName: 'TicketManagement.java',
    context:
      'Lengkapi program manajemen tiket berbasis HashMap<String, String> untuk menyimpan pasangan ID tiket dan nama penumpang, menampilkan seluruh entry via entrySet(), mencari, memeriksa ketersediaan key, dan menghapus tiket.',
    instructions:
      'Isi 8 bagian rumpang pada operasi inti HashMap sesuai Modul 5, lalu klik Periksa & Jalankan.',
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
        hint: 'Gunakan put(key, value) untuk menyimpan pasangan data ke HashMap.',
        widthCh: 6,
      },
      b3: {
        id: 'b3',
        acceptedAnswers: ['entrySet'],
        placeholder: 'method',
        hint: 'Gunakan entrySet() untuk mengiterasi seluruh objek Map.Entry.',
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
        hint: 'Ambil Value (Nama Penumpang) dari objek Map.Entry.',
        widthCh: 10,
      },
      b6: {
        id: 'b6',
        acceptedAnswers: ['get'],
        placeholder: 'method',
        hint: 'Cari nama penumpang berdasarkan Ticket ID dengan get(key).',
        widthCh: 6,
      },
      b7: {
        id: 'b7',
        acceptedAnswers: ['containsKey'],
        placeholder: 'method',
        hint: 'Periksa apakah Ticket ID terdaftar di HashMap menggunakan containsKey().',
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
  challenge: {
    title: 'Demo Modul 5: Food Ordering System — Menu Management Lengkap (6 Operasi HashMap)',
    projectName: 'Proyek Food Ordering System (Modul 5)',
    scenario:
      'Bangun modul manajemen inventaris & harga menu restoran menggunakan HashMap<String, MenuItem> sesuai spesifikasi penuh Demo Modul 5. Setiap MenuItem memiliki nama, FoodCategory, stok, dan harga, serta dikelola melalui keenam operasi wajib: tambah menu, tampilkan seluruh menu & total item, cari menu, tambah stok (cetak stok lama → baru), perbarui harga (cetak harga lama → baru), dan hapus menu.',
    requirements: [
      'Buat enum FoodCategory { FOOD, BEVERAGE, DESSERT } dan class MenuItem (name, category, stock, price).',
      'Simpan katalog dalam HashMap<String, MenuItem> menuMap = new HashMap<>().',
      'Implementasikan addMenuItem(MenuItem item) memakai put() dan displayMenuItems() memakai entrySet() + size().',
      'Implementasikan searchMenuItem(String name) memakai get() lengkap dengan penanganan jika menu tidak ditemukan.',
      'Implementasikan addStock(String name, int extra), updateMenuPrice(String name, double newPrice) (mencetak perubahan nilai sebelum → sesudah), serta removeMenuItem(String name) memakai remove().',
    ],
    starterCode: `import java.util.HashMap;
import java.util.Map;

public class MenuManagerM5 {
    enum FoodCategory { FOOD, BEVERAGE, DESSERT }

    static class MenuItem {
        String name;
        FoodCategory category;
        int stock;
        double price;

        MenuItem(String name, FoodCategory category, int stock, double price) {
            this.name = name;
            this.category = category;
            this.stock = stock;
            this.price = price;
        }
    }

    private HashMap<String, MenuItem> menuMap = new HashMap<>();

    // 1. Tambah menu dengan put()
    public void addMenuItem(MenuItem item) { }

    // 2. Tampilkan semua menu dengan entrySet() & total size()
    public void displayMenuItems() { }

    // 3. Cari menu dengan get()
    public void searchMenuItem(String name) { }

    // 4. Tambah stok dengan containsKey() & cetak stok sebelum -> sesudah
    public void addStock(String name, int extra) { }

    // 5. Perbarui harga menu & cetak harga sebelum -> sesudah
    public void updateMenuPrice(String name, double newPrice) { }

    // 6. Hapus menu dengan remove()
    public void removeMenuItem(String name) { }

    public static void main(String[] args) {
        // TODO: Uji keenam operasi HashMap di atas
    }
}`,
    solutionCode: `import java.util.HashMap;
import java.util.Map;

public class MenuManagerM5 {
    enum FoodCategory { FOOD, BEVERAGE, DESSERT }

    static class MenuItem {
        String name;
        FoodCategory category;
        int stock;
        double price;

        MenuItem(String name, FoodCategory category, int stock, double price) {
            this.name = name;
            this.category = category;
            this.stock = stock;
            this.price = price;
        }
    }

    private HashMap<String, MenuItem> menuMap = new HashMap<>();

    public void addMenuItem(MenuItem item) {
        menuMap.put(item.name, item);
    }

    public void displayMenuItems() {
        System.out.println("=== MENU INVENTORY (" + menuMap.size() + " items) ===");
        for (Map.Entry<String, MenuItem> entry : menuMap.entrySet()) {
            MenuItem m = entry.getValue();
            System.out.println("- " + entry.getKey() + " [" + m.category + "] | Stok: " + m.stock + " | Rp " + m.price);
        }
    }

    public void searchMenuItem(String name) {
        MenuItem found = menuMap.get(name);
        if (found != null) {
            System.out.println("Found: " + found.name + " (Stok: " + found.stock + ", Rp " + found.price + ")");
        } else {
            System.out.println("Menu '" + name + "' tidak ditemukan.");
        }
    }

    public void addStock(String name, int extra) {
        if (menuMap.containsKey(name)) {
            MenuItem item = menuMap.get(name);
            int before = item.stock;
            item.stock += extra;
            System.out.println("Update Stok " + name + ": " + before + " -> " + item.stock);
        }
    }

    public void updateMenuPrice(String name, double newPrice) {
        if (menuMap.containsKey(name)) {
            MenuItem item = menuMap.get(name);
            double oldPrice = item.price;
            item.price = newPrice;
            menuMap.replace(name, item);
            System.out.println("Update Harga " + name + ": Rp " + oldPrice + " -> Rp " + item.price);
        }
    }

    public void removeMenuItem(String name) {
        MenuItem removed = menuMap.remove(name);
        System.out.println(removed != null ? "Menu dihapus: " + name : "Gagal hapus: " + name);
    }

    public static void main(String[] args) {
        MenuManagerM5 manager = new MenuManagerM5();
        manager.addMenuItem(new MenuItem("ChickenMac", FoodCategory.FOOD, 15, 18000.0));
        manager.addMenuItem(new MenuItem("MatchaLatte", FoodCategory.BEVERAGE, 10, 15000.0));
        manager.displayMenuItems();
        manager.searchMenuItem("ChickenMac");
        manager.addStock("ChickenMac", 5);
        manager.updateMenuPrice("MatchaLatte", 16500.0);
        manager.removeMenuItem("MatchaLatte");
        manager.displayMenuItems();
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Menyertakan FoodCategory pada MenuItem dan menyimpan ke HashMap dengan put()',
        anyPatterns: ['FoodCategory[\\s\\S]*menuMap\\.put\\('],
      },
      {
        id: 'r2',
        label: 'Menampilkan daftar menu dengan iterasi entrySet() dan mencari dengan get()',
        anyPatterns: ['menuMap\\.entrySet\\(\\)[\\s\\S]*menuMap\\.get\\(|menuMap\\.get\\([\\s\\S]*menuMap\\.entrySet\\(\\)'],
      },
      {
        id: 'r3',
        label: 'Memvalidasi menu dengan containsKey() untuk pembaruan stok (addStock)',
        anyPatterns: ['menuMap\\.containsKey\\('],
      },
      {
        id: 'r4',
        label: 'Menyediakan fitur pembaruan harga menu (updateMenuPrice)',
        anyPatterns: ['updateMenuPrice\\s*\\('],
      },
      {
        id: 'r5',
        label: 'Menyediakan fitur penghapusan menu menggunakan menuMap.remove()',
        anyPatterns: ['menuMap\\.remove\\('],
      },
    ],
    expectedOutput: [
      '=== MENU INVENTORY (2 items) ===',
      '- ChickenMac [FOOD] | Stok: 15 | Rp 18000.0',
      '- MatchaLatte [BEVERAGE] | Stok: 10 | Rp 15000.0',
      'Found: ChickenMac (Stok: 15, Rp 18000.0)',
      'Update Stok ChickenMac: 15 -> 20',
      'Update Harga MatchaLatte: Rp 15000.0 -> Rp 16500.0',
      'Menu dihapus: MatchaLatte',
      '=== MENU INVENTORY (1 items) ===',
      '- ChickenMac [FOOD] | Stok: 20 | Rp 18000.0',
    ],
  },
  quiz: [
    {
      id: 'm5-q1',
      question: 'Apa yang terjadi jika kita memanggil put("KA001", "Siti") padahal key "KA001" sudah ada dengan value "Andi"?',
      options: [
        'HashMap menyimpan dua entry dengan key "KA001"',
        'Value lama ("Andi") ditimpa menjadi "Siti" dan put() mengembalikan nilai lama ("Andi")',
        'Program melempar DuplicateKeyException',
        'Operasi diabaikan dan nilai tetap "Andi"',
      ],
      correctIndex: 1,
      explanation:
        'Setiap Key pada HashMap bersifat unik. Memanggil put() pada key yang sudah ada mengganti value lamanya dan mengembalikan value sebelum diganti.',
    },
    {
      id: 'm5-q2',
      question: 'Apa perbedaan utama antara put(key, value) dan replace(key, value) ketika key belum ada di dalam HashMap?',
      options: [
        'put() menambahkan entry baru, sedangkan replace() mengembalikan null dan tidak menambahkan apa pun',
        'replace() menambahkan entry baru, sedangkan put() gagal',
        'Keduanya selalu menambahkan entry baru',
        'replace() menghapus seluruh isi HashMap',
      ],
      correctIndex: 0,
      explanation:
        'replace() hanya memperbarui nilai apabila key tersebut sudah terdaftar di map; jika belum ada, map tetap tidak berubah dan mengembalikan null.',
    },
    {
      id: 'm5-q3',
      question: 'Mengapa operasi containsValue(value) pada HashMap memiliki kompleksitas O(n) lebih lambat dibanding containsKey(key) O(1)?',
      options: [
        'Karena Value selalu bertipe String panjang',
        'Karena Hashing memetakan bucket berdasarkan Key, sehingga mencari Value harus memindai isi seluruh bucket satu per satu',
        'Karena containsValue() otomatis menyortir seluruh map dulu',
        'Karena Java HashMap tidak mengizinkan duplikasi Value',
      ],
      correctIndex: 1,
      explanation:
        'Fungsi hash dihitung dari Key untuk melompat langsung ke indeks bucket dalam O(1). Sebaliknya, pencarian berdasarkan Value harus memeriksa setiap entry O(n).',
    },
    {
      id: 'm5-q4',
      question: 'Pada strategi Collision Handling Open Addressing (Linear Probing), apa yang dilakukan ketika bucket hasil hash sudah terisi?',
      options: [
        'Membuat Linked List di dalam bucket yang sama',
        'Memeriksa slot indeks berikutnya secara berurutan (index + 1, + 2, ...) hingga menemukan slot kosong',
        'Menghapus data lama agar data baru bisa masuk',
        'Menggandakan nilai key secara otomatis',
      ],
      correctIndex: 1,
      explanation:
        'Linear Probing menyimpan data langsung di slot array; ketika slot target penuh, sistem memeriksa indeks berikutnya secara linier sampai menemukan slot kosong.',
    },
    {
      id: 'm5-q5',
      question: 'Manakah pernyataan yang BENAR mengenai karakteristik HashMap di Java?',
      options: [
        'Menjamin urutan data sesuai urutan penyisipan dan Thread-Safe secara default',
        'Tidak menjamin urutan data, mengizinkan 1 null Key dan banyak null Value, serta tidak Thread-Safe',
        'Tidak mengizinkan nilai Value yang sama (duplikat)',
        'Method clone() melakukan deep copy atas seluruh objek di dalamnya',
      ],
      correctIndex: 1,
      explanation:
        'HashMap bersifat tidak berurutan, mengizinkan maksimal satu null sebagai Key dan beberapa null sebagai Value, tidak Thread-Safe, serta clone()-nya bersifat shallow copy.',
    },
  ],
};
