import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, Plus, RotateCcw, SkipBack, SkipForward } from 'lucide-react';

interface SimulatorProps {
  onInteract: () => void;
}

interface GraphNode {
  id: string;
  x: number;
  y: number;
}

interface GraphEdge {
  from: string;
  to: string;
  weight: number;
}

interface TraversalStep {
  stepLabel: string;
  processed: string | null;
  frontier: string[];
  visited: string[];
  order: string[];
  note: string;
}

type PresetId = 'undirected5' | 'directed4' | 'flight';

const PRESETS: Record<
  PresetId,
  { label: string; directed: boolean; weighted: boolean; nodes: GraphNode[]; edges: GraphEdge[] }
> = {
  undirected5: {
    label: 'Graf 5 Simpul (Modul 6)',
    directed: false,
    weighted: false,
    nodes: [
      { id: '1', x: 110, y: 150 },
      { id: '2', x: 260, y: 55 },
      { id: '3', x: 410, y: 150 },
      { id: '4', x: 260, y: 265 },
      { id: '5', x: 260, y: 150 },
    ],
    edges: [
      { from: '1', to: '2', weight: 4 },
      { from: '1', to: '4', weight: 6 },
      { from: '2', to: '3', weight: 5 },
      { from: '2', to: '5', weight: 2 },
      { from: '3', to: '4', weight: 7 },
      { from: '3', to: '5', weight: 3 },
    ],
  },
  directed4: {
    label: 'Digraf A–D (Hal. 14)',
    directed: true,
    weighted: false,
    nodes: [
      { id: 'A', x: 260, y: 50 },
      { id: 'B', x: 260, y: 155 },
      { id: 'C', x: 410, y: 180 },
      { id: 'D', x: 130, y: 255 },
    ],
    edges: [
      { from: 'A', to: 'B', weight: 3 },
      { from: 'A', to: 'D', weight: 8 },
      { from: 'B', to: 'C', weight: 2 },
      { from: 'C', to: 'D', weight: 4 },
    ],
  },
  flight: {
    label: 'Rute Penerbangan (Codelab)',
    directed: false,
    weighted: true,
    nodes: [
      { id: 'Jakarta', x: 95, y: 135 },
      { id: 'Surabaya', x: 255, y: 80 },
      { id: 'Bali', x: 255, y: 245 },
      { id: 'Yogyakarta', x: 410, y: 65 },
      { id: 'Makassar', x: 425, y: 235 },
      { id: 'Semarang', x: 520, y: 135 },
    ],
    edges: [
      { from: 'Jakarta', to: 'Surabaya', weight: 780 },
      { from: 'Jakarta', to: 'Bali', weight: 1180 },
      { from: 'Surabaya', to: 'Yogyakarta', weight: 325 },
      { from: 'Surabaya', to: 'Makassar', weight: 800 },
      { from: 'Bali', to: 'Makassar', weight: 635 },
      { from: 'Yogyakarta', to: 'Semarang', weight: 130 },
    ],
  },
};

function buildAdjacencyMap(
  nodes: GraphNode[],
  edges: GraphEdge[],
  directed: boolean
): Record<string, { to: string; weight: number }[]> {
  const map: Record<string, { to: string; weight: number }[]> = {};
  for (const n of nodes) map[n.id] = [];
  for (const e of edges) {
    if (map[e.from] && !map[e.from].some((x) => x.to === e.to)) {
      map[e.from].push({ to: e.to, weight: e.weight });
    }
    if (!directed && map[e.to] && !map[e.to].some((x) => x.to === e.from)) {
      map[e.to].push({ to: e.from, weight: e.weight });
    }
  }
  return map;
}

function generateBfsSteps(
  start: string,
  adj: Record<string, { to: string; weight: number }[]>
): TraversalStep[] {
  if (!adj[start]) return [];
  const steps: TraversalStep[] = [];
  const visited = new Set<string>([start]);
  const queue: string[] = [start];
  const order: string[] = [];

  steps.push({
    stepLabel: 'Awal',
    processed: null,
    frontier: [...queue],
    visited: [...visited],
    order: [...order],
    note: `Simpul ${start} ditandai dikunjungi dan dimasukkan ke Queue (FIFO).`,
  });

  let idx = 1;
  while (queue.length > 0) {
    const current = queue.shift()!;
    order.push(current);
    const newlyAdded: string[] = [];
    for (const { to } of adj[current] || []) {
      if (!visited.has(to)) {
        visited.add(to);
        queue.push(to);
        newlyAdded.push(to);
      }
    }
    steps.push({
      stepLabel: `${idx}`,
      processed: current,
      frontier: [...queue],
      visited: [...visited],
      order: [...order],
      note:
        newlyAdded.length > 0
          ? `Ambil ${current} dari depan Queue. Tetangga baru (${newlyAdded.join(', ')}) masuk belakang Queue.`
          : `Ambil ${current} dari Queue. Semua tetangganya sudah dikunjungi.`,
    });
    idx += 1;
  }
  return steps;
}

