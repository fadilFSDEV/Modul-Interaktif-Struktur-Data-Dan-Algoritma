import { useMemo, useState } from 'react';
import { Binary, GitFork, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';

interface BstHuffmanSimulatorProps {
  onInteract: () => void;
}

type SimMode = 'array-bst' | 'huffman';

const MAX_INDEX = 15; // 1-indexed depth 0..3 (1..15)
const INITIAL_BST_VALUES = [50, 30, 70, 20, 40, 60, 80, 25];

function insertIntoArrayBst(base: (number | null)[], value: number): {
  next: (number | null)[];
  path: number[];
  status: string;
} {
  const arr = [...base];
  const path: number[] = [];
  let i = 1;
  while (i <= MAX_INDEX) {
    path.push(i);
    if (arr[i] === null) {
      arr[i] = value;
      return {
        next: arr,
        path,
        status: `Nilai ${value} disisipkan pada indeks [${i}] (jalur: ${path.join(' → ')}).`,
      };
    }
    if (value === arr[i]) {
      return {
        next: arr,
        path,
        status: `Nilai ${value} sudah ada pada indeks [${i}]. Duplikat diabaikan.`,
      };
    }
    if (value < (arr[i] as number)) {
      i = 2 * i;
    } else {
      i = 2 * i + 1;
    }
  }
  return {
    next: arr,
    path,
    status: `Kapasitas visualisasi 4 level (indeks 1..15) penuh untuk menyisipkan ${value}.`,
  };
}

function buildInitialBst(): (number | null)[] {
  let arr: (number | null)[] = new Array(MAX_INDEX + 1).fill(null);
  for (const val of INITIAL_BST_VALUES) {
    arr = insertIntoArrayBst(arr, val).next;
  }
  return arr;
}

// Node coordinates for indices 1..15 in a 640x250 SVG
const NODE_POS: Record<number, { x: number; y: number }> = {
  1: { x: 320, y: 32 },
  2: { x: 168, y: 92 },
  3: { x: 472, y: 92 },
  4: { x: 92, y: 156 },
  5: { x: 244, y: 156 },
  6: { x: 396, y: 156 },
  7: { x: 548, y: 156 },
  8: { x: 54, y: 220 },
  9: { x: 130, y: 220 },
  10: { x: 206, y: 220 },
  11: { x: 282, y: 220 },
  12: { x: 358, y: 220 },
  13: { x: 434, y: 220 },
  14: { x: 510, y: 220 },
  15: { x: 586, y: 220 },
};

// Huffman Tree Types & Builder
interface HuffNode {
  id: string;
  char: string | null;
  freq: number;
  left: HuffNode | null;
  right: HuffNode | null;
}

interface PositionedHuffNode {
  node: HuffNode;
  x: number;
  y: number;
  parentX?: number;
  parentY?: number;
  edgeBit?: '0' | '1';
}

function buildHuffman(text: string) {
  const clean = text.trim() || 'AAABCABCBD';
  const freqMap = new Map<string, number>();
  for (const ch of clean) {
    freqMap.set(ch, (freqMap.get(ch) ?? 0) + 1);
  }

  const freqEntries = Array.from(freqMap.entries()).sort((a, b) =>
    b[1] !== a[1] ? b[1] - a[1] : a[0].localeCompare(b[0])
  );

  let nodes: HuffNode[] = Array.from(freqMap.entries()).map(([char, freq], idx) => ({
    id: `leaf-${idx}-${char}`,
    char,
    freq,
    left: null,
    right: null,
  }));

  let internalCounter = 0;
  while (nodes.length > 1) {
    nodes.sort((a, b) => {
      if (a.freq !== b.freq) return a.freq - b.freq;
      return (a.char ?? '~').localeCompare(b.char ?? '~');
    });
    const left = nodes.shift()!;
    const right = nodes.shift()!;
    const parent: HuffNode = {
      id: `int-${internalCounter++}`,
      char: null,
      freq: left.freq + right.freq,
      left,
      right,
    };
    nodes.push(parent);
  }

  const root = nodes[0] ?? null;
  const codeMap = new Map<string, string>();

  function assignCodes(node: HuffNode | null, prefix: string) {
    if (!node) return;
    if (node.char !== null) {
      codeMap.set(node.char, prefix || '0');
      return;
    }
    assignCodes(node.left, prefix + '0');
    assignCodes(node.right, prefix + '1');
  }
  assignCodes(root, '');

  const encoded = Array.from(clean)
    .map((ch) => codeMap.get(ch) ?? '')
    .join('');

  const asciiBits = clean.length * 8;
  const huffmanBits = encoded.length;
  const savingsPct = asciiBits > 0 ? ((asciiBits - huffmanBits) / asciiBits) * 100 : 0;

  // Position nodes for SVG rendering
  const positioned: PositionedHuffNode[] = [];
  function layout(
    node: HuffNode | null,
    depth: number,
    minX: number,
    maxX: number,
    parentX?: number,
    parentY?: number,
    edgeBit?: '0' | '1'
  ) {
    if (!node) return;
    const x = (minX + maxX) / 2;
    const y = 32 + depth * 56;
    positioned.push({ node, x, y, parentX, parentY, edgeBit });
    const mid = (minX + maxX) / 2;
    layout(node.left, depth + 1, minX, mid, x, y, '0');
    layout(node.right, depth + 1, mid, maxX, x, y, '1');
  }
  layout(root, 0, 24, 616);

  const maxDepth = positioned.reduce((acc, p) => Math.max(acc, p.y), 60);

  return {
    clean,
    freqEntries,
    codeMap,
    encoded,
    asciiBits,
    huffmanBits,
    savingsPct,
    positioned,
    svgHeight: Math.max(200, maxDepth + 44),
  };
}

export default function BstHuffmanSimulator({ onInteract }: BstHuffmanSimulatorProps) {
  const [mode, setMode] = useState<SimMode>('array-bst');

  // Array-Based BST State
  const [treeArr, setTreeArr] = useState<(number | null)[]>(() => buildInitialBst());
  const [bstInput, setBstInput] = useState<string>('25');
  const [activePath, setActivePath] = useState<number[]>([1, 2, 4, 9]);
  const [foundIndex, setFoundIndex] = useState<number | null>(9);
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const [bstMessage, setBstMessage] = useState<string>(
    'Preset Modul 6 dimuat ({50, 30, 70, 20, 40, 60, 80, 25}). Jalur pencarian 25: indeks 1 → 2 → 4 → 9.'
  );

  // Huffman State
  const [huffText, setHuffText] = useState<string>('AAABCABCBD');

  const huffman = useMemo(() => buildHuffman(huffText), [huffText]);

  const handleInsert = () => {
    const val = Number(bstInput);
    if (!Number.isFinite(val)) return;
    const res = insertIntoArrayBst(treeArr, val);
    setTreeArr(res.next);
    setActivePath(res.path);
    setFoundIndex(res.path[res.path.length - 1] ?? null);
    setBstMessage(res.status);
    onInteract();
  };

  const handleSearch = (explicitVal?: number) => {
    const val = explicitVal !== undefined ? explicitVal : Number(bstInput);
    if (!Number.isFinite(val)) return;
    if (explicitVal !== undefined) setBstInput(String(explicitVal));

    const path: number[] = [];
    let i = 1;
    while (i <= MAX_INDEX && treeArr[i] !== null) {
      path.push(i);
      if (treeArr[i] === val) {
        setActivePath(path);
        setFoundIndex(i);
        setSelectedIdx(i);
        setBstMessage(
          `Ditemukan! Nilai ${val} berada di indeks [${i}] melalui jalur: ${path
            .map((idx) => `[${idx}]:${treeArr[idx]}`)
            .join(' → ')} (${path.length} perbandingan).`
        );
        onInteract();
        return;
      }
      i = val < (treeArr[i] as number) ? 2 * i : 2 * i + 1;
    }

    setActivePath(path);
    setFoundIndex(null);
    setBstMessage(
      `Nilai ${val} tidak ditemukan setelah memeriksa jalur ${path.join(' → ')} (berhenti di slot kosong [${i}]).`
    );
    onInteract();
  };

  const handleDelete = () => {
    const val = Number(bstInput);
    if (!Number.isFinite(val)) return;
    const existing = treeArr.filter((v): v is number => v !== null);
    if (!existing.includes(val)) {
      setBstMessage(`Nilai ${val} tidak ada di dalam pohon.`);
      onInteract();
      return;
    }
    const remaining = existing.filter((v) => v !== val);
    let rebuilt: (number | null)[] = new Array(MAX_INDEX + 1).fill(null);
    for (const v of remaining) {
      rebuilt = insertIntoArrayBst(rebuilt, v).next;
    }
    setTreeArr(rebuilt);
    setActivePath([]);
    setFoundIndex(null);
    setBstMessage(`Simpul ${val} dihapus dan struktur Array-Based BST diperbarui.`);
    onInteract();
  };

  const handleResetBst = () => {
    setTreeArr(buildInitialBst());
    setBstInput('25');
    setActivePath([1, 2, 4, 9]);
    setFoundIndex(9);
    setSelectedIdx(2);
    setBstMessage('Array-Based BST dikembalikan ke preset Modul 6.');
    onInteract();
  };

  const pathSet = new Set(activePath);

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-app-border bg-app-elevated p-1">
          <button
            type="button"
            onClick={() => {
              setMode('array-bst');
              onInteract();
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              mode === 'array-bst'
                ? 'bg-app-primary text-white shadow-sm'
                : 'text-app-body hover:text-app-ink'
            }`}
          >
            <GitFork className="h-3.5 w-3.5" />
            Array-Based BST (2i / 2i+1)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('huffman');
              onInteract();
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              mode === 'huffman'
                ? 'bg-app-primary text-white shadow-sm'
                : 'text-app-body hover:text-app-ink'
            }`}
          >
            <Binary className="h-3.5 w-3.5" />
            Kompresi Huffman
          </button>
        </div>

        {mode === 'array-bst' && (
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="number"
              value={bstInput}
              onChange={(e) => setBstInput(e.target.value)}
              placeholder="Angka"
              className="w-20 rounded-xl border border-app-border bg-app-surface px-3 py-1.5 font-mono text-xs font-semibold text-app-ink tabular-nums focus:border-app-brand focus:outline-none"
            />
            <button
              type="button"
              onClick={handleInsert}
              className="inline-flex items-center gap-1 rounded-xl bg-[#1D4ED8] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#1E40AF]"
            >
              <Plus className="h-3.5 w-3.5" />
              Insert
            </button>
            <button
              type="button"
              onClick={() => handleSearch()}
              className="inline-flex items-center gap-1 rounded-xl border border-app-brand bg-app-elevated px-3 py-2 text-xs font-semibold text-app-brand whitespace-nowrap hover:bg-blue-100"
            >
              <Search className="h-3.5 w-3.5" />
              Search
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-1 rounded-xl border border-app-border bg-app-surface px-3 py-2 text-xs font-semibold text-app-body whitespace-nowrap hover:bg-app-hover"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
            <button
              type="button"
              onClick={handleResetBst}
              className="inline-flex items-center gap-1 rounded-xl border border-app-border bg-app-surface px-3 py-2 text-xs font-semibold text-app-body whitespace-nowrap hover:bg-app-hover"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        )}
      </div>

      {mode === 'array-bst' ? (
        <div className="space-y-4">
          {/* Quick Demo Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-app-muted">Uji Cepat:</span>
              <button
                type="button"
                onClick={() => handleSearch(25)}
                className="rounded-lg border border-app-border bg-app-surface px-2.5 py-1 font-medium text-app-body hover:bg-app-hover"
              >
                Cari 25 (1 → 2 → 4 → 9)
              </button>
              <button
                type="button"
                onClick={() => handleSearch(60)}
                className="rounded-lg border border-app-border bg-app-surface px-2.5 py-1 font-medium text-app-body hover:bg-app-hover"
              >
                Cari 60 (1 → 3 → 6)
              </button>
            </div>
            <div className="font-mono text-[11px] text-app-body tabular-nums">
              Inspeksi Indeks [{selectedIdx}]: Kiri = [{selectedIdx * 2}], Kanan = [{selectedIdx * 2 + 1}]
            </div>
          </div>

          {/* Synchronized SVG Binary Tree */}
          <div className="overflow-x-auto rounded-2xl border border-app-border bg-app-elevated p-3">
            <svg viewBox="0 0 640 250" className="mx-auto h-auto w-full max-w-[640px]">
              {/* Edges */}
              {Array.from({ length: MAX_INDEX }, (_, k) => k + 1).map((idx) => {
                if (treeArr[idx] === null || idx === 1) return null;
                const parentIdx = Math.floor(idx / 2);
                const from = NODE_POS[parentIdx];
                const to = NODE_POS[idx];
                const onPath = pathSet.has(idx) && pathSet.has(parentIdx);
                const isChildOfSelected = parentIdx === selectedIdx;
                return (
                  <line
                    key={`edge-${idx}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={onPath ? '#1D4ED8' : isChildOfSelected ? '#D97706' : '#CBD5E1'}
                    strokeWidth={onPath || isChildOfSelected ? 2.5 : 1.5}
                  />
                );
              })}

              {/* Nodes */}
              {Array.from({ length: MAX_INDEX }, (_, k) => k + 1).map((idx) => {
                const val = treeArr[idx];
                if (val === null) return null;
                const pos = NODE_POS[idx];
                const isFound = foundIndex === idx;
                const onPath = pathSet.has(idx);
                const isSelected = selectedIdx === idx;
                const isSelectedChild = idx === selectedIdx * 2 || idx === selectedIdx * 2 + 1;

                const fill = isFound
                  ? '#059669'
                  : onPath
                  ? '#1D4ED8'
                  : isSelected
                  ? '#1E3A5F'
                  : isSelectedChild
                  ? '#FEF3C7'
                  : '#FFFFFF';
                const stroke = isFound
                  ? '#047857'
                  : onPath
                  ? '#1E40AF'
                  : isSelectedChild
                  ? '#D97706'
                  : '#94A3B8';
                const textColor =
                  isFound || onPath || isSelected ? '#FFFFFF' : '#0F172A';

                return (
                  <g
                    key={`node-${idx}`}
                    onClick={() => {
                      setSelectedIdx(idx);
                      onInteract();
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={19}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected ? 3 : 2}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      fill={textColor}
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {val}
                    </text>
                    <text
                      x={pos.x}
                      y={pos.y - 23}
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="9"
                      fontWeight="600"
                      fontFamily="monospace"
                    >
                      [{idx}]
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 1-Indexed Array Grid */}
          <div>
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-app-body">
                Representasi Array 1-Indexed (tree[1..15]) — klik sel untuk sorot 2i &amp; 2i+1
              </span>
              <span className="font-mono text-[11px] text-amber-700">
                Induk [{selectedIdx}] → Kiri [{selectedIdx * 2}] · Kanan [{selectedIdx * 2 + 1}]
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-8">
              {Array.from({ length: MAX_INDEX }, (_, k) => k + 1).map((idx) => {
                const val = treeArr[idx];
                const isSelected = selectedIdx === idx;
                const isLeft = idx === selectedIdx * 2;
                const isRight = idx === selectedIdx * 2 + 1;
                const isFound = foundIndex === idx;

                let cls = 'border-app-border bg-app-surface text-app-ink';
                if (isFound) cls = 'border-emerald-600 bg-emerald-600 text-white';
                else if (isSelected) cls = 'border-app-brand bg-app-primary text-white';
                else if (isLeft || isRight) cls = 'border-amber-400 bg-app-accent-soft text-amber-950';
                else if (val === null) cls = 'border-dashed border-app-border bg-app-elevated text-slate-400';

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedIdx(idx);
                      onInteract();
                    }}
                    className={`rounded-lg border px-2 py-2 text-center font-mono transition-colors ${cls}`}
                  >
                    <div className="text-[10px] opacity-75 tabular-nums">
                      [{idx}]{isLeft ? ' 2i' : isRight ? ' 2i+1' : ''}
                    </div>
                    <div className="text-xs font-bold tabular-nums">{val === null ? '—' : val}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-app-border bg-app-surface p-3.5 text-sm font-medium text-app-ink">
            {bstMessage}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Text Input & Presets */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex flex-1 items-center gap-2 rounded-xl border border-app-border bg-app-surface px-3 py-2 text-xs font-medium text-app-body">
              <span className="shrink-0 font-semibold">Teks Input:</span>
              <input
                type="text"
                maxLength={24}
                value={huffText}
                onChange={(e) => {
                  setHuffText(e.target.value.toUpperCase());
                  onInteract();
                }}
                className="w-full bg-transparent font-mono text-sm font-bold tracking-wider text-app-ink focus:outline-none"
                placeholder="AAABCABCBD"
              />
            </label>
            <div className="flex flex-wrap items-center gap-1.5">
              {['AAABCABCBD', 'STRUKTURDATA', 'ALGORITMA'].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setHuffText(sample);
                    onInteract();
                  }}
                  className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    huffText === sample
                      ? 'border-app-brand bg-app-elevated text-app-brand'
                      : 'border-app-border bg-app-surface text-app-body hover:bg-app-hover'
                  }`}
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {/* Bit Savings Summary */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-app-border bg-app-surface p-3.5">
              <div className="text-xs font-medium text-app-muted">ASCII 8-bit Tetap</div>
              <div className="mt-1 font-mono text-xl font-bold text-app-ink tabular-nums">
                {huffman.asciiBits} bit
              </div>
              <div className="text-[11px] text-app-muted tabular-nums">
                {huffman.clean.length} karakter × 8 bit
              </div>
            </div>
            <div className="rounded-xl border border-app-brand/40 bg-app-elevated/70 p-3.5">
              <div className="text-xs font-medium text-app-brand">Hasil Huffman</div>
              <div className="mt-1 font-mono text-xl font-bold text-app-brand tabular-nums">
                {huffman.huffmanBits} bit
              </div>
              <div className="text-[11px] text-app-body">Kode prefix-free optimal</div>
            </div>
            <div className="rounded-xl border border-app-success-border bg-app-success-soft/70 p-3.5">
              <div className="text-xs font-medium text-app-success">Penghematan Memori</div>
              <div className="mt-1 font-mono text-xl font-bold text-app-success tabular-nums">
                {huffman.savingsPct.toFixed(1)}%
              </div>
              <div className="text-[11px] text-app-success tabular-nums">
                Hemat {huffman.asciiBits - huffman.huffmanBits} bit
              </div>
            </div>
          </div>

          {/* SVG Huffman Tree */}
          <div className="overflow-x-auto rounded-2xl border border-app-border bg-app-elevated p-3">
            <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-app-muted">
              <span>Pohon Huffman (Cabang Kiri = 0, Cabang Kanan = 1)</span>
              <span>Simpul daun menampilkan karakter &amp; frekuensi</span>
            </div>
            <svg
              viewBox={`0 0 640 ${huffman.svgHeight}`}
              className="mx-auto h-auto w-full max-w-[640px]"
            >
              {huffman.positioned.map((item) => {
                if (item.parentX === undefined || item.parentY === undefined) return null;
                const midX = (item.parentX + item.x) / 2;
                const midY = (item.parentY + item.y) / 2;
                return (
                  <g key={`edge-${item.node.id}`}>
                    <line
                      x1={item.parentX}
                      y1={item.parentY}
                      x2={item.x}
                      y2={item.y}
                      stroke="#94A3B8"
                      strokeWidth={1.8}
                    />
                    <rect
                      x={midX - 8}
                      y={midY - 9}
                      width={16}
                      height={16}
                      rx={4}
                      fill={item.edgeBit === '0' ? '#EFF6FF' : '#FEF3C7'}
                      stroke={item.edgeBit === '0' ? '#1D4ED8' : '#D97706'}
                      strokeWidth={1}
                    />
                    <text
                      x={midX}
                      y={midY + 3}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill={item.edgeBit === '0' ? '#1D4ED8' : '#B45309'}
                    >
                      {item.edgeBit}
                    </text>
                  </g>
                );
              })}

              {huffman.positioned.map((item) => {
                const isLeaf = item.node.char !== null;
                return (
                  <g key={item.node.id}>
                    <circle
                      cx={item.x}
                      cy={item.y}
                      r={isLeaf ? 20 : 16}
                      fill={isLeaf ? '#1E3A5F' : '#FFFFFF'}
                      stroke={isLeaf ? '#1E3A5F' : '#64748B'}
                      strokeWidth={2}
                    />
                    <text
                      x={item.x}
                      y={item.y + (isLeaf ? -1 : 4)}
                      textAnchor="middle"
                      fontSize={isLeaf ? '11' : '11'}
                      fontWeight="700"
                      fontFamily="monospace"
                      fill={isLeaf ? '#FFFFFF' : '#1E293B'}
                    >
                      {isLeaf ? (item.node.char === ' ' ? '␣' : item.node.char) : item.node.freq}
                    </text>
                    {isLeaf && (
                      <text
                        x={item.x}
                        y={item.y + 11}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="600"
                        fontFamily="monospace"
                        fill="#FDE68A"
                      >
                        f:{item.node.freq}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Code Table & Encoded Bitstream */}
          <div className="grid gap-3 md:grid-cols-2">
            <div className="overflow-x-auto rounded-xl border border-app-border bg-app-surface">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-app-border bg-app-elevated text-app-body">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Karakter</th>
                    <th className="px-3 py-2 font-semibold">Frekuensi</th>
                    <th className="px-3 py-2 font-semibold">Kode Biner</th>
                    <th className="px-3 py-2 font-semibold">Total Bit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                  {huffman.freqEntries.map(([char, freq]) => {
                    const code = huffman.codeMap.get(char) ?? '';
                    return (
                      <tr key={char}>
                        <td className="px-3 py-2 font-bold text-app-ink">
                          {char === ' ' ? '(spasi)' : `'${char}'`}
                        </td>
                        <td className="px-3 py-2 text-app-body">{freq}</td>
                        <td className="px-3 py-2 font-bold text-app-brand">{code}</td>
                        <td className="px-3 py-2 text-app-body">{freq * code.length} bit</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-app-border bg-slate-900 p-4 text-slate-100">
              <div className="text-xs font-semibold text-slate-400">
                Hasil Bitstream Terkompresi ({huffman.huffmanBits} bit)
              </div>
              <div className="mt-2 break-all font-mono text-sm leading-relaxed text-emerald-300">
                {huffman.encoded}
              </div>
              <div className="mt-3 text-[11px] text-slate-400">
                Karakter dengan frekuensi tertinggi otomatis mendapatkan kode terpendek, dan tidak ada kode yang menjadi awalan (prefix) kode lain.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
