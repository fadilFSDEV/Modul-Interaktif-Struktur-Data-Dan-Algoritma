import type { ModuleDefinition } from '../../types';

export const strukturDataModul4: ModuleDefinition = {
  labId: 'struktur-data',
  id: 4,
  code: 'Modul 04',
  title: 'Tree, BST & AVL',
  shortTitle: 'Tree & BST',
  subtitle: '13 Terminologi Pohon, Representasi Array 1-Indexed, Deletion BST, AVL, & Traversal',
  keywords: ['Binary Tree', 'BST Deletion', 'Array BST (2i, 2i+1)', 'AVL Balance Factor', 'Traversal'],
  learningGoal:
    'Menguasai 13 terminologi hierarkis Tree, klasifikasi Binary Tree, representasi BST berbasis Node maupun Array 1-indexed, tiga skenario penghapusan (Successor vs Predecessor), Balance Factor AVL, serta traversal Preorder, Inorder, dan Postorder.',
  concepts: [
    {
      title: 'Aturan Binary Search Tree & 3 Kasus Delete',
      summary:
        'Semua nilai di subtree kiri selalu lebih kecil dari parent dan semua nilai di subtree kanan selalu lebih besar. Saat menghapus node beranak dua, nilainya digantikan oleh In-Order Successor (minimum kanan) atau In-Order Predecessor (maksimum kiri).',
      analogy:
        'Seperti struktur organisasi: jika kepala divisi berhalangan dan punya dua wakil cabang, pengganti terdekat dipilih dari pejabat paling junior di cabang kanan atau paling senior di cabang kiri.',
    },
    {
      title: 'AVL Tree & Balance Factor {-1, 0, 1}',
      summary:
        'BST biasa dapat miring (Skewed) menjadi O(n) jika data masuk berurutan. AVL Tree memantau Balance Factor = height(left) - height(right) agar selalu berada pada {-1, 0, 1}.',
      analogy:
        'Timbangan dahan pohon: begitu selisih tinggi dahan kiri dan kanan mencapai 2 level, pohon langsung melakukan rotasi penyeimbangan.',
    },
    {
      title: 'Preorder, Inorder & Postorder Traversal',
      summary:
        'Preorder (Root-Left-Right) merekam struktur hierarki, Inorder (Left-Root-Right) mencetak elemen BST secara terurut menaik, dan Postorder (Left-Right-Root) memproses anak sebelum induk.',
      analogy:
        'Menelusuri silsilah keluarga: catat orang tua dulu (Preorder), urutkan dari cabang kiri ke kanan (Inorder), atau selesaikan urusan anak-cucu sebelum orang tua (Postorder).',
    },
  ],
  lessonIntro: [
    {
      id: 'sd4-terminology',
      title: 'Konsep Hierarki Tree, 13 Terminologi (A–M) & Klasifikasi Binary Tree',
      paragraphs: [
        'Tree adalah struktur data non-linear berbentuk hierarki yang memodelkan hubungan parent–child tanpa siklus (acyclic). Berbeda dari LinkedList yang hanya punya satu jalur lurus, sebuah simpul pada Tree dapat bercabang ke banyak simpul anak di bawahnya.',
        'Pada Binary Tree, setiap node dibatasi maksimal memiliki dua anak, serta berlaku aturan orientasi ketat (Left-Right Orientation Rule): meskipun sebuah node hanya memiliki satu anak, posisi Left Child dan Right Child tetap dibedakan secara struktural.',
      ],
      analogy:
        'Bayangkan Silsilah Keluarga (Family Tree): kakek buyut berada di puncak sebagai Root, orang tua yang memiliki anak adalah Internal Node, cucu yang belum memiliki keturunan adalah Leaf, dan saudara kandung seayah-ibu adalah Sibling.',
      table: {
        caption: '13 Terminologi Utama Struktur Data Tree (A – M)',
        headers: ['Kode & Istilah', 'Definisi pada Struktur Pohon'],
        rows: [
          ['A. Node', 'Entitas dasar dalam Tree yang menyimpan nilai data dan referensi ke anak-anaknya.'],
          ['B. Root', 'Simpul paling puncak pada Tree yang tidak memiliki parent (hanya ada satu Root).'],
          ['C. Child', 'Simpul yang terhubung langsung satu tingkat di bawah suatu simpul parent.'],
          ['D. Leaf (External Node)', 'Simpul paling ujung bawah yang tidak memiliki anak sama sekali (degree anak = 0).'],
          ['E. Internal Node', 'Simpul yang memiliki minimal satu anak (termasuk Root jika Tree punya lebih dari 1 simpul).'],
          ['F. Edge', 'Garis/tautan langsung yang menghubungkan satu parent dengan satu child (Tree dengan N node punya N - 1 edge).'],
          ['G. Level', 'Tingkatan generasi simpul dihitung dari Root (Root berada pada Level 0 atau 1 sesuai konvensi).'],
          ['H. Depth', 'Jumlah edge dari Root menuju suatu node tertentu (Depth dari Root = 0).'],
          ['I. Height', 'Jumlah edge pada jalur terpanjang dari suatu node turun menuju Leaf terdalamnya (Height dari Leaf = 0).'],
          ['J. Subtree', 'Bagian dari Tree yang terdiri atas suatu simpul beserta seluruh keturunannya sebagai pohon kecil mandiri.'],
          ['K. Sibling', 'Simpul-simpul yang memiliki parent langsung yang sama.'],
          ['L. Ancestor', 'Seluruh simpul leluhur pada jalur dari parent naik hingga mencapai Root.'],
          ['M. Descendant', 'Seluruh simpul keturunan yang berada di bawah subtree suatu node.'],
        ],
      },
      bullets: [
        'Klasifikasi Berdasarkan Jumlah Anak — Full Binary Tree: setiap node memiliki tepat 0 atau 2 anak (tidak ada anak tunggal). Skewed Binary Tree: seluruh node hanya tumbuh miring ke satu arah (Left-Skewed atau Right-Skewed) sehingga terdegradasi menyerupai LinkedList.',
        'Klasifikasi Berdasarkan Kelengkapan Level — Complete Binary Tree: seluruh level terisi penuh kecuali mungkin level terakhir yang wajib terisi rapat dari kiri ke kanan tanpa celah. Perfect Binary Tree: seluruh internal node memiliki tepat 2 anak dan seluruh leaf berada pada level kedalaman yang sama ($2^{h+1} - 1$ simpul).',
      ],
    },
    {
      id: 'sd4-bst',
      title: 'Binary Search Tree: Representasi Array 1-Indexed & 3 Skenario Deletion',
      paragraphs: [
        'Binary Search Tree (BST) menerapkan aturan pengurutan biner: setiap nilai di subtree kiri selalu lebih kecil dari parent, dan setiap nilai di subtree kanan selalu lebih besar. Selain menggunakan objek Node dengan pointer left dan right, BST juga dapat disimpan di dalam Array 1-Indexed: Root diletakkan pada indeks 1, anak kiri dari indeks i berada pada indeks 2 * i, dan anak kanan berada pada indeks 2 * i + 1.',
        'Sebagai contoh, penyisipan berurutan {50, 30, 70, 20, 40, 60, 80, 25} ke Array 1-Indexed menempatkan: 50 di [1], 30 di [2], 70 di [3], 20 di [4], 40 di [5], 60 di [6], 80 di [7], dan 25 (anak kanan dari 20 di indeks 4) tepat di indeks [9] karena 2 * 4 + 1 = 9 (sementara indeks [8] tetap kosong/null).',
        'Operasi paling krusial pada BST adalah Penghapusan (Deletion), yang terbagi menjadi tiga kasus berdasarkan jumlah anak dari node yang dihapus:',
      ],
      bullets: [
        'Kasus 1 — Node Tanpa Anak (Leaf, misal hapus 25): Langsung putuskan referensi dari parent menjadi null.',
        'Kasus 2 — Node dengan 1 Anak (misal hapus 20 yang hanya punya anak kanan 25): Hubungkan parent langsung ke anak tunggal tersebut.',
        'Kasus 3 — Node dengan 2 Anak (misal hapus 30 yang mengapit 20-25 di kiri dan 40 di kanan): Gantikan nilai 30 dengan In-Order Successor (nilai terkecil di subtree kanan, yaitu 40) ATAU In-Order Predecessor (nilai terbesar di subtree kiri, yaitu 25), kemudian hapus node pengganti dari posisi lamanya.',
      ],
      codeExample: {
        title: 'Implementasi Lengkap BST Rekursif (Insert, Search, Min/Max & 3 Kasus Delete)',
        code: `public class IntBST {
    static class Node {
        int key;
        Node left, right;
        Node(int key) { this.key = key; }
    }

    private Node root;

    public void insert(int key) { root = insertRec(root, key); }

    private Node insertRec(Node node, int key) {
        if (node == null) return new Node(key);
        if (key < node.key) node.left = insertRec(node.left, key);
        else if (key > node.key) node.right = insertRec(node.right, key);
        return node;
    }

    public boolean search(int key) { return searchRec(root, key); }

    private boolean searchRec(Node node, int key) {
        if (node == null) return false;
        if (key == node.key) return true;
        return key < node.key ? searchRec(node.left, key) : searchRec(node.right, key);
    }

    private int findMinRec(Node node) {
        return node.left == null ? node.key : findMinRec(node.left);
    }

    private int findMaxRec(Node node) {
        return node.right == null ? node.key : findMaxRec(node.right);
    }

    public void delete(int key) { root = deleteRec(root, key); }

    private Node deleteRec(Node node, int key) {
        if (node == null) return null;

        if (key < node.key) {
            node.left = deleteRec(node.left, key);
        } else if (key > node.key) {
            node.right = deleteRec(node.right, key);
        } else {
            // Kasus 1 & 2: 0 anak atau hanya 1 anak
            if (node.left == null) return node.right;
            if (node.right == null) return node.left;

            // Kasus 3: 2 anak -> ganti dengan In-Order Successor (minimum di subtree kanan)
            node.key = findMinRec(node.right);
            node.right = deleteRec(node.right, node.key);
        }
        return node;
    }
}`,
        caption:
          'Baik In-Order Successor (findMinRec(node.right)) maupun In-Order Predecessor (findMaxRec(node.left)) sama-sama menjaga validitas aturan BST.',
      },
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Eksplorasi BST, Balance Factor AVL & Traversal',
    description:
      'Sisipkan dan hapus simpul pada BST untuk melihat perubahan struktur pohon secara visual, periksa Balance Factor AVL {-1, 0, 1}, serta jalankan animasi Preorder, Inorder, dan Postorder.',
    tasks: [
      'Sisipkan urutan 50, 30, 70, 20, 40, 60, 80, 25 lalu jalankan Inorder Traversal—perhatikan hasilnya selalu terurut menaik!',
      'Masukkan data menaik 10, 20, 30, 40 untuk mengamati terbentuknya Skewed Tree dan pelanggaran Balance Factor AVL.',
      'Hapus simpul 30 (memiliki 2 anak) dan amati proses penggantian oleh In-Order Successor.',
    ],
  },
  lessonDeepDive: [
    {
      id: 'sd4-avl-traversal',
      title: 'AVL Balance Factor & Pelacakan 3 Metode Tree Traversal',
      paragraphs: [
        'Ketika elemen dimasukkan dalam keadaan sudah terurut (misalnya 10, 20, 30, 40), BST biasa tumbuh memanjang ke kanan (Right-Skewed) sehingga kompleksitas pencarian merosot dari O(log n) menjadi O(n). AVL Tree mencegahnya dengan menghitung Balance Factor(N) = height(N.left) - height(N.right) di setiap node. Jika nilainya keluar dari {-1, 0, 1} (misalnya +2 atau -2), AVL melakukan rotasi penyeimbangan.',
        'Untuk menelusuri seluruh node pada Binary Tree tepat satu kali, perhatikan perbandingan kode dan jejak kunjungan pada pohon A dengan anak kiri B (beranak D dan E) serta anak kanan C:',
      ],
      codeExample: {
        title: 'Implementasi Rekursif Preorder, Inorder, dan Postorder Traversal',
        code: `// Misal struktur pohon: Root A -> Left B(D, E), Right C
void preorderRec(Node node) { // Root -> Left -> Right  | Output: A B D E C
    if (node == null) return;
    System.out.print(node.data + " ");
    preorderRec(node.left);
    preorderRec(node.right);
}

void inorderRec(Node node) {  // Left -> Root -> Right  | Output: D B E A C
    if (node == null) return;
    inorderRec(node.left);
    System.out.print(node.data + " ");
    inorderRec(node.right);
}

void postorderRec(Node node) { // Left -> Right -> Root | Output: D E B C A
    if (node == null) return;
    postorderRec(node.left);
    postorderRec(node.right);
    System.out.print(node.data + " ");
}`,
      },
      table: {
        caption: 'Perbandingan Karakteristik 3 Metode Traversal Binary Tree',
        headers: ['Metode Traversal', 'Urutan Kunjungan', 'Jejak pada A(B(D,E), C)', 'Kegunaan Praktis'],
        rows: [
          ['Preorder', 'Root → Left → Right', 'A → B → D → E → C', 'Menduplikasi struktur pohon & serialisasi hierarki'],
          ['Inorder', 'Left → Root → Right', 'D → B → E → A → C', 'Menghasilkan elemen BST dalam urutan terurut menaik'],
          ['Postorder', 'Left → Right → Root', 'D → E → B → C → A', 'Menghapus/membebaskan subtree bawah sebelum induk & hitung ukuran folder'],
        ],
      },
      prosCons: {
        title: 'Kelebihan & Batasan Struktur Data BST / AVL',
        pros: [
          'Pencarian, penyisipan, dan penghapusan berjalan cepat O(log n) selama pohon tetap seimbang.',
          'Inorder traversal langsung menyajikan data terurut tanpa perlu memanggil algoritma sorting terpisah.',
        ],
        cons: [
          'BST standar tanpa penyeimbangan (self-balancing) rentan terdegradasi menjadi O(n) pada input terurut.',
          'Representasi BST berbasis array memboroskan banyak slot kosong (2^h) apabila pohon tidak seimbang.',
        ],
      },
    },
  ],
  codelab: {
    title: 'Codelab 4: TicketBST (Insert, Inorder, Search, Min/Max & Delete)',
    fileName: 'TicketBST.java',
    context:
      'Lengkapi sistem buku besar tiket berbasis Binary Search Tree (TIX-001 hingga TIX-004) lengkap dengan pembatalan tiket TIX-002 menggunakan algoritma deleteRec (In-Order Successor) sesuai Modul 4 hal. 33–35.',
    instructions:
      'Isi 12 bagian rumpang pada operasi insertRec, inorderRec, searchRec, findMinNode, dan deleteRec di bawah ini, lalu klik Periksa & Jalankan.',
    blanks: {
      b1: {
        id: 'b1',
        acceptedAnswers: ['null'],
        placeholder: 'val',
        hint: 'Base case insertRec: buat Node baru jika posisi root saat ini bernilai null.',
        widthCh: 6,
      },
      b2: {
        id: 'b2',
        acceptedAnswers: ['ticketCode'],
        placeholder: 'arg',
        hint: 'Teruskan parameter ticketCode ke konstruktor Node.',
        widthCh: 12,
      },
      b3: {
        id: 'b3',
        acceptedAnswers: ['left'],
        placeholder: 'dir',
        hint: 'Jika ticketCode lebih kecil (< 0), sisipkan secara rekursif ke cabang kiri (left).',
        widthCh: 6,
      },
      b4: {
        id: 'b4',
        acceptedAnswers: ['right'],
        placeholder: 'dir',
        hint: 'Jika ticketCode lebih besar (> 0), sisipkan secara rekursif ke cabang kanan (right).',
        widthCh: 7,
      },
      b5: {
        id: 'b5',
        acceptedAnswers: ['left'],
        placeholder: 'dir',
        hint: 'Inorder Traversal mengunjungi subtree kiri (left) terlebih dahulu.',
        widthCh: 6,
      },
      b6: {
        id: 'b6',
        acceptedAnswers: ['right'],
        placeholder: 'dir',
        hint: 'Setelah mencetak Root, Inorder mengunjungi subtree kanan (right).',
        widthCh: 7,
      },
      b7: {
        id: 'b7',
        acceptedAnswers: ['false'],
        placeholder: 'bool',
        hint: 'Jika pencarian mencapai null, kembalikan false.',
        widthCh: 7,
      },
      b8: {
        id: 'b8',
        acceptedAnswers: ['true'],
        placeholder: 'bool',
        hint: 'Jika kode tiket cocok (equals), kembalikan true.',
        widthCh: 6,
      },
      b9: {
        id: 'b9',
        acceptedAnswers: ['left'],
        placeholder: 'dir',
        hint: 'Nilai terkecil pada BST selalu berada di ujung paling kiri (current.left).',
        widthCh: 6,
      },
      b10: {
        id: 'b10',
        acceptedAnswers: ['root.right'],
        placeholder: 'node',
        hint: 'Jika root.left bernilai null saat penghapusan, kembalikan anak kanannya (root.right).',
        widthCh: 12,
      },
      b11: {
        id: 'b11',
        acceptedAnswers: ['root.left'],
        placeholder: 'node',
        hint: 'Jika root.right bernilai null saat penghapusan, kembalikan anak kirinya (root.left).',
        widthCh: 11,
      },
      b12: {
        id: 'b12',
        acceptedAnswers: ['root.right'],
        placeholder: 'subtree',
        hint: 'In-Order Successor dicari dari nilai minimum pada subtree kanan (root.right).',
        widthCh: 12,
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
      {
        lineNumber: 7,
        parts: [
          { type: 'text', value: '        if (ticketCode.compareTo(root.ticketCode) < 0) root.left = insertRec(root.' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: ', ticketCode);' },
        ],
      },
      {
        lineNumber: 8,
        parts: [
          { type: 'text', value: '        else if (ticketCode.compareTo(root.ticketCode) > 0) root.right = insertRec(root.' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: ', ticketCode);' },
        ],
      },
      { lineNumber: 9, parts: [{ type: 'text', value: '        return root;' }] },
      { lineNumber: 10, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 11, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 12, parts: [{ type: 'text', value: '    private void inorderRec(Node root) {' }] },
      { lineNumber: 13, parts: [{ type: 'text', value: '        if (root != null) {' }] },
      {
        lineNumber: 14,
        parts: [
          { type: 'text', value: '            inorderRec(root.' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '); System.out.print(root.ticketCode + " "); inorderRec(root.' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: ');' },
        ],
      },
      { lineNumber: 15, parts: [{ type: 'text', value: '        }' }] },
      { lineNumber: 16, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 17, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 18, parts: [{ type: 'text', value: '    private boolean searchRec(Node root, String ticketCode) {' }] },
      {
        lineNumber: 19,
        parts: [
          { type: 'text', value: '        if (root == null) return ' },
          { type: 'blank', blankId: 'b7' },
          { type: 'text', value: ';' },
        ],
      },
      {
        lineNumber: 20,
        parts: [
          { type: 'text', value: '        if (root.ticketCode.equals(ticketCode)) return ' },
          { type: 'blank', blankId: 'b8' },
          { type: 'text', value: ';' },
        ],
      },
      { lineNumber: 21, parts: [{ type: 'text', value: '        return ticketCode.compareTo(root.ticketCode) < 0 ? searchRec(root.left, ticketCode) : searchRec(root.right, ticketCode);' }] },
      { lineNumber: 22, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 23, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 24, parts: [{ type: 'text', value: '    private Node findMinNode(Node node) {' }] },
      {
        lineNumber: 25,
        parts: [
          { type: 'text', value: '        while (node.' },
          { type: 'blank', blankId: 'b9' },
          { type: 'text', value: ' != null) node = node.left; return node;' },
        ],
      },
      { lineNumber: 26, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 27, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 28, parts: [{ type: 'text', value: '    private Node deleteRec(Node root, String ticketCode) {' }] },
      { lineNumber: 29, parts: [{ type: 'text', value: '        if (root == null) return null;' }] },
      { lineNumber: 30, parts: [{ type: 'text', value: '        int cmp = ticketCode.compareTo(root.ticketCode);' }] },
      { lineNumber: 31, parts: [{ type: 'text', value: '        if (cmp < 0) root.left = deleteRec(root.left, ticketCode);' }] },
      { lineNumber: 32, parts: [{ type: 'text', value: '        else if (cmp > 0) root.right = deleteRec(root.right, ticketCode);' }] },
      { lineNumber: 33, parts: [{ type: 'text', value: '        else {' }] },
      {
        lineNumber: 34,
        parts: [
          { type: 'text', value: '            if (root.left == null) return ' },
          { type: 'blank', blankId: 'b10' },
          { type: 'text', value: ';' },
        ],
      },
      {
        lineNumber: 35,
        parts: [
          { type: 'text', value: '            if (root.right == null) return ' },
          { type: 'blank', blankId: 'b11' },
          { type: 'text', value: ';' },
        ],
      },
      {
        lineNumber: 36,
        parts: [
          { type: 'text', value: '            Node successor = findMinNode(' },
          { type: 'blank', blankId: 'b12' },
          { type: 'text', value: ');' },
        ],
      },
      { lineNumber: 37, parts: [{ type: 'text', value: '            root.ticketCode = successor.ticketCode;' }] },
      { lineNumber: 38, parts: [{ type: 'text', value: '            root.right = deleteRec(root.right, successor.ticketCode);' }] },
      { lineNumber: 39, parts: [{ type: 'text', value: '        }' }] },
      { lineNumber: 40, parts: [{ type: 'text', value: '        return root;' }] },
      { lineNumber: 41, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 42, parts: [{ type: 'text', value: '}' }] },
    ],
    expectedOutput: [
      'Booking TIX-003, TIX-001, TIX-004, TIX-002...',
      '=== SORTED TICKET LEDGER (Inorder) ===',
      'TIX-001 TIX-002 TIX-003 TIX-004 ',
      'Search TIX-002: Found | Search TIX-099: Not Found',
      'First ticket: TIX-001 | Last ticket: TIX-004',
      'Cancelling TIX-002...',
      'TIX-001 TIX-003 TIX-004 ',
      '',
      'Process finished with exit code 0',
    ],
  },
  challenge: {
    title: 'Demo Modul 4: Food Ordering System — MenuCatalog (General Tree) & OrderManager',
    projectName: 'Proyek Food Ordering System (Modul 4)',
    scenario:
      'Tambahkan katalog menu hierarkis ke dalam Food Ordering System menggunakan struktur General Tree pada class MenuCatalog, lalu integrasikan ke OrderManager melalui method displayMenuCatalog(). Root "Restaurant Menu" memiliki tiga cabang kategori (FOOD, BEVERAGE, DESSERT) yang masing-masing menaungi item menu restoran.',
    requirements: [
      'Buat class Node dengan atribut name (String) dan children (List<Node>) beserta method addChild(Node child).',
      'Pada konstruktor MenuCatalog, bangun root "Restaurant Menu" dengan cabang kategori FOOD, BEVERAGE, dan DESSERT beserta minimal satu item menu di dalamnya.',
      'Implementasikan method rekursif printCatalog(Node node, int depth) yang mencetak indentasi sesuai kedalaman diikuti nama node dan merekursi seluruh children.',
      'Buat method displayMenuCatalog() pada OrderManager yang mencetak header "=== MENU CATALOG ===" lalu mendelegasikan pencetakan pohon ke objek MenuCatalog.',
    ],
    starterCode: `import java.util.ArrayList;
import java.util.List;

public class MenuCatalogSystemM4 {
    static class Node {
        String name;
        List<Node> children = new ArrayList<>();
        Node(String name) { this.name = name; }
        void addChild(Node child) { children.add(child); }
    }

    static class MenuCatalog {
        Node root;

        public MenuCatalog() {
            // TODO 1: Inisialisasi root "Restaurant Menu" beserta cabang FOOD, BEVERAGE, DESSERT
        }

        public void printCatalog(Node node, int depth) {
            // TODO 2: Cetak indentasi sesuai depth + node.name, lalu rekursi ke setiap child
        }
    }

    static class OrderManager {
        private MenuCatalog catalog = new MenuCatalog();

        public void displayMenuCatalog() {
            // TODO 3: Cetak "=== MENU CATALOG ===" lalu tampilkan pohon katalog dari root
        }
    }

    public static void main(String[] args) {
        OrderManager manager = new OrderManager();
        manager.displayMenuCatalog();
    }
}`,
    solutionCode: `import java.util.ArrayList;
import java.util.List;

public class MenuCatalogSystemM4 {
    static class Node {
        String name;
        List<Node> children = new ArrayList<>();
        Node(String name) { this.name = name; }
        void addChild(Node child) { children.add(child); }
    }

    static class MenuCatalog {
        Node root;

        public MenuCatalog() {
            root = new Node("Restaurant Menu");

            Node food = new Node("FOOD");
            food.addChild(new Node("Ayam Krispi Bakar"));
            food.addChild(new Node("Nasi Goreng Spesial"));

            Node beverage = new Node("BEVERAGE");
            beverage.addChild(new Node("Es Teh Lemon"));
            beverage.addChild(new Node("Matcha Latte"));

            Node dessert = new Node("DESSERT");
            dessert.addChild(new Node("Puding Cokelat"));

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
    }

    static class OrderManager {
        private MenuCatalog catalog = new MenuCatalog();

        public void displayMenuCatalog() {
            System.out.println("=== MENU CATALOG ===");
            catalog.printCatalog(catalog.root, 0);
        }
    }

    public static void main(String[] args) {
        OrderManager manager = new OrderManager();
        manager.displayMenuCatalog();
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Menginisialisasi root "Restaurant Menu" pada MenuCatalog',
        anyPatterns: ['new\\s+Node\\s*\\(\\s*"Restaurant Menu"\\s*\\)'],
      },
      {
        id: 'r2',
        label: 'Menambahkan cabang kategori FOOD, BEVERAGE, dan DESSERT dengan addChild',
        anyPatterns: ['FOOD[\\s\\S]*BEVERAGE[\\s\\S]*DESSERT[\\s\\S]*addChild|addChild[\\s\\S]*FOOD[\\s\\S]*BEVERAGE[\\s\\S]*DESSERT'],
      },
      {
        id: 'r3',
        label: 'Melakukan traversal rekursif printCatalog(child, depth + 1) untuk setiap anak',
        anyPatterns: ['for\\s*\\([^)]*children[^)]*\\)[\\s\\S]*printCatalog\\s*\\([^,]+,\\s*depth\\s*\\+\\s*1\\)'],
      },
      {
        id: 'r4',
        label: 'Mengintegrasikan wrapper OrderManager.displayMenuCatalog() dengan header "=== MENU CATALOG ==="',
        anyPatterns: ['displayMenuCatalog\\s*\\(\\)[\\s\\S]*=== MENU CATALOG ===[\\s\\S]*printCatalog'],
      },
    ],
    expectedOutput: [
      '=== MENU CATALOG ===',
      'Restaurant Menu',
      '  FOOD',
      '    Ayam Krispi Bakar',
      '    Nasi Goreng Spesial',
      '  BEVERAGE',
      '    Es Teh Lemon',
      '    Matcha Latte',
      '  DESSERT',
      '    Puding Cokelat',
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
        'Inorder mengikuti pola Left → Root → Right: telusuri kiri hingga D, naik ke B, ke kanan E, naik ke Root A, lalu ke kanan C, menghasilkan D B E A C.',
    },
    {
      id: 'm4-q2',
      question:
        'Pada representasi Array-Based BST 1-indexed (root di indeks 1) dengan urutan insert {50, 30, 70, 20, 40, 60, 80, 25}, pada indeks berapakah nilai 25 disimpan?',
      options: ['Indeks 8', 'Indeks 9', 'Indeks 10', 'Indeks 5'],
      correctIndex: 1,
      explanation:
        '50 di [1], 30 di [2], 20 di [4]. Karena 25 > 20, 25 menjadi anak kanan dari indeks 4, yaitu 2 * 4 + 1 = indeks 9.',
    },
    {
      id: 'm4-q3',
      question:
        'Saat menghapus node 30 pada BST yang memiliki anak kiri 20 (beranak kanan 25) dan anak kanan 40, pasangan pengganti yang sah menurut aturan BST adalah:',
      options: [
        'In-Order Successor (40) atau In-Order Predecessor (25)',
        'Root utama (50) atau Leaf paling kanan (80)',
        'Hanya boleh diganti dengan nilai 0',
        'Selalu diganti dengan nilai terbesar di subtree kanan',
      ],
      correctIndex: 0,
      explanation:
        'Node beranak dua dapat diganti secara sah oleh In-Order Successor (minimum di subtree kanan = 40) atau In-Order Predecessor (maksimum di subtree kiri = 25).',
    },
    {
      id: 'm4-q4',
      question:
        'Jika pada AVL Tree sebuah node memiliki tinggi subtree kiri = 3 dan tinggi subtree kanan = 1, berapa Balance Factor-nya dan bagaimana statusnya?',
      options: [
        'Balance Factor = +2 (Tidak seimbang / memicu rebalancing)',
        'Balance Factor = -2 (Seimbang)',
        'Balance Factor = +1 (Seimbang)',
        'Balance Factor = 0 (Seimbang)',
      ],
      correctIndex: 0,
      explanation:
        'Balance Factor = height(left) − height(right) = 3 − 1 = +2. Karena berada di luar rentang {-1, 0, 1}, node tidak seimbang.',
    },
    {
      id: 'm4-q5',
      question:
        'Binary Tree di mana seluruh internal node memiliki tepat 2 anak dan seluruh leaf berada pada level kedalaman yang sama disebut:',
      options: ['Skewed Binary Tree', 'Perfect Binary Tree', 'Full Binary Tree tak simetris', 'General Tree'],
      correctIndex: 1,
      explanation:
        'Perfect Binary Tree memiliki seluruh level terisi penuh secara simetris dengan seluruh daun berada pada level yang sama.',
    },
  ],
};
