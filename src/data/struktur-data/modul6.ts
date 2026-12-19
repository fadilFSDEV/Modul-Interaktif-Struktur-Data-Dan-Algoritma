import type { ModuleDefinition } from '../../types';

export const strukturDataModul6: ModuleDefinition = {
  labId: 'struktur-data',
  id: 6,
  code: 'Modul 06',
  title: 'Graf & Traversal (BFS / DFS)',
  shortTitle: 'Graf & BFS/DFS',
  subtitle: 'Teori Graf G=(V,E), Derajat, Konektivitas, Matriks vs Daftar Ketetanggaan, serta BFS & DFS',
  keywords: ['Graph G=(V,E)', 'DAG & Connectivity', 'Adjacency Matrix', 'Adjacency List', 'BFS & DFS'],
  learningGoal:
    'Memahami pemodelan Graf G=(V,E), rumus derajat & batas sisi, konektivitas kuat vs lemah, implementasi Java untuk Graf Berbobot, Matriks Ketetanggaan, Daftar Ketetanggaan, serta pelacakan BFS dan DFS.',
  concepts: [
    {
      title: 'Klasifikasi, Derajat & Konektivitas G = (V, E)',
      summary:
        'Graf Tak Berarah memiliki sisi simetris {u, v} (total derajat = 2|E|, sisi maks n(n-1)/2). Graf Berarah (Digraf) memiliki In-Degree & Out-Degree (total = |E|, sisi maks n(n-1)) serta konsep Strong vs Weak Connectivity.',
      analogy:
        'Jalan raya dua arah antar kota (Tak Berarah) vs jalan tol satu arah dan prasyarat mata kuliah DAG (Berarah), dengan jarak/kapasitas pipa sebagai bobot sisi.',
    },
    {
      title: 'Matriks Ketetanggaan vs Daftar Ketetanggaan',
      summary:
        'Matriks Ketetanggaan (V × V) mengecek sisi dalam O(1) dan dipakai di Floyd-Warshall (tak terhubung = ∞), tetapi memakan ruang O(V²). Daftar Ketetanggaan hemat memori O(V + E) untuk graf jarang.',
      analogy:
        'Tabel jarak lengkap antar seluruh kota di peta (Matriks) vs papan jadwal penerbangan langsung yang hanya mencatat kota tujuan aktif dari satu bandara (Daftar Ketetanggaan).',
    },
    {
      title: 'BFS (Queue FIFO) vs DFS (Stack LIFO / Rekursi)',
      summary:
        'BFS menelusuri tetangga lapis demi lapis menggunakan Queue sehingga menemukan rute dengan jumlah transit paling sedikit. DFS menyelam sedalam mungkin ke satu cabang lalu backtrack.',
      analogy:
        'BFS seperti gelombang radar yang meluas merata per radius; DFS seperti penjelajah gua yang menyusuri satu lorong sampai ujung buntu sebelum berbalik.',
    },
  ],
  lessonIntro: [
    {
      id: 'sd6-basics',
      title: 'Teori Dasar Graf G = (V, E), Metrik Derajat, DAG & Konektivitas',
      paragraphs: [
        'Graf didefinisikan secara matematis sebagai pasangan himpunan G = (V, E), di mana V adalah himpunan simpul (Vertex/Node) dan E adalah himpunan sisi (Edge) yang merepresentasikan relasi antar pasangan simpul. Setiap sisi dapat menyimpan atribut kuantitatif berupa bobot jarak, biaya, waktu tempuh, maupun kapasitas aliran maksimum.',
        'Pada graf umum (multigraf), dua simpul boleh dihubungkan oleh lebih dari satu sisi sejajar (parallel edges) atau sebuah sisi yang melengkung kembali ke simpul dirinya sendiri (self-loop, yang menyumbang +2 pada derajat simpul tak berarah). Pada Graf Sederhana (tanpa sisi ganda dan tanpa self-loop) dengan n simpul, jumlah sisi maksimum adalah n(n - 1) / 2 untuk graf tak berarah dan n(n - 1) untuk graf berarah.',
      ],
      bullets: [
        'Isolated Vertex vs Hub: Simpul dengan derajat 0 disebut isolated vertex (terisolasi tanpa koneksi), sedangkan simpul berderajat sangat tinggi berperan sebagai pusat distribusi (hub).',
        'DAG (Directed Acyclic Graph): Graf berarah tanpa siklus tertutup. Menjadi fondasi algoritma pengurutan topologi (seperti Algoritma Kahn untuk urutan dependensi tugas/kompilasi) serta analisis otoritas jaringan seperti PageRank.',
        'Strong vs Weak Connectivity (pada Digraf): Graf berarah disebut Strongly Connected apabila setiap pasangan simpul u dan v dapat saling menjangkau dua arah (u → v sekaligus v → u); disebut Weakly Connected apabila graf baru terhubung ketika tanda arah panahnya diabaikan.',
      ],
      table: {
        caption: 'Ringkasan Klasifikasi Graf & Rumus Derajat',
        headers: ['Jenis Graf', 'Notasi Sisi', 'Sisi Maksimum (Sederhana)', 'Aturan Derajat'],
        rows: [
          ['Graf Tak Berarah', '{u, v}', 'n(n - 1) / 2', 'Total derajat = 2 × |E| (self-loop dihitung +2)'],
          ['Graf Berarah (Digraf)', '(u, v)', 'n(n - 1)', 'Total In-Degree = Total Out-Degree = |E|'],
          ['Graf Berbobot', '(u, v, w)', 'Tergantung arah', 'Setiap sisi menyimpan bobot/kapasitas numerik w'],
        ],
      },
      codeExamples: [
        {
          title: '1. Implementasi Graf Berbobot (WeightedGraph) di Java',
          code: `import java.util.*;

public class WeightedGraph {
    static class Edge {
        String destination;
        int weight; // Jarak (km), biaya, atau kapasitas
        Edge(String destination, int weight) {
            this.destination = destination;
            this.weight = weight;
        }
    }

    private Map<String, List<Edge>> adj = new HashMap<>();

    public void addRoute(String from, String to, int distanceKm) {
        adj.computeIfAbsent(from, k -> new ArrayList<>()).add(new Edge(to, distanceKm));
        adj.computeIfAbsent(to, k -> new ArrayList<>()).add(new Edge(from, distanceKm));
    }
}`,
        },
        {
          title: '2. Menghitung Out-Degree dan In-Degree pada Graf Berarah',
          code: `import java.util.*;

public class DirectedGraphDegree {
    private Map<String, List<String>> adj = new HashMap<>();

    public void addDirectedEdge(String from, String to) {
        adj.computeIfAbsent(from, k -> new ArrayList<>()).add(to);
        adj.putIfAbsent(to, new ArrayList<>());
    }

    public int getOutDegree(String vertex) {
        return adj.getOrDefault(vertex, List.of()).size();
    }

    public int getInDegree(String target) {
        int inDeg = 0;
        for (List<String> neighbors : adj.values()) {
            for (String dest : neighbors) {
                if (dest.equals(target)) inDeg++;
            }
        }
        return inDeg;
    }
}`,
        },
      ],
    },
    {
      id: 'sd6-repr',
      title: 'Representasi Graf di Java: Adjacency Matrix vs Adjacency List',
      paragraphs: [
        'Dalam implementasi Java, terdapat dua cara utama merepresentasikan koneksi Graf di memori. Pertama, Matriks Ketetanggaan (Adjacency Matrix) menggunakan array 2D berukuran V × V: sel matrix[u][v] bernilai 1 (atau bobot w) bila terhubung, dan bernilai 0 (atau ∞ / Integer.MAX_VALUE pada algoritma jalur terpendek segala-pasangan seperti Floyd–Warshall) bila tidak ada sisi langsung.',
        'Kedua, Daftar Ketetanggaan (Adjacency List) menyimpan daftar tetangga hanya untuk sisi yang benar-benar ada menggunakan Map<String, List<String>> atau List<List<Integer>>. Karena mayoritas jaringan dunia nyata (peta jalan, rute pengiriman, jejaring sosial) bersifat jarang (sparse, |E| jauh di bawah V²), Daftar Ketetanggaan menjadi pilihan paling efisien.',
      ],
      codeExamples: [
        {
          title: '1. Implementasi Matriks Ketetanggaan (AdjacencyMatrix.java)',
          code: `public class AdjacencyMatrix {
    private int[][] matrix;
    private int numVertices;

    public AdjacencyMatrix(int numVertices) {
        this.numVertices = numVertices;
        this.matrix = new int[numVertices][numVertices];
    }

    public void addEdge(int u, int v) {
        matrix[u][v] = 1;
        matrix[v][u] = 1; // Simetris untuk graf tak berarah
    }

    public void removeEdge(int u, int v) {
        matrix[u][v] = 0;
        matrix[v][u] = 0;
    }

    public boolean hasEdge(int u, int v) {
        return matrix[u][v] == 1; // Pengecekan instan O(1)
    }
}`,
        },
        {
          title: '2. Implementasi Daftar Ketetanggaan (AdjacencyList.java)',
          code: `import java.util.*;

public class AdjacencyList {
    private Map<String, List<String>> adjList = new HashMap<>();

    public void addVertex(String label) {
        adjList.putIfAbsent(label, new ArrayList<>());
    }

    public void addEdge(String u, String v) {
        addVertex(u);
        addVertex(v);
        adjList.get(u).add(v);
        adjList.get(v).add(u);
    }
}`,
        },
      ],
    },
  ],
  simulatorGuide: {
    title: 'Simulasi Tengah Materi: Visualisasi Graf, Matriks & Traversal BFS/DFS',
    description:
      'Ubah mode Graf Tak Berarah vs Berarah, pantau perubahan Matriks Ketetanggaan serta Daftar Ketetanggaan secara sinkron, lalu jalankan animasi BFS (Queue) dan DFS (Stack/Rekursi) langkah demi langkah.',
    tasks: [
      'Bandingkan pola simetris vs asimetris pada Matriks Ketetanggaan saat beralih dari Graf Tak Berarah ke Graf Berarah.',
      'Jalankan BFS dari simpul awal dan perhatikan bagaimana antrean FIFO menyapu simpul per lapisan jarak.',
      'Jalankan DFS dari simpul awal yang sama dan amati bagaimana algoritma menyelam hingga ujung cabang sebelum backtrack.',
    ],
  },
  lessonDeepDive: [
    {
      id: 'sd6-traversal',
      title: 'Implementasi & Tabel Pelacakan Langkah BFS vs DFS',
      paragraphs: [
        'Misalkan kita memiliki graf tak berarah dengan sisi: 1 terhubung ke {2, 4}, 2 terhubung ke {1, 3, 5}, 3 terhubung ke {2, 5}, dan 4 terhubung ke {1, 5}. Baik BFS maupun DFS wajib mencatat simpul di dalam himpunan visited agar tidak berputar tanpa henti pada siklus 2–3–5.',
        'Perhatikan implementasi lengkap keduanya serta bagaimana perbedaan struktur data Queue (FIFO) pada BFS menghasilkan urutan 1 → 2 → 4 → 3 → 5, sedangkan penyelaman rekursif/Stack (LIFO) pada DFS menghasilkan urutan 1 → 2 → 3 → 5 → 4:',
      ],
      codeExample: {
        title: 'Implementasi Lengkap BFS (Queue) & DFS (Rekursif) pada Graf Numerik',
        code: `import java.util.*;

public class GraphTraversal {
    private Map<Integer, List<Integer>> adj = new HashMap<>();

    public void bfs(int start) {
        Set<Integer> visited = new HashSet<>();
        Queue<Integer> queue = new LinkedList<>();
        visited.add(start);
        queue.offer(start);

        while (!queue.isEmpty()) {
            int cur = queue.poll();
            System.out.print(cur + " ");
            for (int nb : adj.getOrDefault(cur, List.of())) {
                if (!visited.contains(nb)) {
                    visited.add(nb);
                    queue.offer(nb);
                }
            }
        }
    }

    public void dfs(int start) {
        dfsHelper(start, new HashSet<>());
    }

    private void dfsHelper(int cur, Set<Integer> visited) {
        visited.add(cur);
        System.out.print(cur + " ");
        for (int nb : adj.getOrDefault(cur, List.of())) {
            if (!visited.contains(nb)) {
                dfsHelper(nb, visited);
            }
        }
    }
}`,
      },
      table: {
        caption: 'Tabel Pelacakan 5 Langkah: BFS (1→2→4→3→5) vs DFS (1→2→3→5→4)',
        headers: ['Langkah', 'BFS: Simpul Keluar & Isi Queue', 'DFS: Simpul Dikunjungi & Call Stack'],
        rows: [
          ['Langkah 1', 'Kunjungi 1 | Enqueue tetangga {2, 4} → Queue: [2, 4]', 'Kunjungi 1 | Masuk ke tetangga pertama → Stack: [1 → 2]'],
          ['Langkah 2', 'Kunjungi 2 | Enqueue {3, 5} → Queue: [4, 3, 5]', 'Kunjungi 2 | Selami cabang terdalam → Stack: [1 → 2 → 3]'],
          ['Langkah 3', 'Kunjungi 4 | Tetangga 5 sudah tercatat → Queue: [3, 5]', 'Kunjungi 3 | Lanjut ke tetangga 5 → Stack: [1 → 2 → 3 → 5]'],
          ['Langkah 4', 'Kunjungi 3 | Semua tetangga visited → Queue: [5]', 'Kunjungi 5 | Lanjut ke tetangga 4 → Stack: [1 → 2 → 3 → 5 → 4]'],
          ['Langkah 5', 'Kunjungi 5 | Queue kosong [] (Selesai)', 'Kunjungi 4 | Mentok, backtrack hingga Stack kosong (Selesai)'],
        ],
      },
      prosCons: {
        title: 'Panduan Pemilihan BFS vs DFS (Keduanya O(V + E))',
        pros: [
          'BFS menjamin ditemukannya jalur dengan jumlah sisi (hop) paling pendek pada graf tak berbobot.',
          'DFS sangat ringkas ditulis secara rekursif dan unggul untuk deteksi siklus, topological sort, serta pencarian jalur labirin.',
        ],
        cons: [
          'BFS membutuhkan memori Queue yang lebar pada graf dengan faktor percabangan besar.',
          'DFS tidak menjamin rute pertama yang ditemukan adalah rute terpendek dan dapat memicu StackOverflow pada graf yang sangat dalam bila memakai rekursi.',
        ],
      },
    },
  ],
  codelab: {
    title: 'Codelab 6: FlightRouteGraph (Jaringan Rute, BFS & DFS)',
    fileName: 'FlightRouteGraph.java',
    context:
      'Lengkapi jaringan rute penerbangan menggunakan Daftar Ketetanggaan (HashMap) lengkap dengan method addCity, addRoute, displayRoutes, serta algoritma traversal BFS dan DFS dimulai dari Jakarta sesuai Modul 6.',
    instructions:
      'Isi 10 bagian rumpang pada struktur Adjacency List, loop BFS (Queue), dan rekursi DFS di bawah ini, lalu klik Periksa & Jalankan.',
    blanks: {
      b1: {
        id: 'b1',
        acceptedAnswers: ['HashMap<>', 'HashMap<String, List<String>>'],
        placeholder: 'HashMap<>',
        hint: 'Inisialisasi Map Daftar Ketetanggaan menggunakan HashMap<>.',
        widthCh: 11,
      },
      b2: {
        id: 'b2',
        acceptedAnswers: ['HashSet<>', 'HashSet<String>'],
        placeholder: 'HashSet<>',
        hint: 'Gunakan HashSet<> untuk mencatat kota yang sudah dikunjungi.',
        widthCh: 11,
      },
      b3: {
        id: 'b3',
        acceptedAnswers: ['LinkedList<>', 'LinkedList<String>'],
        placeholder: 'LinkedList<>',
        hint: 'Implementasikan antrean Queue dengan LinkedList<>.',
        widthCh: 14,
      },
      b4: {
        id: 'b4',
        acceptedAnswers: ['start'],
        placeholder: 'node',
        hint: 'Tandai kota awal (start) sebagai dikunjungi sebelum loop dimulai.',
        widthCh: 7,
      },
      b5: {
        id: 'b5',
        acceptedAnswers: ['isEmpty'],
        placeholder: 'method',
        hint: 'Loop BFS terus berjalan selama Queue tidak kosong (!queue.isEmpty()).',
        widthCh: 9,
      },
      b6: {
        id: 'b6',
        acceptedAnswers: ['poll'],
        placeholder: 'method',
        hint: 'Keluarkan kota terdepan dari antrean FIFO menggunakan poll().',
        widthCh: 6,
      },
      b7: {
        id: 'b7',
        acceptedAnswers: ['neighbor'],
        placeholder: 'var',
        hint: 'Periksa apakah kota tetangga (neighbor) belum pernah dikunjungi.',
        widthCh: 10,
      },
      b8: {
        id: 'b8',
        acceptedAnswers: ['start'],
        placeholder: 'node',
        hint: 'Mulai pemanggilan awal dfsHelper dari kota start.',
        widthCh: 7,
      },
      b9: {
        id: 'b9',
        acceptedAnswers: ['current'],
        placeholder: 'var',
        hint: 'Ambil daftar rute tetangga milik kota current.',
        widthCh: 9,
      },
      b10: {
        id: 'b10',
        acceptedAnswers: ['neighbor'],
        placeholder: 'var',
        hint: 'Lakukan pemanggilan rekursif dfsHelper menuju kota neighbor.',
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
      { lineNumber: 3, parts: [{ type: 'text', value: '    public void addCity(String city) { adjList.putIfAbsent(city, new ArrayList<>()); }' }] },
      { lineNumber: 4, parts: [{ type: 'text', value: '    public void addRoute(String a, String b) { addCity(a); addCity(b); adjList.get(a).add(b); adjList.get(b).add(a); }' }] },
      { lineNumber: 5, parts: [{ type: 'text', value: '    public void displayRoutes() {' }] },
      { lineNumber: 6, parts: [{ type: 'text', value: '        System.out.println("=== FLIGHT ROUTE NETWORK ===");' }] },
      { lineNumber: 7, parts: [{ type: 'text', value: '        adjList.forEach((city, routes) -> System.out.println(city + " -> " + routes));' }] },
      { lineNumber: 8, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 9, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 10, parts: [{ type: 'text', value: '    public void bfs(String start) {' }] },
      {
        lineNumber: 11,
        parts: [
          { type: 'text', value: '        Set<String> visited = new ' },
          { type: 'blank', blankId: 'b2' },
          { type: 'text', value: '();' },
        ],
      },
      {
        lineNumber: 12,
        parts: [
          { type: 'text', value: '        Queue<String> queue = new ' },
          { type: 'blank', blankId: 'b3' },
          { type: 'text', value: '();' },
        ],
      },
      {
        lineNumber: 13,
        parts: [
          { type: 'text', value: '        visited.add(' },
          { type: 'blank', blankId: 'b4' },
          { type: 'text', value: '); queue.add(start);' },
        ],
      },
      {
        lineNumber: 14,
        parts: [
          { type: 'text', value: '        while (!queue.' },
          { type: 'blank', blankId: 'b5' },
          { type: 'text', value: '()) {' },
        ],
      },
      {
        lineNumber: 15,
        parts: [
          { type: 'text', value: '            String current = queue.' },
          { type: 'blank', blankId: 'b6' },
          { type: 'text', value: '();' },
        ],
      },
      { lineNumber: 16, parts: [{ type: 'text', value: '            System.out.println("Visited: " + current);' }] },
      { lineNumber: 17, parts: [{ type: 'text', value: '            for (String neighbor : adjList.get(current)) {' }] },
      {
        lineNumber: 18,
        parts: [
          { type: 'text', value: '                if (!visited.contains(' },
          { type: 'blank', blankId: 'b7' },
          { type: 'text', value: ')) { visited.add(neighbor); queue.add(neighbor); }' },
        ],
      },
      { lineNumber: 19, parts: [{ type: 'text', value: '            }' }] },
      { lineNumber: 20, parts: [{ type: 'text', value: '        }' }] },
      { lineNumber: 21, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 22, parts: [{ type: 'text', value: '' }] },
      { lineNumber: 23, parts: [{ type: 'text', value: '    public void dfs(String start) {' }] },
      {
        lineNumber: 24,
        parts: [
          { type: 'text', value: '        dfsHelper(' },
          { type: 'blank', blankId: 'b8' },
          { type: 'text', value: ', new HashSet<>());' },
        ],
      },
      { lineNumber: 25, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 26, parts: [{ type: 'text', value: '    private void dfsHelper(String current, Set<String> visited) {' }] },
      { lineNumber: 27, parts: [{ type: 'text', value: '        visited.add(current); System.out.println("Visited: " + current);' }] },
      {
        lineNumber: 28,
        parts: [
          { type: 'text', value: '        for (String neighbor : adjList.get(' },
          { type: 'blank', blankId: 'b9' },
          { type: 'text', value: ')) {' },
        ],
      },
      {
        lineNumber: 29,
        parts: [
          { type: 'text', value: '            if (!visited.contains(neighbor)) dfsHelper(' },
          { type: 'blank', blankId: 'b10' },
          { type: 'text', value: ', visited);' },
        ],
      },
      { lineNumber: 30, parts: [{ type: 'text', value: '        }' }] },
      { lineNumber: 31, parts: [{ type: 'text', value: '    }' }] },
      { lineNumber: 32, parts: [{ type: 'text', value: '}' }] },
    ],
    expectedOutput: [
      '=== FLIGHT ROUTE NETWORK ===',
      'Jakarta -> [Surabaya, Bali]',
      'Surabaya -> [Jakarta, Yogyakarta, Makassar]',
      '=== BFS FROM: Jakarta ===',
      'Visited: Jakarta',
      'Visited: Surabaya',
      'Visited: Bali',
      'Visited: Yogyakarta',
      'Visited: Makassar',
      'Visited: Semarang',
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
  challenge: {
    title: 'Demo Modul 6: Food Ordering System — DeliveryGraph (Node, BFS/DFS & OrderManager)',
    projectName: 'Proyek Food Ordering System (Modul 6)',
    scenario:
      'Sempurnakan Food Ordering System dengan jaringan pengiriman kurir restoran melalui class DeliveryGraph! Setiap titik lokasi direpresentasikan oleh nested class Node (locationName dan List<String> neighbors). Integrasikan ke OrderManager melalui displayDeliveryRoutes() dan exploreRoutes(String start) untuk membuktikan perbedaan urutan jelajah BFS vs DFS.',
    requirements: [
      'Buat nested class Node berisi locationName (String) dan neighbors (List<String>) di dalam DeliveryGraph.',
      'Simpan daftar lokasi dalam Map<String, Node> nodes = new HashMap<>() dengan method addLocation, addRoute (dua arah), dan displayRoutes().',
      'Implementasikan bfs(String start) memakai Queue<String> dan dfs(String start) memakai helper rekursif.',
      'Buat class OrderManager yang membungkus DeliveryGraph dengan method displayDeliveryRoutes() dan exploreRoutes(String start), lalu demonstrasikan topologi rute di main() yang menghasilkan urutan BFS berbeda dari DFS.',
    ],
    starterCode: `import java.util.*;

public class DeliverySystemM6 {
    static class DeliveryGraph {
        static class Node {
            String locationName;
            List<String> neighbors = new ArrayList<>();
            Node(String locationName) { this.locationName = locationName; }
        }

        private Map<String, Node> nodes = new HashMap<>();

        public void addLocation(String name) {
            nodes.putIfAbsent(name, new Node(name));
        }

        public void addRoute(String from, String to) {
            // TODO 1: Hubungkan rute pengiriman dua arah (tak berarah)
        }

        public void displayRoutes() {
            // TODO 2: Tampilkan daftar ketetanggaan seluruh titik pengiriman
        }

        public void bfs(String start) {
            // TODO 3: Jelajahi zona pengiriman per lapisan jarak dengan Queue
        }

        public void dfs(String start) {
            // TODO 4: Jelajahi jalur pengiriman mendalam dengan rekursi
        }
    }

    static class OrderManager {
        DeliveryGraph deliveryGraph = new DeliveryGraph();

        public void displayDeliveryRoutes() {
            deliveryGraph.displayRoutes();
        }

        public void exploreRoutes(String start) {
            // TODO 5: Jalankan bfs(start) dan dfs(start)
        }
    }

    public static void main(String[] args) {
        // TODO 6: Bangun rute dari "Restoran" dan buktikan urutan BFS != DFS
    }
}`,
    solutionCode: `import java.util.*;

public class DeliverySystemM6 {
    static class DeliveryGraph {
        static class Node {
            String locationName;
            List<String> neighbors = new ArrayList<>();
            Node(String locationName) { this.locationName = locationName; }
        }

        private Map<String, Node> nodes = new HashMap<>();

        public void addLocation(String name) {
            nodes.putIfAbsent(name, new Node(name));
        }

        public void addRoute(String from, String to) {
            addLocation(from);
            addLocation(to);
            nodes.get(from).neighbors.add(to);
            nodes.get(to).neighbors.add(from);
        }

        public void displayRoutes() {
            System.out.println("=== DELIVERY ROUTE NETWORK ===");
            for (Node node : nodes.values()) {
                System.out.println(node.locationName + " -> " + node.neighbors);
            }
        }

        public void bfs(String start) {
            Set<String> visited = new HashSet<>();
            Queue<String> queue = new LinkedList<>();
            visited.add(start);
            queue.offer(start);
            System.out.print("BFS Order: ");
            while (!queue.isEmpty()) {
                String current = queue.poll();
                System.out.print(current + " ");
                Node node = nodes.get(current);
                if (node != null) {
                    for (String neighbor : node.neighbors) {
                        if (!visited.contains(neighbor)) {
                            visited.add(neighbor);
                            queue.offer(neighbor);
                        }
                    }
                }
            }
            System.out.println();
        }

        public void dfs(String start) {
            System.out.print("DFS Order: ");
            dfsHelper(start, new HashSet<>());
            System.out.println();
        }

        private void dfsHelper(String current, Set<String> visited) {
            visited.add(current);
            System.out.print(current + " ");
            Node node = nodes.get(current);
            if (node != null) {
                for (String neighbor : node.neighbors) {
                    if (!visited.contains(neighbor)) {
                        dfsHelper(neighbor, visited);
                    }
                }
            }
        }
    }

    static class OrderManager {
        DeliveryGraph deliveryGraph = new DeliveryGraph();

        public void displayDeliveryRoutes() {
            deliveryGraph.displayRoutes();
        }

        public void exploreRoutes(String start) {
            deliveryGraph.bfs(start);
            deliveryGraph.dfs(start);
        }
    }

    public static void main(String[] args) {
        OrderManager manager = new OrderManager();
        manager.deliveryGraph.addRoute("Restoran", "Klojen");
        manager.deliveryGraph.addRoute("Restoran", "Lowokwaru");
        manager.deliveryGraph.addRoute("Klojen", "Blimbing");
        manager.deliveryGraph.addRoute("Blimbing", "Sukun");
        manager.displayDeliveryRoutes();
        manager.exploreRoutes("Restoran");
    }
}`,
    rules: [
      {
        id: 'r1',
        label: 'Mendefinisikan nested class Node dengan locationName dan List<String> neighbors',
        anyPatterns: ['class\\s+Node[\\s\\S]*locationName[\\s\\S]*neighbors'],
      },
      {
        id: 'r2',
        label: 'Menambahkan rute dua arah pada addRoute (from -> to dan to -> from)',
        anyPatterns: ['neighbors\\.add\\(\\s*to\\s*\\)[\\s\\S]*neighbors\\.add\\(\\s*from\\s*\\)'],
      },
      {
        id: 'r3',
        label: 'Mengimplementasikan BFS memakai Queue (LinkedList) dan poll()',
        anyPatterns: ['Queue\\s*<\\s*String\\s*>[\\s\\S]*!queue\\.isEmpty\\(\\)[\\s\\S]*queue\\.poll\\(\\)'],
      },
      {
        id: 'r4',
        label: 'Mengimplementasikan DFS secara rekursif dengan pelacakan visited',
        anyPatterns: ['dfsHelper\\s*\\([\\s\\S]*!visited\\.contains\\([^)]+\\)[\\s\\S]*dfsHelper\\s*\\('],
      },
      {
        id: 'r5',
        label: 'Mendelegasikan displayDeliveryRoutes() dan exploreRoutes() pada OrderManager',
        anyPatterns: ['displayDeliveryRoutes\\s*\\(\\)[\\s\\S]*exploreRoutes\\s*\\('],
      },
    ],
    expectedOutput: [
      '=== DELIVERY ROUTE NETWORK ===',
      'Restoran -> [Klojen, Lowokwaru]',
      'Klojen -> [Restoran, Blimbing]',
      'Lowokwaru -> [Restoran]',
      'Blimbing -> [Klojen, Sukun]',
      'Sukun -> [Blimbing]',
      'BFS Order: Restoran Klojen Lowokwaru Blimbing Sukun ',
      'DFS Order: Restoran Klojen Blimbing Sukun Lowokwaru ',
    ],
  },
  quiz: [
    {
      id: 'm6-q1',
      question: 'Pada graf tak berarah sederhana dengan 5 simpul dan 6 sisi, berapakah jumlah total derajat seluruh simpul serta batas maksimum sisi yang mungkin?',
      options: [
        'Total derajat = 6, sisi maksimum = 10',
        'Total derajat = 12, sisi maksimum = 10 (dari rumus 5×4/2)',
        'Total derajat = 12, sisi maksimum = 20',
        'Total derajat = 10, sisi maksimum = 25',
      ],
      correctIndex: 1,
      explanation:
        'Pada graf tak berarah sederhana: Total Derajat = 2 × |E| = 2 × 6 = 12, sedangkan jumlah sisi maksimum untuk n = 5 adalah n(n - 1) / 2 = 5 × 4 / 2 = 10.',
    },
    {
      id: 'm6-q2',
      question: 'Apa perbedaan antara Strongly Connected dan Weakly Connected pada Graf Berarah (Digraf)?',
      options: [
        'Strongly Connected berarti graf tidak punya sisi, Weakly Connected punya banyak sisi',
        'Strongly Connected menjamin setiap pasangan simpul saling terjangkau dua arah mengikuti arah panah; Weakly Connected hanya terhubung bila arah panah diabaikan',
        'Strongly Connected wajib menggunakan Adjacency Matrix',
        'Keduanya hanya berlaku pada Binary Tree',
      ],
      correctIndex: 1,
      explanation:
        'Konektivitas kuat menuntut adanya lintasan berarah bolak-balik u → v dan v → u untuk semua pasangan simpul, sedangkan konektivitas lemah hanya terhubung pada kerangka graf tak berarahnya.',
    },
    {
      id: 'm6-q3',
      question: 'Kapan representasi Daftar Ketetanggaan (Adjacency List) jauh lebih unggul dibanding Matriks Ketetanggaan?',
      options: [
        'Ketika graf bersifat jarang (sparse) dan berukuran besar sehingga menghemat ruang menjadi O(V + E)',
        'Ketika ingin memeriksa keberadaan sisi (u, v) tanpa membaca list sama sekali',
        'Ketika menjalankan perkalian matriks padat Floyd-Warshall',
        'Ketika graf tidak memiliki simpul',
      ],
      correctIndex: 0,
      explanation:
        'Daftar Ketetanggaan hanya menyimpan sisi yang benar-benar ada (O(V + E)), tidak memboroskan memori O(V²) untuk sel kosong bernilai 0 atau ∞.',
    },
    {
      id: 'm6-q4',
      question: 'Struktur data apa yang menjadi penggerak utama algoritma Breadth-First Search (BFS) dan berapa kompleksitas waktunya pada Daftar Ketetanggaan?',
      options: [
        'Stack (LIFO) dengan kompleksitas O(V²)',
        'Queue (FIFO) dengan kompleksitas O(V + E)',
        'Binary Search Tree dengan kompleksitas O(log V)',
        'PriorityQueue dengan kompleksitas O(1)',
      ],
      correctIndex: 1,
      explanation:
        'BFS menggunakan Queue (FIFO) untuk menjamin kunjungan simpul level demi level dengan kompleksitas waktu O(V + E).',
    },
    {
      id: 'm6-q5',
      question: 'Pada jaringan penerbangan (Jakarta terhubung ke Surabaya & Bali; Surabaya ke Yogyakarta & Makassar; Yogyakarta ke Semarang), urutan traversal DFS dari Jakarta adalah:',
      options: [
        'Jakarta → Surabaya → Bali → Yogyakarta → Makassar → Semarang',
        'Jakarta → Surabaya → Yogyakarta → Semarang → Makassar → Bali',
        'Jakarta → Bali → Surabaya → Semarang → Yogyakarta → Makassar',
        'Jakarta → Semarang → Yogyakarta → Surabaya → Bali → Makassar',
      ],
      correctIndex: 1,
      explanation:
        'DFS menyelam sedalam mungkin terlebih dahulu: Jakarta → Surabaya → Yogyakarta → Semarang (ujung cabang, backtrack ke Surabaya) → Makassar → Bali.',
    },
  ],
};
