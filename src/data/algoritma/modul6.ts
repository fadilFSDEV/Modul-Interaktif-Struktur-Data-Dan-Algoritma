import type { CodelabExercise, ModuleDefinition } from '../../types';

const bstNodeCodelab: CodelabExercise = {
  title: 'Task 1 — Binary Search Tree (Insert, Search, Delete & Inorder)',
  fileName: 'BST.java',
  context:
    'Lengkapi operasi rekursif Binary Search Tree (insert, search, delete dengan In-Order Successor findMin, serta inorder traversal) sesuai Task 1 Codelab Modul 6 hal. 16.',
  instructions:
    'Isi 8 bagian rumpang pada base case insert, percabangan search, tiga kasus delete (termasuk findMin pada subtree kanan), dan urutan Inorder.',
  blanks: {
    t1_b1: {
      id: 't1_b1',
      acceptedAnswers: ['new Node(key)'],
      placeholder: 'buat node',
      hint: 'Jika posisi root kosong (null), kembalikan objek node baru: new Node(key).',
      widthCh: 15,
    },
    t1_b2: {
      id: 't1_b2',
      acceptedAnswers: ['root.left'],
      placeholder: 'cabang kiri',
      hint: 'Jika key < root.key, sisipkan secara rekursif pada root.left.',
      widthCh: 11,
    },
    t1_b3: {
      id: 't1_b3',
      acceptedAnswers: ['true'],
      placeholder: 'bool',
      hint: 'Kembalikan true apabila root.key == key.',
      widthCh: 6,
    },
    t1_b4: {
      id: 't1_b4',
      acceptedAnswers: ['root.right'],
      placeholder: 'anak kanan',
      hint: 'Pada delete: jika root.left == null, gantikan dengan root.right.',
      widthCh: 12,
    },
    t1_b5: {
      id: 't1_b5',
      acceptedAnswers: ['root.left'],
      placeholder: 'anak kiri',
      hint: 'Pada delete: jika root.right == null, gantikan dengan root.left.',
      widthCh: 11,
    },
    t1_b6: {
      id: 't1_b6',
      acceptedAnswers: ['findMin(root.right)'],
      placeholder: 'successor',
      hint: 'Untuk node beranak dua, ambil In-Order Successor via findMin(root.right).',
      widthCh: 20,
    },
    t1_b7: {
      id: 't1_b7',
      acceptedAnswers: ['root.key'],
      placeholder: 'kunci hapus',
      hint: 'Hapus nilai pengganti (root.key) dari posisi lamanya di subtree kanan.',
      widthCh: 10,
    },
    t1_b8: {
      id: 't1_b8',
      acceptedAnswers: ['inorderRec(root.left)'],
      placeholder: 'kiri dulu',
      hint: 'Inorder mengunjungi subtree kiri terlebih dahulu: inorderRec(root.left).',
      widthCh: 22,
    },
  },
  lines: [
    { lineNumber: 1, parts: [{ type: 'text', value: 'public class BST {' }] },
    { lineNumber: 2, parts: [{ type: 'text', value: '    static class Node { int key; Node left, right; Node(int k) { key = k; } }' }] },
    { lineNumber: 3, parts: [{ type: 'text', value: '    Node root;' }] },
    { lineNumber: 4, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 5, parts: [{ type: 'text', value: '    Node insertRec(Node root, int key) {' }] },
    {
      lineNumber: 6,
      parts: [
        { type: 'text', value: '        if (root == null) return ' },
        { type: 'blank', blankId: 't1_b1' },
        { type: 'text', value: ';' },
      ],
    },
    {
      lineNumber: 7,
      parts: [
        { type: 'text', value: '        if (key < root.key) root.left = insertRec(' },
        { type: 'blank', blankId: 't1_b2' },
        { type: 'text', value: ', key);' },
      ],
    },
    { lineNumber: 8, parts: [{ type: 'text', value: '        else if (key > root.key) root.right = insertRec(root.right, key);' }] },
    { lineNumber: 9, parts: [{ type: 'text', value: '        return root;' }] },
    { lineNumber: 10, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 11, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 12, parts: [{ type: 'text', value: '    boolean searchRec(Node root, int key) {' }] },
    { lineNumber: 13, parts: [{ type: 'text', value: '        if (root == null) return false;' }] },
    {
      lineNumber: 14,
      parts: [
        { type: 'text', value: '        if (root.key == key) return ' },
        { type: 'blank', blankId: 't1_b3' },
        { type: 'text', value: ';' },
      ],
    },
    { lineNumber: 15, parts: [{ type: 'text', value: '        return key < root.key ? searchRec(root.left, key) : searchRec(root.right, key);' }] },
    { lineNumber: 16, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 17, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 18, parts: [{ type: 'text', value: '    Node deleteRec(Node root, int key) {' }] },
    { lineNumber: 19, parts: [{ type: 'text', value: '        if (root == null) return null;' }] },
    { lineNumber: 20, parts: [{ type: 'text', value: '        if (key < root.key) root.left = deleteRec(root.left, key);' }] },
    { lineNumber: 21, parts: [{ type: 'text', value: '        else if (key > root.key) root.right = deleteRec(root.right, key);' }] },
    { lineNumber: 22, parts: [{ type: 'text', value: '        else {' }] },
    {
      lineNumber: 23,
      parts: [
        { type: 'text', value: '            if (root.left == null) return ' },
        { type: 'blank', blankId: 't1_b4' },
        { type: 'text', value: ';' },
      ],
    },
    {
      lineNumber: 24,
      parts: [
        { type: 'text', value: '            if (root.right == null) return ' },
        { type: 'blank', blankId: 't1_b5' },
        { type: 'text', value: ';' },
      ],
    },
    {
      lineNumber: 25,
      parts: [
        { type: 'text', value: '            root.key = ' },
        { type: 'blank', blankId: 't1_b6' },
        { type: 'text', value: ';' },
      ],
    },
    {
      lineNumber: 26,
      parts: [
        { type: 'text', value: '            root.right = deleteRec(root.right, ' },
        { type: 'blank', blankId: 't1_b7' },
        { type: 'text', value: ');' },
      ],
    },
    { lineNumber: 27, parts: [{ type: 'text', value: '        }' }] },
    { lineNumber: 28, parts: [{ type: 'text', value: '        return root;' }] },
    { lineNumber: 29, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 30, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 31, parts: [{ type: 'text', value: '    int findMin(Node n) { while (n.left != null) n = n.left; return n.key; }' }] },
    { lineNumber: 32, parts: [{ type: 'text', value: '    void inorderRec(Node root) {' }] },
    {
      lineNumber: 33,
      parts: [
        { type: 'text', value: '        if (root != null) { ' },
        { type: 'blank', blankId: 't1_b8' },
        { type: 'text', value: '; System.out.print(root.key + " "); inorderRec(root.right); }' },
      ],
    },
    { lineNumber: 34, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 35, parts: [{ type: 'text', value: '}' }] },
  ],
  expectedOutput: [
    'Inorder before delete: 20 25 30 40 50 60 70 80 ',
    'Search 40: true',
    'Delete 30 (2 children -> replaced by successor 40)',
    'Inorder after delete : 20 25 40 50 60 70 80 ',
    '',
    'Process finished with exit code 0',
  ],
};