function generateDfsSteps(
  start: string,
  adj: Record<string, { to: string; weight: number }[]>
): TraversalStep[] {
  if (!adj[start]) return [];
  const steps: TraversalStep[] = [];
  const visited = new Set<string>();
  const stack: string[] = [start];
  const order: string[] = [];

  steps.push({
    stepLabel: 'Awal',
    processed: null,
    frontier: [...stack],
    visited: [],
    order: [],
    note: `Simpul ${start} didorong (push) ke Stack (LIFO) sebagai titik awal.`,
  });

  let idx = 1;
  while (stack.length > 0) {
    const current = stack.pop()!;
    if (visited.has(current)) continue;
    visited.add(current);
    order.push(current);

    const neighbors = (adj[current] || []).map((n) => n.to);
    const pushed: string[] = [];
    // Push in reverse so first neighbor is at TOP of stack (matches recursive DFS order)
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited.has(neighbors[i])) {
        stack.push(neighbors[i]);
        pushed.push(neighbors[i]);
      }
    }
    steps.push({
      stepLabel: `${idx}`,
      processed: current,
      frontier: [...stack],
      visited: [...visited],
      order: [...order],
      note:
        pushed.length > 0
          ? `Proses ${current} dari TOP Stack. Dorong tetangga (${pushed.reverse().join(', ')}) ke Stack untuk diselami.`
          : `Proses ${current}. Tidak ada tetangga baru — algoritma melakukan backtrack.`,
    });
    idx += 1;
  }
  return steps;
}

