import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  SkipBack,
  SkipForward,
  Trash2,
} from 'lucide-react';

interface SimulatorProps {
  onInteract: () => void;
}

interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

interface PositionedNode {
  val: number;
  x: number;
  y: number;
  parentX: number | null;
  parentY: number | null;
  depth: number;
  height: number;
  balanceFactor: number;
  isLeaf: boolean;
  isRoot: boolean;
  ancestors: number[];
}

type TraversalMode = 'preorder' | 'inorder' | 'postorder';

const DEFAULT_BST_VALUES = [50, 30, 70, 20, 40, 60, 80, 25];
const SKEWED_VALUES = [50, 40, 30, 20, 10];

function insertNode(root: TreeNode | null, val: number): TreeNode {
  if (!root) return { val, left: null, right: null };
  if (val < root.val) return { ...root, left: insertNode(root.left, val) };
  if (val > root.val) return { ...root, right: insertNode(root.right, val) };
  return root;
}

function findMinVal(node: TreeNode): number {
  let curr = node;
  while (curr.left) curr = curr.left;
  return curr.val;
}

function findMaxVal(node: TreeNode): number {
  let curr = node;
  while (curr.right) curr = curr.right;
  return curr.val;
}

function deleteNode(root: TreeNode | null, val: number): TreeNode | null {
  if (!root) return null;
  if (val < root.val) return { ...root, left: deleteNode(root.left, val) };
  if (val > root.val) return { ...root, right: deleteNode(root.right, val) };

  if (!root.left) return root.right;
  if (!root.right) return root.left;

  const successor = findMinVal(root.right);
  return {
    val: successor,
    left: root.left,
    right: deleteNode(root.right, successor),
  };
}

function getHeight(node: TreeNode | null): number {
  if (!node) return -1;
  return 1 + Math.max(getHeight(node.left), getHeight(node.right));
}

function buildTreeFromList(values: number[]): TreeNode | null {
  let root: TreeNode | null = null;
  for (const v of values) {
    root = insertNode(root, v);
  }
  return root;
}

function layoutTree(root: TreeNode | null): PositionedNode[] {
  const result: PositionedNode[] = [];
  if (!root) return result;

  const traverse = (
    node: TreeNode,
    x: number,
    y: number,
    spread: number,
    parentX: number | null,
    parentY: number | null,
    depth: number,
    ancestors: number[]
  ) => {
    const leftH = getHeight(node.left);
    const rightH = getHeight(node.right);
    const height = 1 + Math.max(leftH, rightH);
    const balanceFactor = leftH - rightH;

    result.push({
      val: node.val,
      x,
      y,
      parentX,
      parentY,
      depth,
      height,
      balanceFactor,
      isLeaf: !node.left && !node.right,
      isRoot: parentX === null,
      ancestors,
    });

    const nextSpread = Math.max(42, spread * 0.54);
    if (node.left) {
      traverse(node.left, x - spread, y + 72, nextSpread, x, y, depth + 1, [...ancestors, node.val]);
    }
    if (node.right) {
      traverse(node.right, x + spread, y + 72, nextSpread, x, y, depth + 1, [...ancestors, node.val]);
    }
  };

  traverse(root, 320, 44, 140, null, null, 0, []);
  return result;
}

function computeTraversalOrder(root: TreeNode | null, mode: TraversalMode): number[] {
  const order: number[] = [];
  const visit = (node: TreeNode | null) => {
    if (!node) return;
    if (mode === 'preorder') order.push(node.val);
    visit(node.left);
    if (mode === 'inorder') order.push(node.val);
    visit(node.right);
    if (mode === 'postorder') order.push(node.val);
  };
  visit(root);
  return order;
}