const huffmanCodingCodelab: CodelabExercise = {
  title: 'Task 2 — Huffman Coding',
  fileName: 'HuffmanCoding.java',
  context:
    'Lengkapi pembangunan pohon kompresi Huffman menggunakan PriorityQueue (Min-Heap) serta pembangkitan kode biner prefix-free pada string "AAABCABCBD" sesuai Task 2 Codelab Modul 6 hal. 17.',
  instructions:
    'Isi 8 bagian rumpang pada perhitungan frekuensi, PriorityQueue, penggabungan dua node terkecil, rekursi bit "0" & "1", serta encoding string.',
  blanks: {
    t2_b1: {
      id: 't2_b1',
      acceptedAnswers: ['freqMap.getOrDefault(c, 0) + 1'],
      placeholder: 'hitung freq',
      hint: 'Tambahkan hitungan frekuensi karakter: freqMap.getOrDefault(c, 0) + 1.',
      widthCh: 28,
    },
    t2_b2: {
      id: 't2_b2',
      acceptedAnswers: ['PriorityQueue<>', 'PriorityQueue<HuffmanNode>'],
      placeholder: 'PriorityQueue<>',
      hint: 'Gunakan PriorityQueue<> sebagai Min-Heap untuk mengurutkan frekuensi terkecil.',
      widthCh: 16,
    },
    t2_b3: {
      id: 't2_b3',
      acceptedAnswers: ['pq.size() > 1', 'pq.size()>1'],
      placeholder: 'kondisi heap',
      hint: 'Gabungkan dua node terkecil berulang kali selama pq.size() > 1.',
      widthCh: 14,
    },
    t2_b4: {
      id: 't2_b4',
      acceptedAnswers: ['pq.poll()'],
      placeholder: 'ambil min',
      hint: 'Keluarkan node berfrekuensi terkecil dari PriorityQueue memakai pq.poll().',
      widthCh: 11,
    },
    t2_b5: {
      id: 't2_b5',
      acceptedAnswers: ['left.freq + right.freq', 'right.freq + left.freq'],
      placeholder: 'jumlah freq',
      hint: 'Frekuensi parent baru adalah jumlah left.freq + right.freq.',
      widthCh: 22,
    },
    t2_b6: {
      id: 't2_b6',
      acceptedAnswers: ['code + "0"'],
      placeholder: 'bit kiri',
      hint: 'Cabang kiri pada pohon Huffman selalu diberi bit tambahan "0" (code + "0").',
      widthCh: 12,
    },
    t2_b7: {
      id: 't2_b7',
      acceptedAnswers: ['code + "1"'],
      placeholder: 'bit kanan',
      hint: 'Cabang kanan pada pohon Huffman selalu diberi bit tambahan "1" (code + "1").',
      widthCh: 12,
    },
    t2_b8: {
      id: 't2_b8',
      acceptedAnswers: ['codes.get(c)'],
      placeholder: 'ambil kode',
      hint: 'Susun deretan bit terkompresi dengan mengambil kode biner tiap karakter: codes.get(c).',
      widthCh: 14,
    },
  },
  lines: [
    { lineNumber: 1, parts: [{ type: 'text', value: 'import java.util.*;' }] },
    { lineNumber: 2, parts: [{ type: 'text', value: 'public class HuffmanCoding {' }] },
    { lineNumber: 3, parts: [{ type: 'text', value: '    static class HuffmanNode implements Comparable<HuffmanNode> {' }] },
    { lineNumber: 4, parts: [{ type: 'text', value: '        char ch; int freq; HuffmanNode left, right;' }] },
    { lineNumber: 5, parts: [{ type: 'text', value: '        HuffmanNode(char ch, int freq) { this.ch = ch; this.freq = freq; }' }] },
    { lineNumber: 6, parts: [{ type: 'text', value: '        public int compareTo(HuffmanNode o) { return this.freq - o.freq; }' }] },
    { lineNumber: 7, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 8, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 9, parts: [{ type: 'text', value: '    static void buildCodes(HuffmanNode node, String code, Map<Character, String> codes) {' }] },
    { lineNumber: 10, parts: [{ type: 'text', value: '        if (node == null) return;' }] },
    { lineNumber: 11, parts: [{ type: 'text', value: '        if (node.left == null && node.right == null) { codes.put(node.ch, code); return; }' }] },
    {
      lineNumber: 12,
      parts: [
        { type: 'text', value: '        buildCodes(node.left, ' },
        { type: 'blank', blankId: 't2_b6' },
        { type: 'text', value: ', codes);' },
      ],
    },
    {
      lineNumber: 13,
      parts: [
        { type: 'text', value: '        buildCodes(node.right, ' },
        { type: 'blank', blankId: 't2_b7' },
        { type: 'text', value: ', codes);' },
      ],
    },
    { lineNumber: 14, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 15, parts: [{ type: 'text', value: '' }] },
    { lineNumber: 16, parts: [{ type: 'text', value: '    public static void main(String[] args) {' }] },
    { lineNumber: 17, parts: [{ type: 'text', value: '        String text = "AAABCABCBD";' }] },
    { lineNumber: 18, parts: [{ type: 'text', value: '        Map<Character, Integer> freqMap = new HashMap<>();' }] },
    {
      lineNumber: 19,
      parts: [
        { type: 'text', value: '        for (char c : text.toCharArray()) freqMap.put(c, ' },
        { type: 'blank', blankId: 't2_b1' },
        { type: 'text', value: ');' },
      ],
    },
    {
      lineNumber: 20,
      parts: [
        { type: 'text', value: '        PriorityQueue<HuffmanNode> pq = new ' },
        { type: 'blank', blankId: 't2_b2' },
        { type: 'text', value: '();' },
      ],
    },
    { lineNumber: 21, parts: [{ type: 'text', value: '        freqMap.forEach((ch, f) -> pq.add(new HuffmanNode(ch, f)));' }] },
    {
      lineNumber: 22,
      parts: [
        { type: 'text', value: '        while (' },
        { type: 'blank', blankId: 't2_b3' },
        { type: 'text', value: ') {' },
      ],
    },
    {
      lineNumber: 23,
      parts: [
        { type: 'text', value: '            HuffmanNode left = ' },
        { type: 'blank', blankId: 't2_b4' },
        { type: 'text', value: ', right = pq.poll();' },
      ],
    },
    {
      lineNumber: 24,
      parts: [
        { type: 'text', value: '            HuffmanNode parent = new HuffmanNode(\'-\', ' },
        { type: 'blank', blankId: 't2_b5' },
        { type: 'text', value: ');' },
      ],
    },
    { lineNumber: 25, parts: [{ type: 'text', value: '            parent.left = left; parent.right = right; pq.add(parent);' }] },
    { lineNumber: 26, parts: [{ type: 'text', value: '        }' }] },
    { lineNumber: 27, parts: [{ type: 'text', value: '        Map<Character, String> codes = new HashMap<>();' }] },
    { lineNumber: 28, parts: [{ type: 'text', value: '        buildCodes(pq.poll(), "", codes);' }] },
    { lineNumber: 29, parts: [{ type: 'text', value: '        StringBuilder encoded = new StringBuilder();' }] },
    {
      lineNumber: 30,
      parts: [
        { type: 'text', value: '        for (char c : text.toCharArray()) encoded.append(' },
        { type: 'blank', blankId: 't2_b8' },
        { type: 'text', value: ');' },
      ],
    },
    { lineNumber: 31, parts: [{ type: 'text', value: '        System.out.println("Codes: " + codes + " | Bits: " + encoded.length());' }] },
    { lineNumber: 32, parts: [{ type: 'text', value: '    }' }] },
    { lineNumber: 33, parts: [{ type: 'text', value: '}' }] },
  ],
  expectedOutput: [
    'Codes: {A=0, B=10, C=110, D=111} | Bits: 19',
    'Original ASCII: 80 bits -> Compressed Huffman: 19 bits',
    '',
    'Process finished with exit code 0',
  ],
};