export function GraphSimulator({ onInteract }: SimulatorProps) {
  const [preset, setPreset] = useState<PresetId>('undirected5');
  const [directed, setDirected] = useState<boolean>(PRESETS.undirected5.directed);
  const [weighted, setWeighted] = useState<boolean>(PRESETS.undirected5.weighted);
  const [nodes, setNodes] = useState<GraphNode[]>(PRESETS.undirected5.nodes);
  const [edges, setEdges] = useState<GraphEdge[]>(PRESETS.undirected5.edges);

  const [edgeFrom, setEdgeFrom] = useState<string>('1');
  const [edgeTo, setEdgeTo] = useState<string>('5');
  const [edgeWeight, setEdgeWeight] = useState<string>('4');

  const [repTab, setRepTab] = useState<'list' | 'matrix' | 'degrees'>('list');
  const [algo, setAlgo] = useState<'bfs' | 'dfs'>('bfs');
  const [startNode, setStartNode] = useState<string>('1');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const adj = useMemo(() => buildAdjacencyMap(nodes, edges, directed), [nodes, edges, directed]);

  const steps = useMemo(
    () => (algo === 'bfs' ? generateBfsSteps(startNode, adj) : generateDfsSteps(startNode, adj)),
    [algo, startNode, adj]
  );

  const currentStep = steps[Math.min(stepIdx, Math.max(0, steps.length - 1))] || null;

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => prev + 1);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, steps.length]);

  const applyPreset = (id: PresetId) => {
    onInteract();
    const p = PRESETS[id];
    setPreset(id);
    setDirected(p.directed);
    setWeighted(p.weighted);
    setNodes(p.nodes);
    setEdges(p.edges);
    setStartNode(p.nodes[0].id);
    setEdgeFrom(p.nodes[0].id);
    setEdgeTo(p.nodes[p.nodes.length - 1].id);
    setStepIdx(0);
    setIsPlaying(false);
  };

  const handleAddEdge = () => {
    if (!edgeFrom || !edgeTo || edgeFrom === edgeTo) return;
    onInteract();
    const w = Math.max(1, Number.parseInt(edgeWeight, 10) || 1);
    const exists = edges.some((e) =>
      directed
        ? e.from === edgeFrom && e.to === edgeTo
        : (e.from === edgeFrom && e.to === edgeTo) || (e.from === edgeTo && e.to === edgeFrom)
    );
    if (exists) return;
    setEdges((prev) => [...prev, { from: edgeFrom, to: edgeTo, weight: w }]);
    setStepIdx(0);
    setIsPlaying(false);
  };

  const degreeStats = useMemo(() => {
    return nodes.map((n) => {
      if (!directed) {
        const deg = adj[n.id]?.length ?? 0;
        return { id: n.id, inDeg: deg, outDeg: deg, total: deg };
      }
      const outDeg = edges.filter((e) => e.from === n.id).length;
      const inDeg = edges.filter((e) => e.to === n.id).length;
      return { id: n.id, inDeg, outDeg, total: inDeg + outDeg };
    });
  }, [nodes, edges, adj, directed]);

  return (
    <div className="space-y-6">
      {/* Preset & Mode Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-app-elevated rounded-lg border border-app-border">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => applyPreset(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                preset === id ? 'bg-app-surface text-app-brand shadow-xs' : 'text-app-muted'
              }`}
            >
              {PRESETS[id].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-app-body">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={directed}
              onChange={(e) => {
                setDirected(e.target.checked);
                setStepIdx(0);
                setIsPlaying(false);
                onInteract();
              }}
              className="rounded border-app-border-strong"
            />
            Graf Berarah (Digraf)
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={weighted}
              onChange={(e) => {
                setWeighted(e.target.checked);
                onInteract();
              }}
              className="rounded border-app-border-strong"
            />
            Berbobot
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Graph Canvas + Traversal Player */}
        <div className="lg:col-span-7 bg-app-surface border border-app-border rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-app-ink">Visualisasi Graf G = (V, E)</h3>
              <p className="text-xs text-app-muted tabular-nums">
                |V| = <strong className="font-mono text-app-ink">{nodes.length}</strong> simpul ·
                |E| = <strong className="font-mono text-app-ink">{edges.length}</strong> sisi ·
                Total Derajat:{' '}
                <strong className="font-mono text-app-brand">
                  {directed ? edges.length : edges.length * 2}
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => applyPreset(preset)}
              className="inline-flex items-center gap-1 text-xs text-app-muted hover:text-app-ink cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Preset
            </button>
          </div>

          <div className="bg-app-elevated border border-app-border rounded-lg overflow-x-auto">
            <svg viewBox="0 0 580 310" className="w-full h-[300px] min-w-[460px]">
              <defs>
                <marker
                  id="graph-arrow"
                  viewBox="0 0 10 10"
                  refX="26"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                </marker>
              </defs>

              {/* Edges */}
              {edges.map((edge, idx) => {
                const u = nodes.find((n) => n.id === edge.from);
                const v = nodes.find((n) => n.id === edge.to);
                if (!u || !v) return null;
                const mx = (u.x + v.x) / 2;
                const my = (u.y + v.y) / 2;
                const bothVisited =
                  currentStep?.order.includes(edge.from) && currentStep?.order.includes(edge.to);
                return (
                  <g key={`${edge.from}-${edge.to}-${idx}`}>
                    <line
                      x1={u.x}
                      y1={u.y}
                      x2={v.x}
                      y2={v.y}
                      stroke={bothVisited ? '#1D4ED8' : '#94A3B8'}
                      strokeWidth={bothVisited ? 2.5 : 2}
                      markerEnd={directed ? 'url(#graph-arrow)' : undefined}
                    />
                    {weighted && (
                      <g>
                        <rect
                          x={mx - 18}
                          y={my - 10}
                          width={36}
                          height={18}
                          rx={4}
                          fill="#FFFFFF"
                          stroke="#CBD5E1"
                        />
                        <text
                          x={mx}
                          y={my + 3}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="600"
                          fontFamily="JetBrains Mono, monospace"
                          fill="#0F172A"
                        >
                          {edge.weight}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {nodes.map((node) => {
                const isCurrent = currentStep?.processed === node.id;
                const isOrdered = currentStep?.order.includes(node.id);
                const isFrontier = currentStep?.frontier.includes(node.id);
                const longLabel = node.id.length > 3;

                let fill = '#FFFFFF';
                let stroke = '#1E3A5F';
                let textFill = '#0F172A';

                if (isCurrent) {
                  fill = '#D97706';
                  stroke = '#B45309';
                  textFill = '#FFFFFF';
                } else if (isOrdered) {
                  fill = '#1E3A5F';
                  stroke = '#1E3A5F';
                  textFill = '#FFFFFF';
                } else if (isFrontier) {
                  fill = '#FEF3C7';
                  stroke = '#D97706';
                }

                return (
                  <g
                    key={node.id}
                    onClick={() => {
                      setStartNode(node.id);
                      setStepIdx(0);
                      setIsPlaying(false);
                      onInteract();
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={longLabel ? 28 : 20}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isCurrent ? 3 : 2}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fontSize={longLabel ? '9.5' : '13'}
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                      fill={textFill}
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* BFS / DFS Stepper Controls */}
          <div className="rounded-lg border border-app-border bg-app-elevated p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 p-1 bg-app-surface rounded-lg border border-app-border">
                  <button
                    type="button"
                    onClick={() => {
                      setAlgo('bfs');
                      setStepIdx(0);
                      setIsPlaying(false);
                      onInteract();
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                      algo === 'bfs' ? 'bg-app-primary text-white' : 'text-app-muted'
                    }`}
                  >
                    BFS (Queue)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAlgo('dfs');
                      setStepIdx(0);
                      setIsPlaying(false);
                      onInteract();
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                      algo === 'dfs' ? 'bg-app-primary text-white' : 'text-app-muted'
                    }`}
                  >
                    DFS (Stack)
                  </button>
                </div>

                <select
                  value={startNode}
                  onChange={(e) => {
                    setStartNode(e.target.value);
                    setStepIdx(0);
                    setIsPlaying(false);
                    onInteract();
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-app-border bg-app-surface font-mono text-xs text-app-ink"
                  aria-label="Simpul Awal Traversal"
                >
                  {nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      Mulai: {n.id}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx((p) => Math.max(0, p - 1));
                  }}
                  className="p-2 rounded-lg border border-app-border bg-app-surface hover:bg-app-elevated cursor-pointer"
                >
                  <SkipBack className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onInteract();
                    if (isPlaying) {
                      setIsPlaying(false);
                    } else {
                      if (stepIdx >= steps.length - 1) setStepIdx(0);
                      setIsPlaying(true);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-medium cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? 'Jeda' : 'Putar'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onInteract();
                    setIsPlaying(false);
                    setStepIdx((p) => Math.min(steps.length - 1, p + 1));
                  }}
                  className="p-2 rounded-lg border border-app-border bg-app-surface hover:bg-app-elevated cursor-pointer"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {currentStep && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs pt-1">
                <div className="bg-app-surface border border-app-border rounded-lg p-2.5">
                  <div className="text-app-muted">
                    {algo === 'bfs' ? 'Queue (FIFO)' : 'Stack (LIFO)'}
                  </div>
                  <div className="font-mono font-bold text-app-brand mt-0.5">
                    [{currentStep.frontier.join(', ')}]
                  </div>
                </div>
                <div className="bg-app-surface border border-app-border rounded-lg p-2.5">
                  <div className="text-app-muted">Himpunan Dikunjungi</div>
                  <div className="font-mono font-bold text-app-ink mt-0.5">
                    &#123;{currentStep.visited.join(', ')}&#125;
                  </div>
                </div>
                <div className="bg-app-surface border border-app-border rounded-lg p-2.5">
                  <div className="text-app-muted">Urutan Traversal</div>
                  <div className="font-mono font-bold text-app-accent mt-0.5">
                    {currentStep.order.length > 0 ? currentStep.order.join(' → ') : '—'}
                  </div>
                </div>
              </div>
            )}

            {currentStep && (
              <p className="text-xs text-app-body">
                <strong className="text-app-brand">Langkah {currentStep.stepLabel}:</strong>{' '}
                {currentStep.note}
              </p>
            )}
          </div>
        </div>

        {/* Right Live Representation Sync Deck */}
        <div className="lg:col-span-5 space-y-5">
          {/* Add Edge Box */}
          <div className="bg-app-surface border border-app-border rounded-xl p-5 space-y-3">
            <div className="text-sm font-bold text-app-ink">Tambah Sisi (Edge) Baru</div>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={edgeFrom}
                onChange={(e) => setEdgeFrom(e.target.value)}
                className="px-2.5 py-2 rounded-lg border border-app-border font-mono text-xs bg-app-surface"
              >
                {nodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.id}
                  </option>
                ))}
              </select>
              <select
                value={edgeTo}
                onChange={(e) => setEdgeTo(e.target.value)}
                className="px-2.5 py-2 rounded-lg border border-app-border font-mono text-xs bg-app-surface"
              >
                {nodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.id}
                  </option>
                ))}
              </select>
              {weighted ? (
                <input
                  type="number"
                  min={1}
                  value={edgeWeight}
                  onChange={(e) => setEdgeWeight(e.target.value)}
                  className="px-2.5 py-2 rounded-lg border border-app-border font-mono text-xs tabular-nums"
                  placeholder="Bobot"
                />
              ) : (
                <button
                  type="button"
                  onClick={handleAddEdge}
                  className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white text-xs font-medium cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Tambah
                </button>
              )}
            </div>
            {weighted && (
              <button
                type="button"
                onClick={handleAddEdge}
                className="w-full inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white text-xs font-medium cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Sisi Berbobot
              </button>
            )}
          </div>

          {/* Synchronized Matrix / List / Degree Inspector */}
          <div className="bg-app-surface border border-app-border rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-1 p-1 bg-app-elevated rounded-lg border border-app-border">
              {(
                [
                  { id: 'list', label: 'Daftar Ketetanggaan' },
                  { id: 'matrix', label: 'Matriks' },
                  { id: 'degrees', label: 'Derajat' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRepTab(tab.id)}
                  className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                    repTab === tab.id ? 'bg-app-surface text-app-brand shadow-xs' : 'text-app-muted'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {repTab === 'list' && (
              <div className="space-y-2 font-mono text-xs">
                {nodes.map((n) => (
                  <div
                    key={n.id}
                    className="flex items-center gap-2 p-2 rounded-lg bg-app-elevated border border-app-border"
                  >
                    <span className="font-bold text-app-brand min-w-[68px]">{n.id}</span>
                    <span className="text-[#94A3B8]">→</span>
                    <span className="text-app-ink">
                      {adj[n.id]?.length
                        ? adj[n.id]
                            .map((x) => (weighted ? `${x.to}(${x.weight})` : x.to))
                            .join(', ')
                        : 'NULL'}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {repTab === 'matrix' && (
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono tabular-nums border-collapse">
                  <thead>
                    <tr>
                      <th className="p-1.5 border border-app-border bg-app-elevated text-left">V</th>
                      {nodes.map((col) => (
                        <th
                          key={col.id}
                          className="p-1.5 border border-app-border bg-app-elevated text-center"
                        >
                          {col.id.slice(0, 3)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {nodes.map((row) => (
                      <tr key={row.id}>
                        <td className="p-1.5 border border-app-border bg-app-elevated font-bold">
                          {row.id.slice(0, 3)}
                        </td>
                        {nodes.map((col) => {
                          const found = adj[row.id]?.find((x) => x.to === col.id);
                          const cellVal = found ? (weighted ? found.weight : 1) : 0;
                          return (
                            <td
                              key={col.id}
                              className={`p-1.5 border border-app-border text-center ${
                                cellVal > 0 ? 'bg-app-elevated font-bold text-app-brand' : 'text-[#94A3B8]'
                              }`}
                            >
                              {cellVal}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {repTab === 'degrees' && (
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono tabular-nums border-collapse">
                  <thead>
                    <tr className="bg-app-elevated text-app-body">
                      <th className="p-2 border border-app-border text-left">Simpul</th>
                      {directed ? (
                        <>
                          <th className="p-2 border border-app-border text-center">In-Deg</th>
                          <th className="p-2 border border-app-border text-center">Out-Deg</th>
                        </>
                      ) : (
                        <th className="p-2 border border-app-border text-center">Derajat</th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {degreeStats.map((d) => (
                      <tr key={d.id}>
                        <td className="p-2 border border-app-border font-bold text-app-ink">
                          {d.id}
                        </td>
                        {directed ? (
                          <>
                            <td className="p-2 border border-app-border text-center">{d.inDeg}</td>
                            <td className="p-2 border border-app-border text-center">{d.outDeg}</td>
                          </>
                        ) : (
                          <td className="p-2 border border-app-border text-center font-semibold text-app-brand">
                            {d.total}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