export function TreeSimulator({ onInteract }: SimulatorProps) {
  const [root, setRoot] = useState<TreeNode | null>(() => buildTreeFromList(DEFAULT_BST_VALUES));
  const [inputVal, setInputVal] = useState('35');
  const [selectedVal, setSelectedVal] = useState<number | null>(50);
  const [searchPath, setSearchPath] = useState<number[]>([]);
  const [showBalance, setShowBalance] = useState(true);
  const [traversalMode, setTraversalMode] = useState<TraversalMode>('inorder');
  const [stepIdx, setStepIdx] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [log, setLog] = useState(
    'Klik simpul mana saja untuk melihat terminologi & Balance Factor AVL, atau jalankan Traversal Preorder/Inorder/Postorder.'
  );

  const nodes = useMemo(() => layoutTree(root), [root]);
  const traversalOrder = useMemo(
    () => computeTraversalOrder(root, traversalMode),
    [root, traversalMode]
  );

  const selectedNode = useMemo(
    () => nodes.find((n) => n.val === selectedVal) || null,
    [nodes, selectedVal]
  );

  const hasImbalance = useMemo(
    () => nodes.some((n) => Math.abs(n.balanceFactor) > 1),
    [nodes]
  );

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= traversalOrder.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => prev + 1);
    }, 750);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, traversalOrder.length]);

  const stopPlayback = () => {
    setIsPlaying(false);
    setStepIdx(-1);
  };

  const handleInsert = () => {
    const num = Number.parseInt(inputVal, 10);
    if (Number.isNaN(num)) {
      setLog('Masukkan bilangan bulat yang valid untuk disisipkan ke BST.');
      return;
    }
    onInteract();
    stopPlayback();
    if (nodes.some((n) => n.val === num)) {
      setLog(`Nilai ${num} sudah ada di dalam BST. BST menyimpan nilai unik.`);
      setSelectedVal(num);
      return;
    }
    const next = insertNode(root, num);
    setRoot(next);
    setSelectedVal(num);
    setSearchPath([]);
    setInputVal('');
    setLog(
      `Insert(${num}): Nilai lebih kecil dari parent diarahkan ke subtree kiri, lebih besar ke subtree kanan.`
    );
  };

  const handleSearch = () => {
    const num = Number.parseInt(inputVal, 10);
    if (Number.isNaN(num)) return;
    onInteract();
    stopPlayback();
    const path: number[] = [];
    let curr = root;
    let found = false;
    while (curr) {
      path.push(curr.val);
      if (num === curr.val) {
        found = true;
        break;
      }
      curr = num < curr.val ? curr.left : curr.right;
    }
    setSearchPath(path);
    setSelectedVal(found ? num : null);
    setLog(
      found
        ? `Search(${num}) → DITEMUKAN dalam ${path.length} perbandingan melalui jalur: ${path.join(' → ')}.`
        : `Search(${num}) → TIDAK DITEMUKAN setelah ${path.length} perbandingan (${path.join(' → ')} → null).`
    );
  };

  const handleDelete = (targetNum?: number) => {
    const num = targetNum ?? Number.parseInt(inputVal, 10);
    if (Number.isNaN(num)) return;
    onInteract();
    stopPlayback();
    if (!nodes.some((n) => n.val === num)) {
      setLog(`Delete(${num}): Nilai ${num} tidak ditemukan di BST.`);
      return;
    }
    const next = deleteNode(root, num);
    setRoot(next);
    setSearchPath([]);
    setSelectedVal(next ? next.val : null);
    setLog(
      `Delete(${num}): Node berhasil dihapus. Jika memiliki 2 anak, posisinya otomatis digantikan In-Order Successor.`
    );
  };

  const handleFindMinMax = (kind: 'min' | 'max') => {
    onInteract();
    stopPlayback();
    if (!root) {
      setLog('Tree masih kosong.');
      return;
    }
    const val = kind === 'min' ? findMinVal(root) : findMaxVal(root);
    const path: number[] = [];
    let curr: TreeNode | null = root;
    while (curr) {
      path.push(curr.val);
      curr = kind === 'min' ? curr.left : curr.right;
    }
    setSearchPath(path);
    setSelectedVal(val);
    setLog(
      kind === 'min'
        ? `findMin() → ${val} (node paling kiri / leftmost melalui jalur ${path.join(' → ')}).`
        : `findMax() → ${val} (node paling kanan / rightmost melalui jalur ${path.join(' → ')}).`
    );
  };

  const handlePlayToggle = () => {
    onInteract();
    setSearchPath([]);
    if (traversalOrder.length === 0) return;
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (stepIdx >= traversalOrder.length - 1 || stepIdx < 0) {
        setStepIdx(0);
      }
      setIsPlaying(true);
    }
  };

  const visitedSoFar = stepIdx >= 0 ? traversalOrder.slice(0, stepIdx + 1) : [];
  const activeTraversalVal = stepIdx >= 0 ? traversalOrder[stepIdx] : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Interactive Tree Canvas */}
      <div className="lg:col-span-8 bg-app-surface border border-app-border rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-app-border">
          <div>
            <h3 className="text-lg font-bold text-app-ink">
              Kanvas Binary Search Tree &amp; AVL Balance Factor
            </h3>
            <p className="text-xs text-app-muted tabular-nums">
              Total Node: <strong className="font-mono text-app-ink">{nodes.length}</strong> ·
              Tinggi Tree: <strong className="font-mono text-app-ink">{Math.max(0, getHeight(root))}</strong> ·
              Status AVL:{' '}
              {hasImbalance ? (
                <span className="inline-flex items-center gap-1 text-app-danger font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" /> Tidak Seimbang (|BF| &gt; 1)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-app-success font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Seimbang (BF ∈ &#123;-1, 0, 1&#125;)
                </span>
              )}
            </p>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-app-body cursor-pointer">
            <input
              type="checkbox"
              checked={showBalance}
              onChange={(e) => setShowBalance(e.target.checked)}
              className="rounded border-app-border-strong text-app-brand"
            />
            Tampilkan Balance Factor (BF)
          </label>
        </div>

        {/* SVG Tree Viewport */}
        <div className="bg-app-elevated border border-app-border rounded-lg overflow-x-auto">
          {nodes.length === 0 ? (
            <div className="h-[320px] flex items-center justify-center font-mono text-sm text-app-muted">
              Tree kosong — sisipkan angka untuk membuat Root.
            </div>
          ) : (
            <svg viewBox="0 0 640 340" className="w-full h-[330px] min-w-[540px]">
              {/* Edges */}
              {nodes.map((node) =>
                node.parentX !== null && node.parentY !== null ? (
                  <line
                    key={`edge-${node.val}`}
                    x1={node.parentX}
                    y1={node.parentY}
                    x2={node.x}
                    y2={node.y}
                    stroke={
                      searchPath.includes(node.val) ? '#D97706' : '#CBD5E1'
                    }
                    strokeWidth={searchPath.includes(node.val) ? 3 : 2}
                  />
                ) : null
              )}

              {/* Nodes */}
              {nodes.map((node) => {
                const isSelected = selectedVal === node.val;
                const isSearchHit = searchPath.includes(node.val);
                const isTraversalCurrent = activeTraversalVal === node.val;
                const isTraversalVisited = visitedSoFar.includes(node.val);
                const isUnbalanced = Math.abs(node.balanceFactor) > 1;

                let fill = '#FFFFFF';
                let stroke = '#1E3A5F';
                let textFill = '#0F172A';

                if (isTraversalCurrent) {
                  fill = '#D97706';
                  stroke = '#B45309';
                  textFill = '#FFFFFF';
                } else if (isTraversalVisited) {
                  fill = '#1E3A5F';
                  stroke = '#1E3A5F';
                  textFill = '#FFFFFF';
                } else if (isSearchHit) {
                  fill = '#FEF3C7';
                  stroke = '#D97706';
                } else if (isSelected) {
                  fill = '#EFF6FF';
                  stroke = '#1D4ED8';
                }

                return (
                  <g
                    key={`node-${node.val}`}
                    onClick={() => {
                      setSelectedVal(node.val);
                      onInteract();
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={20}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected || isTraversalCurrent ? 3 : 2}
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                      fill={textFill}
                    >
                      {node.val}
                    </text>

                    {showBalance && (
                      <text
                        x={node.x + 25}
                        y={node.y - 11}
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        fill={isUnbalanced ? '#DC2626' : '#475569'}
                      >
                        BF:{node.balanceFactor > 0 ? `+${node.balanceFactor}` : node.balanceFactor}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        {/* Step-by-Step Traversal Player */}
        <div className="rounded-lg border border-app-border bg-app-elevated p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-app-surface rounded-lg border border-app-border">
              {(
                [
                  { id: 'preorder', label: 'Preorder (Root-L-R)' },
                  { id: 'inorder', label: 'Inorder (L-Root-R)' },
                  { id: 'postorder', label: 'Postorder (L-R-Root)' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setTraversalMode(m.id);
                    stopPlayback();
                    onInteract();
                  }}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                    traversalMode === m.id ? 'bg-app-primary text-white' : 'text-app-muted'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((prev) => Math.max(-1, prev - 1));
                }}
                className="p-2 rounded-lg border border-app-border bg-app-surface hover:bg-app-elevated text-app-ink cursor-pointer"
                title="Langkah Sebelumnya"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handlePlayToggle}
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
                  setStepIdx((prev) => Math.min(traversalOrder.length - 1, prev + 1));
                }}
                className="p-2 rounded-lg border border-app-border bg-app-surface hover:bg-app-elevated text-app-ink cursor-pointer"
                title="Langkah Berikutnya"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-app-brand">Output Urutan:</span>
            {visitedSoFar.length === 0 ? (
              <span className="font-mono text-app-muted">
                (Tekan Putar atau Langkah Berikutnya untuk menelusuri)
              </span>
            ) : (
              <span className="font-mono font-semibold text-app-ink tabular-nums">
                {visitedSoFar.join(' → ')}
              </span>
            )}
          </div>
        </div>

        <div className="text-sm text-app-body">
          <strong className="text-app-brand">Log:</strong> {log}
        </div>
      </div>

      {/* Right Control & Node Inspector Deck */}
      <div className="lg:col-span-4 space-y-5">
        <div className="bg-app-surface border border-app-border rounded-xl p-5 space-y-4">
          <div className="text-sm font-bold text-app-ink">Operasi Binary Search Tree</div>
          <div className="flex gap-2">
            <input
              type="number"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleInsert()}
              className="flex-1 px-3 py-2 rounded-lg border border-app-border font-mono text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
              placeholder="Angka (mis. 35)"
            />
            <button
              type="button"
              onClick={handleInsert}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white text-xs font-medium cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Insert
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleSearch}
              className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-app-border bg-app-elevated hover:bg-app-surface text-app-ink text-xs font-medium cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" /> Search
            </button>
            <button
              type="button"
              onClick={() => handleDelete()}
              className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-app-danger-border bg-app-danger-soft hover:bg-red-100 text-app-danger text-xs font-medium cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
            <button
              type="button"
              onClick={() => handleFindMinMax('min')}
              className="py-2 px-3 rounded-lg border border-app-border text-app-body hover:bg-app-hover text-xs font-medium cursor-pointer"
            >
              findMin()
            </button>
            <button
              type="button"
              onClick={() => handleFindMinMax('max')}
              className="py-2 px-3 rounded-lg border border-app-border text-app-body hover:bg-app-hover text-xs font-medium cursor-pointer"
            >
              findMax()
            </button>
          </div>

          <div className="pt-3 border-t border-app-border space-y-2">
            <div className="text-xs font-semibold text-app-muted">Preset Modul 4</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onInteract();
                  stopPlayback();
                  setRoot(buildTreeFromList(DEFAULT_BST_VALUES));
                  setSelectedVal(50);
                  setSearchPath([]);
                  setLog('Dimuat preset BST Modul 4: {50, 30, 70, 20, 40, 60, 80, 25}.');
                }}
                className="inline-flex items-center justify-center gap-1 py-2 px-2.5 rounded-lg border border-app-border text-xs font-medium text-app-brand hover:bg-app-hover cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Preset Modul
              </button>
              <button
                type="button"
                onClick={() => {
                  onInteract();
                  stopPlayback();
                  setRoot(buildTreeFromList(SKEWED_VALUES));
                  setSelectedVal(50);
                  setSearchPath([]);
                  setLog('Dimuat Left-Skewed Tree: perhatikan Balance Factor melebihi +1 (tidak seimbang).');
                }}
                className="py-2 px-2.5 rounded-lg border border-app-accent/45 bg-app-accent-soft text-xs font-medium text-app-accent hover:bg-amber-100 cursor-pointer"
              >
                Skewed (AVL Alert)
              </button>
            </div>
          </div>
        </div>

        {/* Node Terminology Inspector */}
        <div className="bg-app-surface border border-app-border rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-sm font-bold text-app-ink">Inspektor Terminologi Node</div>
            {selectedNode && (
              <button
                type="button"
                onClick={() => handleDelete(selectedNode.val)}
                className="text-xs text-app-danger hover:underline cursor-pointer"
              >
                Hapus Node {selectedNode.val}
              </button>
            )}
          </div>

          {selectedNode ? (
            <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
              <div>
                <dt className="text-app-muted">Nilai Node</dt>
                <dd className="font-mono font-bold text-sm text-app-brand">{selectedNode.val}</dd>
              </div>
              <div>
                <dt className="text-app-muted">Peran Struktural</dt>
                <dd className="font-semibold text-app-ink">
                  {selectedNode.isRoot
                    ? 'Root'
                    : selectedNode.isLeaf
                      ? 'Leaf (Daun)'
                      : 'Internal Node'}
                </dd>
              </div>
              <div>
                <dt className="text-app-muted">Level / Depth</dt>
                <dd className="font-mono font-semibold text-app-ink tabular-nums">
                  {selectedNode.depth}
                </dd>
              </div>
              <div>
                <dt className="text-app-muted">Height (ke Leaf)</dt>
                <dd className="font-mono font-semibold text-app-ink tabular-nums">
                  {selectedNode.height}
                </dd>
              </div>
              <div>
                <dt className="text-app-muted">Balance Factor</dt>
                <dd
                  className={`font-mono font-bold tabular-nums ${
                    Math.abs(selectedNode.balanceFactor) > 1 ? 'text-app-danger' : 'text-app-success'
                  }`}
                >
                  {selectedNode.balanceFactor > 0
                    ? `+${selectedNode.balanceFactor}`
                    : selectedNode.balanceFactor}{' '}
                  ({Math.abs(selectedNode.balanceFactor) > 1 ? 'Imbalanced' : 'Balanced'})
                </dd>
              </div>
              <div>
                <dt className="text-app-muted">Ancestors</dt>
                <dd className="font-mono text-app-ink">
                  {selectedNode.ancestors.length > 0 ? selectedNode.ancestors.join(', ') : 'Tidak ada (Root)'}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="text-xs text-app-muted">
              Klik salah satu lingkaran node pada kanvas pohon untuk memeriksa atributnya.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