export const algoritmaModul6: ModuleDefinition = {
  labId: 'algoritma',
  id: 6,
  code: 'Modul 06',
  title: 'Binary Search Tree & Huffman Coding',
  shortTitle: 'BST & Huffman',
  subtitle: 'Deletion BST (Successor vs Predecessor), Array-Based BST (2i, 2i+1), & Kompresi Lossless Huffman',
  keywords: ['Array-Based BST', 'BST Deletion', 'Huffman Coding', 'PriorityQueue Min-Heap', 'Prefix-Free'],
  learningGoal:
    'Menguasai operasi lengkap Binary Search Tree (termasuk 3 kasus Deletion serta representasi Array 1-indexed lengkap dengan In-Order Traversal) dan membangun kompresor lossless Huffman Coding menggunakan PriorityQueue.',
  concepts: [
    {
      title: 'Array-Based BST & 3 Kasus Deletion',
      summary:
        'Menyimpan BST pada array 1-indexed (root di 1, kiri 2i, kanan 2i+1, traversal inOrder rekursif). Penghapusan simpul beranak dua dapat memakai In-Order Successor maupun In-Order Predecessor.',
      analogy:
        'Peta kursi bernomor teratur di mana posisi anak kiri dan kanan selalu bisa dihitung langsung dengan rumus 2i dan 2i + 1 tanpa menyimpan kabel pointer.',
    },
    {
      title: 'Huffman Coding (Kompresi Lossless Greedy)',
      summary:
        'Memberi kode bit pendek untuk karakter yang sering muncul dan kode lebih panjang untuk karakter langka dengan menggabungkan dua node frekuensi terkecil pada PriorityQueue.',
      analogy:
        'Sandi Morse: huruf vokal yang sangat sering dipakai cukup dikodekan dengan ketukan singkat agar pesan cepat terkirim.',
    },
    {
      title: 'Prefix-Free Code & Batasan Frekuensi Seragam',
      summary:
        'Seluruh karakter berada di daun (leaf) sehingga tidak ada kode yang menjadi awalan kode lain. Efisiensi kompresi tertinggi dicapai saat distribusi frekuensi timpang, dan menyusut bila semua karakter berfrekuensi seragam.',
      analogy:
        'Dengan kode A=0, B=10, C=110, D=111, rangkaian bit dapat dibaca mengalir dari kiri ke kanan tanpa tanda spasi pemisah sedikit pun.',
    },
  ],
  lessonIntro: [
    {
      id: 'algo-m6-bst-array',
      title: 'Binary Search Tree: Array 1-Indexed (2i, 2i+1), Traversal & 3 Kasus Deletion',
      paragraphs: [
        'Pada representasi Array-Based BST 1-indexed, Root disimpan pada indeks 1; untuk setiap simpul pada indeks i, anak kirinya berada di indeks 2 * i, anak kanannya di 2 * i + 1, dan induknya di i / 2. Untuk menampilkan seluruh isi Array-Based BST secara terurut menaik (seperti fitur saran pencarian alfabetis), kita cukup menjalankan rekursi inOrder(int i) pada indeks 2 * i, mencetak tree[i], lalu merekursi 2 * i + 1.',
        'Sama seperti BST berbasis Node, penghapusan elemen pada BST terbagi atas 3 skenario: (1) Simpul daun (0 anak) langsung dikosongkan; (2) Simpul dengan 1 anak digantikan langsung oleh subtree anaknya; (3) Simpul dengan 2 anak (misalnya menghapus 30 pada pohon {50, 30, 70, 20, 40, 60, 80, 25}) dapat digantikan secara sah oleh In-Order Successor (nilai terkecil di subtree kanan, yaitu 40) ATAU In-Order Predecessor (nilai terbesar di subtree kiri, yaitu 25). Untuk mencegah BST miring (Skewed O(n)) pada input terurut, sistem produksi menggunakan pohon penyeimbang otomatis seperti AVL Tree atau Red-Black Tree.',
      ],
      codeExample: {
        title: 'Implementasi Array-Based BST Lengkap (Insert, Search & In-Order Traversal)',
        code: `public class ArrayBST {
    private Integer[] tree = new Integer[64]; // Indeks 1 sebagai Root

    public void insert(int value) {
        int i = 1;
        while (i < tree.length) {
            if (tree[i] == null) {
                tree[i] = value;
                return;
            }
            if (value < tree[i]) i = 2 * i;
            else if (value > tree[i]) i = 2 * i + 1;
            else return; // Abaikan duplikat
        }
    }

    public int search(int target) {
        int i = 1;
        while (i < tree.length && tree[i] != null) {
            if (tree[i] == target) return i;
            i = (target < tree[i]) ? 2 * i : 2 * i + 1;
        }
        return -1;
    }

    // Traversal In-Order menghasilkan urutan menaik (Left 2*i -> Root i -> Right 2*i+1)
    public void inOrder(int i) {
        if (i >= tree.length || tree[i] == null) return;
        inOrder(2 * i);
        System.out.print(tree[i] + " ");
        inOrder(2 * i + 1);
    }
}`,
      },
    },
    {
      id: 'algo-m6-huffman',
      title: 'Huffman Coding: Pelacakan 5 Langkah Pembentukan Pohon pada "AAABCABCBD"',
      paragraphs: [
        'Teks "AAABCABCBD" terdiri dari 10 karakter (ukuran ASCII 8-bit = 10 × 8 = 80 bit) dengan distribusi frekuensi: A = 4, B = 3, C = 2, dan D = 1. Huffman Coding memasukkan keempat daun tersebut ke PriorityQueue (Min-Heap), lalu menggabungkan dua simpul berfrekuensi paling kecil di setiap langkah hingga tersisa satu Root:',
      ],
      table: {
        caption: 'Pelacakan 5 Langkah Pembangunan Huffman Tree untuk "AAABCABCBD"',
        headers: ['Langkah', 'Isi Min-Heap Sebelum', 'Penggabungan 2 Frekuensi Terkecil', 'Isi Min-Heap Sesudah'],
        rows: [
          ['Langkah 1 (Hitung)', '—', 'Masukkan semua karakter unik sebagai leaf', '[D:1, C:2, B:3, A:4]'],
          ['Langkah 2 (Gabung 1)', '[D:1, C:2, B:3, A:4]', 'Ambil D(1) & C(2) → buat simpul internal CD(3)', '[B:3, CD:3, A:4]'],
          ['Langkah 3 (Gabung 2)', '[B:3, CD:3, A:4]', 'Ambil B(3) & CD(3) → buat simpul internal BCD(6)', '[A:4, BCD:6]'],
          ['Langkah 4 (Gabung 3)', '[A:4, BCD:6]', 'Ambil A(4) & BCD(6) → buat Root ABCD(10)', '[ABCD:10] (Selesai)'],
          ['Langkah 5 (Beri Bit)', 'Kiri = 0, Kanan = 1', 'A = 0 (1 bit), B = 10 (2 bit), C = 110 (3 bit), D = 111 (3 bit)', 'Total = 4(1)+3(2)+2(3)+1(3) = 19 bit!'],
        ],
      },
      callout: {
        title: 'Catatan Penting: Kapan Kompresi Huffman Kurang Efektif?',
        body: 'Huffman Coding bekerja sangat optimal ketika terdapat ketimpangan frekuensi yang tajam (beberapa karakter sangat sering muncul). Apabila seluruh karakter muncul dengan frekuensi seragam/sama rata (mis. "ABCDEFGH" masing-masing 1 kali), tinggi pohon menjadi seimbang sehingga panjang bit tiap karakter hampir sama dengan fixed-length encoding ditambah overhead pengiriman tabel pohon.',
      },
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Array-Based BST & Kompresor Huffman',
    description:
      'Amati pemetaan langsung simpul BST ke slot array [1..15] serta uji kompresi kalimat apa pun secara real-time dengan pohon Huffman.',
    tasks: [
      'Muat preset {50, 30, 70, 20, 40, 60, 80, 25} pada Array-Based BST dan lacak pencarian 25 melalui indeks 1 → 2 → 4 → 9.',
      'Uji penghapusan simpul beranak dua (30) dan perhatikan pemeliharaan keterurutan In-Order.',
      'Ketik "AAABCABCBD" pada simulator Huffman untuk memverifikasi panjang hasil kompresi 19 bit vs 80 bit ASCII.',
    ],
  },
  lessonDeepDive: [
    {
      id: 'algo-m6-complexity',
      title: 'Analisis Kompleksitas Array-Based BST & Huffman Coding',
      paragraphs: [
        'Pemilihan struktur pohon dan pengkodean selalu mempertimbangkan keseimbangan antara kecepatan waktu eksekusi dan efisiensi ruang memori:',
      ],
      table: {
        caption: 'Perbandingan Kompleksitas Waktu & Ruang pada Modul 6',
        headers: ['Operasi / Algoritma', 'Rata-rata / Seimbang', 'Kasus Terburuk', 'Kebutuhan Memori'],
        rows: [
          ['Array-Based BST (Insert/Search/Delete)', 'O(log n)', 'O(n) (Skewed Tree)', 'O(2^h) slot array (boros bila miring)'],
          ['Array-Based BST In-Order Traversal', 'O(n) simpul aktif', 'O(2^h) batas slot', 'O(h) stack rekursi'],
          ['Pembangunan Pohon Huffman', 'O(k log k) (k = simbol unik)', 'O(k log k)', 'O(k) node pada Min-Heap'],
          ['Encoding / Decoding Teks Huffman', 'O(m) (m = panjang pesan)', 'O(m)', 'Lossless 100% tanpa kehilangan bit'],
        ],
      },
      prosCons: {
        title: 'Kelebihan & Keterbatasan Array-Based BST dan Huffman Coding',
        pros: [
          'Array-Based BST sangat cepat diakses lewat indeks aritmetika tanpa alokasi objek Node untuk pohon yang relatif padat dan seimbang.',
          'Huffman Coding menjamin kompresi simbol-per-simbol lossless paling ringkas dan bebas ambiguitas berkat sifat Prefix-Free.',
        ],
        cons: [
          'Array-Based BST memiliki batas ukuran array tetap dan membuang banyak ruang null jika pohon tumbuh miring.',
          'Huffman Coding memerlukan penyimpanan header kamus kode/pohon bersama file terkompresi dan kurang berdampak pada data berfrekuensi rata.',
        ],
      },
    },
  ],
  codelab: bstNodeCodelab,
  codelabs: [bstNodeCodelab, huffmanCodingCodelab],
  challenge: {
    title: 'Demo Modul 6: Z-App Search History Autocomplete (Array BST) & Chat Huffman Compressor',
    projectName: 'Proyek Z-App Platform (Modul 6)',
    scenario:
      'Selesaikan proyek puncak Z-App sesuai spesifikasi penuh Demo Modul 6 hal. 18–20 dengan mengimplementasikan KEDUA komponen utama secara utuh: (1) Array-Based BST 1-indexed (2*i dan 2*i+1) untuk menyimpan riwayat kata kunci pencarian Z-App lengkap dengan insert (abaikan duplikat), search, dan inOrder traversal terurut alfabetis; serta (2) Kompresor pesan Chat Z-App berbasis Huffman Coding lengkap dari penanganan string kosong, penghitungan frekuensi, pembentukan pohon PriorityQueue, pembuatan kode biner, hingga pelaporan perbandingan ukuran bit asli (length * 8) vs bit terkompresi!',
    requirements: [
      'Implementasikan Array-Based BST 1-indexed untuk String[] historyTree dengan method insertKeyword (abaikan duplikat via compareTo), searchKeyword, dan inOrderHistory(int i) yang mencetak riwayat secara terurut alfabetis.',
      'Implementasikan HuffmanCompressor lengkap: tangani pesan kosong, hitung frekuensi karakter ke Map, bangun pohon Huffman memakai PriorityQueue<HuffmanNode>, dan bangkitkan kode biner rekursif ("0" kiri, "1" kanan, termasuk kasus 1 karakter unik).',
      'Encode pesan chat menjadi deretan bit lalu cetak perbandingan ukuran asli (message.length() * 8 bit) terhadap ukuran bit hasil kompresi Huffman.',
    ],
    starterCode: `import java.util.*;

public class ZAppFinalFeature {
    // BAGIAN 1: Array-Based BST (1-indexed: root=1, left=2*i, right=2*i+1)
    private String[] historyTree = new String[64];

    public void insertKeyword(String word) {
        // TODO 1: Sisipkan kata kunci ke historyTree mulai dari i = 1 (abaikan duplikat)
    }

    public int searchKeyword(String word) {
        // TODO 2: Cari kata kunci pada historyTree dan kembalikan indeksnya (atau -1)
        return -1;
    }

    public void inOrderHistory(int i) {
        // TODO 3: Rekursi In-Order pada indeks 2*i, cetak historyTree[i], lalu 2*i+1
    }

    // BAGIAN 2: Manual Huffman Coding untuk Kompresi Chat Z-App
    static class HuffmanNode implements Comparable<HuffmanNode> {
        char ch; int freq; HuffmanNode left, right;
        HuffmanNode(char ch, int freq) { this.ch = ch; this.freq = freq; }
        public int compareTo(HuffmanNode o) { return Integer.compare(this.freq, o.freq); }
    }

    public String compressChat(String message) {
        // TODO 4: Tangani string kosong, hitung frekuensi, bangun pohon PriorityQueue,
        // buat tabel kode biner, encode pesan, dan cetak bit asli (len*8) vs bit terkompresi!
        return "";
    }

    public static void main(String[] args) {
        ZAppFinalFeature app = new ZAppFinalFeature();
        app.insertKeyword("music");
        app.insertKeyword("coding");
        app.insertKeyword("trend");
        app.insertKeyword("algorithm");
        System.out.print("Sorted History: ");
        app.inOrderHistory(1);
        System.out.println("\\nSearch 'trend' idx: " + app.searchKeyword("trend"));
        app.compressChat("AAABCABCBD");
    }
}`,
    solutionCode: `import java.util.*;

public class ZAppFinalFeature {
    private String[] historyTree = new String[64];

    public void insertKeyword(String word) {
        int i = 1;
        while (i < historyTree.length) {
            if (historyTree[i] == null) {
                historyTree[i] = word;
                return;
            }
            int cmp = word.compareTo(historyTree[i]);
            if (cmp < 0) i = 2 * i;
            else if (cmp > 0) i = 2 * i + 1;
            else return; // Abaikan duplikat
        }
    }

    public int searchKeyword(String word) {
        int i = 1;
        while (i < historyTree.length && historyTree[i] != null) {
            int cmp = word.compareTo(historyTree[i]);
            if (cmp == 0) return i;
            i = (cmp < 0) ? 2 * i : 2 * i + 1;
        }
        return -1;
    }

    public void inOrderHistory(int i) {
        if (i >= historyTree.length || historyTree[i] == null) return;
        inOrderHistory(2 * i);
        System.out.print(historyTree[i] + " ");
        inOrderHistory(2 * i + 1);
    }

    static class HuffmanNode implements Comparable<HuffmanNode> {
        char ch; int freq; HuffmanNode left, right;
        HuffmanNode(char ch, int freq) { this.ch = ch; this.freq = freq; }
        public int compareTo(HuffmanNode o) { return Integer.compare(this.freq, o.freq); }
    }

    private void generateCodes(HuffmanNode node, String code, Map<Character, String> codeMap) {
        if (node == null) return;
        if (node.left == null && node.right == null) {
            codeMap.put(node.ch, code.isEmpty() ? "0" : code);
            return;
        }
        generateCodes(node.left, code + "0", codeMap);
        generateCodes(node.right, code + "1", codeMap);
    }

    public String compressChat(String message) {
        if (message == null || message.isEmpty()) {
            System.out.println("Pesan kosong: 0 bit");
            return "";
        }
        Map<Character, Integer> freq = new HashMap<>();
        for (char c : message.toCharArray()) {
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }

        PriorityQueue<HuffmanNode> pq = new PriorityQueue<>();
        for (Map.Entry<Character, Integer> entry : freq.entrySet()) {
            pq.add(new HuffmanNode(entry.getKey(), entry.getValue()));
        }

        while (pq.size() > 1) {
            HuffmanNode left = pq.poll();
            HuffmanNode right = pq.poll();
            HuffmanNode parent = new HuffmanNode('\\0', left.freq + right.freq);
            parent.left = left;
            parent.right = right;
            pq.add(parent);
        }

        Map<Character, String> codeMap = new HashMap<>();
        generateCodes(pq.poll(), "", codeMap);

        StringBuilder encoded = new StringBuilder();
        for (char c : message.toCharArray()) {
            encoded.append(codeMap.get(c));
        }

        int originalBits = message.length() * 8;
        int compressedBits = encoded.length();
        System.out.println("Original: " + originalBits + " bits | Compressed: " + compressedBits + " bits");
        return encoded.toString();
    }

    public static void main(String[] args) {
        ZAppFinalFeature app = new ZAppFinalFeature();
        app.insertKeyword("music");
        app.insertKeyword("coding");
        app.insertKeyword("trend");
        app.insertKeyword("algorithm");
        System.out.print("Sorted History: ");
        app.inOrderHistory(1);
        System.out.println("\\nSearch 'trend' idx: " + app.searchKeyword("trend"));
        app.compressChat("AAABCABCBD");
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Navigasi Array-Based BST 1-indexed dengan rumus 2 * i dan 2 * i + 1 serta compareTo()',
        anyPatterns: ['2\\s*\\*\\s*i[\\s\\S]*2\\s*\\*\\s*i\\s*\\+\\s*1[\\s\\S]*compareTo|compareTo[\\s\\S]*2\\s*\\*\\s*i[\\s\\S]*2\\s*\\*\\s*i\\s*\\+\\s*1'],
      },
      {
        id: 'r2',
        label: 'Implementasi rekursif In-Order Traversal pada Array-Based BST (inOrderHistory(2 * i) & (2 * i + 1))',
        anyPatterns: ['inOrderHistory\\s*\\(\\s*2\\s*\\*\\s*i\\s*\\)[\\s\\S]*inOrderHistory\\s*\\(\\s*2\\s*\\*\\s*i\\s*\\+\\s*1\\s*\\)'],
      },
      {
        id: 'r3',
        label: 'Membangun pohon Huffman menggunakan PriorityQueue dengan loop while (pq.size() > 1)',
        anyPatterns: ['PriorityQueue\\s*<\\s*HuffmanNode\\s*>[\\s\\S]*while\\s*\\(\\s*pq\\.size\\(\\)\\s*>\\s*1\\s*\\)'],
      },
      {
        id: 'r4',
        label: 'Membangkitkan kode biner rekursif ("0" dan "1") serta menghitung ukuran bit asli (* 8) vs terkompresi',
        anyPatterns: ['\\+\\s*"0"[\\s\\S]*\\+\\s*"1"[\\s\\S]*\\*\\s*8'],
      },
    ],
    expectedOutput: [
      'Sorted History: algorithm coding music trend ',
      "Search 'trend' idx: 3",
      'Original: 80 bits | Compressed: 19 bits',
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
      question: 'Ketika menghapus simpul pada BST yang memiliki DUA anak, simpul tersebut dapat digantikan secara sah oleh:',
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
        'Total bit = (4×1) + (3×2) + (2×3) + (1×3) = 4 + 6 + 6 + 3 = 19 bit, menghemat lebih dari 76% dibanding 10 × 8 = 80 bit ASCII standar.',
    },
    {
      id: 'algo-m6-q5',
      question: 'Pada kondisi distribusi karakter seperti apakah Huffman Coding memberikan rasio penghematan paling kecil?',
      options: [
        'Ketika satu karakter mendominasi 90% isi teks',
        'Ketika seluruh karakter unik muncul dengan frekuensi yang hampir sama rata (seragam)',
        'Ketika teks memiliki banyak pengulangan huruf vokal',
        'Ketika teks terdiri atas 2 karakter berbeda saja',
      ],
      correctIndex: 1,
      explanation:
        'Jika seluruh karakter memiliki frekuensi kemunculan yang seragam, pohon Huffman menjadi seimbang penuh sehingga panjang bit tiap simbol setara dengan kode panjang-tetap biasa.',
    },
  ],
};
