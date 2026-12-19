import { useState } from 'react';
import { ArrowLeftRight, ArrowRight, CornerDownLeft, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';

interface SimulatorProps {
  onInteract: () => void;
}

type ListTab = 'arraylist' | 'linkedlist';
type LinkedVariant = 'singly' | 'doubly' | 'circular';

const INITIAL_ARRAY = ['DIGGIE', 'IXIA', 'LING'];
const INITIAL_LINKED = ['GRANGER', 'OBSIDIA', 'BRUNO'];

export function ListSimulator({ onInteract }: SimulatorProps) {
  const [activeTab, setActiveTab] = useState<ListTab>('arraylist');

  // ArrayList state
  const [arr, setArr] = useState<string[]>(INITIAL_ARRAY);
  const [capacity, setCapacity] = useState<number>(4);
  const [arrInput, setArrInput] = useState('XAVIER');
  const [arrIndex, setArrIndex] = useState('0');
  const [shiftedIndices, setShiftedIndices] = useState<number[]>([]);
  const [activeArrIndex, setActiveArrIndex] = useState<number | null>(null);
  const [arrLog, setArrLog] = useState(
    'ArrayList menyimpan elemen di blok memori berurutan. Coba tambah di indeks 0 untuk melihat pergeseran (shifting).'
  );

  // LinkedList state
  const [variant, setVariant] = useState<LinkedVariant>('singly');
  const [nodes, setNodes] = useState<string[]>(INITIAL_LINKED);
  const [llInput, setLlInput] = useState('MIYA');
  const [llAfterKey, setLlAfterKey] = useState('GRANGER');
  const [llHighlightIdx, setLlHighlightIdx] = useState<number | null>(null);
  const [llLog, setLlLog] = useState(
    'LinkedList menghubungkan setiap Node (gerbong) lewat pointer next. Penambahan di HEAD cukup O(1) tanpa menggeser node lain.'
  );

  // ArrayList handlers
  const ensureCapacity = (nextLen: number): { newCap: number; resized: boolean } => {
    if (nextLen > capacity) {
      const doubled = capacity * 2;
      setCapacity(doubled);
      return { newCap: doubled, resized: true };
    }
    return { newCap: capacity, resized: false };
  };

  const handleArrAddEnd = () => {
    const val = arrInput.trim();
    if (!val) return;
    onInteract();
    const { newCap, resized } = ensureCapacity(arr.length + 1);
    const next = [...arr, val];
    setArr(next);
    setActiveArrIndex(next.length - 1);
    setShiftedIndices([]);
    setArrInput('');
    setArrLog(
      resized
        ? `add("${val}"): Kapasitas lama penuh! ArrayList otomatis membuat array baru berkapasitas ${newCap}, menyalin data lama, lalu menambah di indeks ${next.length - 1}.`
        : `add("${val}"): Ditambahkan langsung ke akhir indeks ${next.length - 1} dalam waktu O(1).`
    );
  };

  const handleArrInsertAt = () => {
    const val = arrInput.trim();
    const idx = Number.parseInt(arrIndex, 10);
    if (!val || Number.isNaN(idx) || idx < 0 || idx > arr.length) {
      setArrLog(`Indeks tidak valid. Masukkan nilai teks dan indeks antara 0 hingga ${arr.length}.`);
      return;
    }
    onInteract();
    const { newCap, resized } = ensureCapacity(arr.length + 1);
    const next = [...arr.slice(0, idx), val, ...arr.slice(idx)];
    const shifted = Array.from({ length: next.length - 1 - idx }, (_, k) => idx + 1 + k);
    setArr(next);
    setActiveArrIndex(idx);
    setShiftedIndices(shifted);
    setArrInput('');
    setArrLog(
      `add(${idx}, "${val}"): ${shifted.length} elemen di kanan digeser maju (O(n))${
        resized ? ` setelah auto-resizing ke kapasitas ${newCap}` : ''
      }.`
    );
  };

  const handleArrGet = () => {
    const idx = Number.parseInt(arrIndex, 10);
    if (Number.isNaN(idx) || idx < 0 || idx >= arr.length) {
      setArrLog(`Indeks ${arrIndex} di luar rentang (0..${Math.max(0, arr.length - 1)}).`);
      return;
    }
    onInteract();
    setActiveArrIndex(idx);
    setShiftedIndices([]);
    setArrLog(`get(${idx}) → "${arr[idx]}": Akses langsung ke indeks dalam waktu konstan O(1).`);
  };

  const handleArrSet = () => {
    const val = arrInput.trim();
    const idx = Number.parseInt(arrIndex, 10);
    if (!val || Number.isNaN(idx) || idx < 0 || idx >= arr.length) {
      setArrLog(`Masukkan teks baru dan indeks valid antara 0..${Math.max(0, arr.length - 1)}.`);
      return;
    }
    onInteract();
    const oldVal = arr[idx];
    const next = arr.map((item, i) => (i === idx ? val : item));
    setArr(next);
    setActiveArrIndex(idx);
    setShiftedIndices([]);
    setArrLog(`set(${idx}, "${val}"): Mengganti "${oldVal}" di tempat (O(1)) tanpa menggeser elemen lain.`);
  };

  const handleArrRemove = (idx: number) => {
    onInteract();
    const removed = arr[idx];
    const next = arr.filter((_, i) => i !== idx);
    const shifted = Array.from({ length: next.length - idx }, (_, k) => idx + k);
    setArr(next);
    setActiveArrIndex(null);
    setShiftedIndices(shifted);
    setArrLog(
      `remove(${idx}) → menghapus "${removed}". ${shifted.length} elemen di belakangnya bergeser ke kiri (O(n)).`
    );
  };

  const handleArrReset = () => {
    setArr(INITIAL_ARRAY);
    setCapacity(4);
    setActiveArrIndex(null);
    setShiftedIndices([]);
    setArrInput('XAVIER');
    setArrLog('ArrayList dikembalikan ke data awal modul.');
  };

  // LinkedList handlers
  const handleAddFirst = () => {
    const val = llInput.trim();
    if (!val) return;
    onInteract();
    setNodes([val, ...nodes]);
    setLlHighlightIdx(0);
    setLlInput('');
    setLlLog(
      `addPriorityPassenger("${val}"): Node baru menunjuk ke HEAD lama lalu menjadi HEAD baru — selesai dalam O(1).`
    );
  };

  const handleAddLast = () => {
    const val = llInput.trim();
    if (!val) return;
    onInteract();
    const next = [...nodes, val];
    setNodes(next);
    setLlHighlightIdx(next.length - 1);
    setLlInput('');
    setLlLog(`addNormalPassenger("${val}"): tail.next diarahkan ke node baru lalu TAIL diperbarui — O(1).`);
  };

  const handleAddAfter = () => {
    const val = llInput.trim();
    const key = llAfterKey.trim();
    if (!val || !key) return;
    onInteract();
    const targetIdx = nodes.findIndex((n) => n.toLowerCase() === key.toLowerCase());
    if (targetIdx === -1) {
      setLlHighlightIdx(null);
      setLlLog(`addAfter("${key}", "${val}"): Node "${key}" tidak ditemukan saat traversal dari HEAD.`);
      return;
    }
    const next = [...nodes.slice(0, targetIdx + 1), val, ...nodes.slice(targetIdx + 1)];
    setNodes(next);
    setLlHighlightIdx(targetIdx + 1);
    setLlInput('');
    setLlLog(
      `addAfter("${nodes[targetIdx]}", "${val}"): Disisipkan setelah "${nodes[targetIdx]}" hanya dengan mengubah 2 pointer.`
    );
  };

  const handleSearchNode = () => {
    const key = llInput.trim() || llAfterKey.trim();
    if (!key) return;
    onInteract();
    const idx = nodes.findIndex((n) => n.toLowerCase() === key.toLowerCase());
    if (idx === -1) {
      setLlHighlightIdx(null);
      setLlLog(`searchPassenger("${key}") → false. Traversal linear memeriksa seluruh ${nodes.length} node dari HEAD hingga TAIL.`);
    } else {
      setLlHighlightIdx(idx);
      setLlLog(`searchPassenger("${nodes[idx]}") → true. Ditemukan pada langkah traversal ke-${idx + 1} (O(n)).`);
    }
  };

  const handleRemoveNode = (idx: number) => {
    onInteract();
    const removed = nodes[idx];
    const next = nodes.filter((_, i) => i !== idx);
    setNodes(next);
    setLlHighlightIdx(null);
    setLlLog(
      idx === 0
        ? `remove("${removed}"): HEAD langsung dipindahkan ke node berikutnya.`
        : `remove("${removed}"): Pointer previous.next langsung melewati "${removed}" menuju node setelahnya.`
    );
  };

  const handleLlReset = () => {
    setNodes(INITIAL_LINKED);
    setLlHighlightIdx(null);
    setLlInput('MIYA');
    setLlLog('LinkedList dikembalikan ke antrean awal modul (GRANGER → OBSIDIA → BRUNO).');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 p-1 bg-app-elevated rounded-lg border border-app-border">
          <button
            type="button"
            onClick={() => {
              setActiveTab('arraylist');
              onInteract();
            }}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === 'arraylist'
                ? 'bg-app-surface text-app-brand shadow-xs'
                : 'text-app-muted hover:text-app-ink'
            }`}
          >
            ArrayList (Memori Kontigu)
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('linkedlist');
              onInteract();
            }}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === 'linkedlist'
                ? 'bg-app-surface text-app-brand shadow-xs'
                : 'text-app-muted hover:text-app-ink'
            }`}
          >
            LinkedList (Rantai Pointer)
          </button>
        </div>

        <div className="text-xs text-app-muted tabular-nums">
          {activeTab === 'arraylist' ? (
            <>
              size(): <strong className="font-mono text-app-ink">{arr.length}</strong> · Kapasitas Internal:{' '}
              <strong className="font-mono text-app-brand">{capacity}</strong>
            </>
          ) : (
            <>
              Jumlah Node: <strong className="font-mono text-app-ink">{nodes.length}</strong> · Mode:{' '}
              <strong className="text-app-brand capitalize">{variant}</strong>
            </>
          )}
        </div>
      </div>

      {activeTab === 'arraylist' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive ArrayList Stage */}
          <div className="lg:col-span-7 bg-app-surface border border-app-border rounded-xl p-6 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-app-ink">
                Blok Memori Kontigu ArrayList&lt;String&gt;
              </h3>
              <p className="text-sm text-app-muted">
                Slot kosong menunjukkan sisa kapasitas array internal sebelum <em>auto-resizing</em> terjadi.
              </p>
            </div>

            <div className="bg-app-elevated border border-app-border rounded-lg p-5 overflow-x-auto">
              <div className="flex items-stretch gap-2.5 min-w-max">
                {Array.from({ length: capacity }, (_, idx) => {
                  const val = arr[idx];
                  const isActive = activeArrIndex === idx;
                  const isShifted = shiftedIndices.includes(idx);
                  return (
                    <div key={idx} className="w-28 flex flex-col items-center gap-2">
                      <div
                        className={`w-full rounded-lg border-2 p-3 text-center transition-all duration-200 ${
                          val === undefined
                            ? 'border-dashed border-app-border-strong bg-app-surface/50 text-[#94A3B8]'
                            : isActive
                              ? 'border-app-brand bg-app-elevated text-app-ink -translate-y-0.5'
                              : isShifted
                                ? 'border-[#D97706] bg-app-accent-soft text-app-ink'
                                : 'border-app-brand bg-app-surface text-app-ink'
                        }`}
                      >
                        <div className="font-mono text-xs text-app-muted mb-1">idx [{idx}]</div>
                        <div className="font-mono text-sm font-semibold truncate">
                          {val ?? 'kosong'}
                        </div>
                        {val !== undefined && (
                          <button
                            type="button"
                            onClick={() => handleArrRemove(idx)}
                            className="mt-2 inline-flex items-center gap-1 text-[11px] text-app-danger hover:text-app-danger cursor-pointer"
                            title={`Hapus indeks ${idx}`}
                          >
                            <Trash2 className="w-3 h-3" /> Hapus
                          </button>
                        )}
                      </div>
                      <div className="text-[11px] font-medium h-4">
                        {isActive && <span className="text-app-brand">Aktif</span>}
                        {!isActive && isShifted && <span className="text-app-accent">Bergeser</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-lg bg-app-elevated border border-app-border p-4 text-sm text-app-ink">
              <div className="text-xs font-semibold text-app-brand mb-1">Log Operasi ArrayList</div>
              <p className="text-app-body">{arrLog}</p>
            </div>
          </div>

          {/* Right Control Deck */}
          <div className="lg:col-span-5 bg-app-surface border border-app-border rounded-xl p-6 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-app-muted mb-1">
                  Nilai Penumpang / Tiket
                </label>
                <input
                  type="text"
                  value={arrInput}
                  onChange={(e) => setArrInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-app-border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  placeholder="Contoh: VIP-01"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-app-muted mb-1">Indeks</label>
                <input
                  type="number"
                  min={0}
                  max={arr.length}
                  value={arrIndex}
                  onChange={(e) => setArrIndex(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-app-border font-mono text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleArrAddEnd}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white text-xs font-medium cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> add(element)
              </button>
              <button
                type="button"
                onClick={handleArrInsertAt}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-medium cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> add(idx, el)
              </button>
              <button
                type="button"
                onClick={handleArrGet}
                className="py-2.5 px-3 rounded-lg border border-app-border bg-app-elevated hover:bg-app-surface text-app-ink text-xs font-medium cursor-pointer"
              >
                get(idx) — O(1)
              </button>
              <button
                type="button"
                onClick={handleArrSet}
                className="py-2.5 px-3 rounded-lg border border-app-border bg-app-elevated hover:bg-app-surface text-app-ink text-xs font-medium cursor-pointer"
              >
                set(idx, el)
              </button>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-app-border">
              <button
                type="button"
                onClick={() => {
                  onInteract();
                  setArr([]);
                  setActiveArrIndex(null);
                  setShiftedIndices([]);
                  setArrLog('clear(): Seluruh elemen ArrayList telah dikosongkan. isEmpty() → true.');
                }}
                className="flex-1 py-2 px-3 rounded-lg border border-app-danger-border text-app-danger hover:bg-app-danger-soft text-xs font-medium cursor-pointer"
              >
                clear()
              </button>
              <button
                type="button"
                onClick={handleArrReset}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-app-border text-app-muted hover:text-app-ink text-xs font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Data
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive LinkedList Stage */}
          <div className="lg:col-span-7 bg-app-surface border border-app-border rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-app-ink">
                  Visualisasi Rantai Node LinkedList
                </h3>
                <p className="text-sm text-app-muted">
                  Setiap node terhubung melalui referensi pointer, bukan blok indeks yang rapat.
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-app-elevated rounded-lg border border-app-border">
                {(
                  [
                    { id: 'singly', label: 'Singly' },
                    { id: 'doubly', label: 'Doubly' },
                    { id: 'circular', label: 'Circular' },
                  ] as const
                ).map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setVariant(v.id);
                      onInteract();
                    }}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                      variant === v.id ? 'bg-app-primary text-white' : 'text-app-muted'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-app-elevated border border-app-border rounded-lg p-6 overflow-x-auto">
              {nodes.length === 0 ? (
                <div className="text-center py-8 font-mono text-sm text-app-muted">
                  HEAD → null (LinkedList kosong)
                </div>
              ) : (
                <div className="space-y-4 min-w-max">
                  <div className="flex items-center gap-2">
                    {nodes.map((node, idx) => {
                      const isHead = idx === 0;
                      const isTail = idx === nodes.length - 1;
                      const isHi = llHighlightIdx === idx;
                      return (
                        <div key={`${node}-${idx}`} className="flex items-center gap-2">
                          <div className="flex flex-col items-center">
                            <div className="h-5 text-[11px] font-mono font-bold flex items-center gap-2">
                              {isHead && <span className="text-app-accent">HEAD</span>}
                              {isTail && <span className="text-app-brand">TAIL</span>}
                            </div>
                            <div
                              className={`flex items-stretch rounded-lg border-2 overflow-hidden transition-all duration-200 ${
                                isHi
                                  ? 'border-[#D97706] ring-2 ring-amber-200 -translate-y-0.5'
                                  : 'border-app-brand'
                              }`}
                            >
                              {variant === 'doubly' && (
                                <div className="bg-app-elevated px-2 py-2.5 text-[10px] font-mono text-app-muted border-r border-app-border-strong flex items-center">
                                  PREV
                                </div>
                              )}
                              <div className="bg-app-surface px-3.5 py-2.5 text-center min-w-[84px]">
                                <div className="font-mono text-xs font-bold text-app-ink">
                                  {node}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveNode(idx)}
                                  className="mt-1 text-[10px] text-app-danger hover:underline cursor-pointer"
                                >
                                  hapus
                                </button>
                              </div>
                              <div className="bg-app-primary text-white px-2 py-2.5 text-[10px] font-mono flex items-center">
                                NEXT
                              </div>
                            </div>
                          </div>

                          {!isTail ? (
                            variant === 'doubly' ? (
                              <ArrowLeftRight className="w-5 h-5 text-app-brand mt-5 shrink-0" />
                            ) : (
                              <ArrowRight className="w-5 h-5 text-app-brand mt-5 shrink-0" />
                            )
                          ) : variant === 'circular' ? (
                            <div className="flex items-center gap-1 mt-5 text-xs font-mono font-semibold text-app-accent">
                              <CornerDownLeft className="w-4 h-4" /> kembali ke HEAD
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 mt-5">
                              <ArrowRight className="w-4 h-4 text-[#94A3B8]" />
                              <span className="font-mono text-xs font-semibold text-app-muted">
                                NULL
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-lg bg-app-elevated border border-app-border p-4 text-sm text-app-ink">
              <div className="text-xs font-semibold text-app-brand mb-1">Log Operasi LinkedList</div>
              <p className="text-app-body">{llLog}</p>
            </div>
          </div>

          {/* Right LinkedList Controls */}
          <div className="lg:col-span-5 bg-app-surface border border-app-border rounded-xl p-6 space-y-4">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-app-muted mb-1">
                  Nama Penumpang Baru / Target Cari
                </label>
                <input
                  type="text"
                  value={llInput}
                  onChange={(e) => setLlInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-app-border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  placeholder="Contoh: MIYA"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-app-muted mb-1">
                  Sisipkan Setelah Node (untuk addAfter)
                </label>
                <input
                  type="text"
                  value={llAfterKey}
                  onChange={(e) => setLlAfterKey(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-app-border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  placeholder="Contoh: GRANGER"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleAddFirst}
                className="py-2.5 px-3 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-medium cursor-pointer"
              >
                Insert HEAD (Prioritas)
              </button>
              <button
                type="button"
                onClick={handleAddLast}
                className="py-2.5 px-3 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white text-xs font-medium cursor-pointer"
              >
                Insert TAIL (Normal)
              </button>
              <button
                type="button"
                onClick={handleAddAfter}
                className="py-2.5 px-3 rounded-lg border border-app-border bg-app-elevated hover:bg-app-surface text-app-ink text-xs font-medium cursor-pointer"
              >
                addAfter(key, baru)
              </button>
              <button
                type="button"
                onClick={handleSearchNode}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-app-border bg-app-elevated hover:bg-app-surface text-app-ink text-xs font-medium cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" /> Search Linear
              </button>
            </div>

            <div className="pt-2 border-t border-app-border">
              <button
                type="button"
                onClick={handleLlReset}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-app-border text-app-muted hover:text-app-ink text-xs font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Antrean LinkedList
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
