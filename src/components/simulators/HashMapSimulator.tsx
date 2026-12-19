import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';

interface SimulatorProps {
  onInteract: () => void;
}

type CollisionStrategy = 'chaining' | 'linear-probing';

interface HashEntry {
  key: string;
  value: string;
}

const TABLE_SIZE = 7;

function computeSimpleHash(key: string): { sum: number; index: number } {
  let sum = 0;
  for (let i = 0; i < key.length; i++) {
    sum += key.charCodeAt(i);
  }
  return { sum, index: sum % TABLE_SIZE };
}

const INITIAL_ENTRIES: HashEntry[] = [
  { key: 'KA001', value: 'Andi' },
  { key: 'KA002', value: 'Budi' },
  { key: 'KA003', value: 'Citra' },
];

export function HashMapSimulator({ onInteract }: SimulatorProps) {
  const [strategy, setStrategy] = useState<CollisionStrategy>('chaining');
  const [entries, setEntries] = useState<HashEntry[]>(INITIAL_ENTRIES);
  const [keyInput, setKeyInput] = useState('KA008');
  const [valInput, setValInput] = useState('Dewi');
  const [activeHashInfo, setActiveHashInfo] = useState<{
    key: string;
    sum: number;
    homeIndex: number;
    finalIndex: number | null;
    collision: boolean;
    message: string;
  } | null>(null);

  const tableView = useMemo(() => {
    if (strategy === 'chaining') {
      const buckets: HashEntry[][] = Array.from({ length: TABLE_SIZE }, () => []);
      let collisionCount = 0;
      for (const entry of entries) {
        const { index } = computeSimpleHash(entry.key);
        if (buckets[index].length > 0) collisionCount += 1;
        buckets[index].push(entry);
      }
      return { buckets, slots: null as (HashEntry | null)[] | null, collisionCount };
    } else {
      const slots: (HashEntry | null)[] = Array.from({ length: TABLE_SIZE }, () => null);
      let collisionCount = 0;
      for (const entry of entries) {
        const { index } = computeSimpleHash(entry.key);
        let probe = index;
        let steps = 0;
        while (slots[probe] !== null && steps < TABLE_SIZE) {
          probe = (probe + 1) % TABLE_SIZE;
          steps += 1;
        }
        if (steps > 0) collisionCount += 1;
        if (steps < TABLE_SIZE) {
          slots[probe] = entry;
        }
      }
      return { buckets: null as HashEntry[][] | null, slots, collisionCount };
    }
  }, [entries, strategy]);

  const handlePut = () => {
    const k = keyInput.trim();
    const v = valInput.trim();
    if (!k || !v) return;
    onInteract();

    const { sum, index } = computeSimpleHash(k);
    const existingIdx = entries.findIndex((e) => e.key === k);

    if (existingIdx !== -1) {
      const oldVal = entries[existingIdx].value;
      const updated = entries.map((e, i) => (i === existingIdx ? { key: k, value: v } : e));
      setEntries(updated);
      setActiveHashInfo({
        key: k,
        sum,
        homeIndex: index,
        finalIndex: index,
        collision: false,
        message: `put("${k}", "${v}"): Key sudah ada — nilai lama "${oldVal}" diperbarui menjadi "${v}" (Key unik).`,
      });
      return;
    }

    if (strategy === 'linear-probing' && entries.length >= TABLE_SIZE) {
      setActiveHashInfo({
        key: k,
        sum,
        homeIndex: index,
        finalIndex: null,
        collision: true,
        message: `Hash Table penuh (${TABLE_SIZE}/${TABLE_SIZE} slot)! Dalam Java nyata, HashMap melakukan rehashing ke kapasitas lebih besar.`,
      });
      return;
    }

    let finalIdx = index;
    let collision = false;

    if (strategy === 'chaining' && tableView.buckets) {
      collision = tableView.buckets[index].length > 0;
    } else if (strategy === 'linear-probing' && tableView.slots) {
      let probe = index;
      while (tableView.slots[probe] !== null) {
        collision = true;
        probe = (probe + 1) % TABLE_SIZE;
      }
      finalIdx = probe;
    }

    setEntries((prev) => [...prev, { key: k, value: v }]);
    setActiveHashInfo({
      key: k,
      sum,
      homeIndex: index,
      finalIndex: finalIdx,
      collision,
      message: collision
        ? strategy === 'chaining'
          ? `COLLISION di Bucket [${index}]! Separate Chaining menautkan ("${k}" → "${v}") ke Linked List pada Bucket [${index}].`
          : `COLLISION di Slot [${index}]! Linear Probing menggeser pencarian hingga menemukan Slot kosong [${finalIdx}].`
        : `put("${k}", "${v}"): Hash(${k}) % ${TABLE_SIZE} = ${index}. Disimpan langsung dalam waktu O(1).`,
    });
  };

  const handleGet = () => {
    const k = keyInput.trim();
    if (!k) return;
    onInteract();
    const { sum, index } = computeSimpleHash(k);
    const found = entries.find((e) => e.key === k);
    let finalIdx: number | null = null;
    if (found) {
      if (strategy === 'chaining') {
        finalIdx = index;
      } else if (tableView.slots) {
        finalIdx = tableView.slots.findIndex((s) => s?.key === k);
      }
    }
    setActiveHashInfo({
      key: k,
      sum,
      homeIndex: index,
      finalIndex: finalIdx,
      collision: false,
      message: found
        ? `get("${k}") → "${found.value}" ditemukan pada indeks [${finalIdx}]!`
        : `get("${k}") → null (Key "${k}" tidak terdaftar di HashMap).`,
    });
  };

  const handleReplace = () => {
    const k = keyInput.trim();
    const v = valInput.trim();
    if (!k || !v) return;
    onInteract();
    const { sum, index } = computeSimpleHash(k);
    const exists = entries.some((e) => e.key === k);
    if (!exists) {
      setActiveHashInfo({
        key: k,
        sum,
        homeIndex: index,
        finalIndex: null,
        collision: false,
        message: `replace("${k}", "${v}"): Key tidak ditemukan — berbeda dengan put(), replace() TIDAK menambahkan entry baru.`,
      });
      return;
    }
    setEntries((prev) => prev.map((e) => (e.key === k ? { key: k, value: v } : e)));
    setActiveHashInfo({
      key: k,
      sum,
      homeIndex: index,
      finalIndex: index,
      collision: false,
      message: `replace("${k}", "${v}"): Value berhasil diperbarui untuk key yang sudah ada.`,
    });
  };

  const handleRemove = (targetKey?: string) => {
    const k = (targetKey ?? keyInput).trim();
    if (!k) return;
    onInteract();
    const { sum, index } = computeSimpleHash(k);
    const found = entries.find((e) => e.key === k);
    if (!found) {
      setActiveHashInfo({
        key: k,
        sum,
        homeIndex: index,
        finalIndex: null,
        collision: false,
        message: `remove("${k}") → null (Key tidak ditemukan).`,
      });
      return;
    }
    setEntries((prev) => prev.filter((e) => e.key !== k));
    setActiveHashInfo({
      key: k,
      sum,
      homeIndex: index,
      finalIndex: null,
      collision: false,
      message: `remove("${k}"): Berhasil menghapus pasangan (${k} = ${found.value}).`,
    });
  };

  const handleTriggerCollisionDemo = () => {
    onInteract();
    // KA001 hash sum: 75+65+48+48+49 = 285 -> 285 % 7 = 5.
    // KA008 hash sum: 75+65+48+48+56 = 292 -> 292 % 7 = 5! Guaranteed collision with KA001!
    setKeyInput('KA008');
    setValInput('Dewi (Tabrakan!)');
    const exists = entries.some((e) => e.key === 'KA008');
    if (!exists) {
      const next = [...entries, { key: 'KA008', value: 'Dewi' }];
      setEntries(next);
    }
    const { sum, index } = computeSimpleHash('KA008');
    setActiveHashInfo({
      key: 'KA008',
      sum,
      homeIndex: index,
      finalIndex: strategy === 'chaining' ? index : (index + 1) % TABLE_SIZE,
      collision: true,
      message:
        strategy === 'chaining'
          ? `Demo Collision: "KA001" dan "KA008" sama-sama menghasilkan indeks [${index}]. Separate Chaining menyambungkan keduanya dalam 1 bucket.`
          : `Demo Collision: "KA001" dan "KA008" sama-sama mengarah ke indeks [${index}]. Linear Probing menempatkan "KA008" ke slot kosong berikutnya.`,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Interactive Hash Table */}
      <div className="lg:col-span-7 bg-app-surface border border-app-border rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-app-border">
          <div>
            <h3 className="text-lg font-bold text-app-ink">
              Hash Table (Ukuran = {TABLE_SIZE} Bucket)
            </h3>
            <p className="text-xs text-app-muted tabular-nums">
              size(): <strong className="font-mono text-app-ink">{entries.length}</strong> ·
              Tabrakan (Collision):{' '}
              <strong
                className={`font-mono ${
                  tableView.collisionCount > 0 ? 'text-app-accent' : 'text-app-success'
                }`}
              >
                {tableView.collisionCount}
              </strong>
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-app-elevated rounded-lg border border-app-border">
            <button
              type="button"
              onClick={() => {
                setStrategy('chaining');
                onInteract();
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                strategy === 'chaining' ? 'bg-app-primary text-white' : 'text-app-muted'
              }`}
            >
              Separate Chaining
            </button>
            <button
              type="button"
              onClick={() => {
                setStrategy('linear-probing');
                onInteract();
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                strategy === 'linear-probing' ? 'bg-app-primary text-white' : 'text-app-muted'
              }`}
            >
              Linear Probing
            </button>
          </div>
        </div>

        {/* Hash calculation trace */}
        {activeHashInfo && (
          <div
            className={`rounded-lg p-3.5 border flex items-start gap-3 text-sm ${
              activeHashInfo.collision
                ? 'bg-app-accent-soft border-app-accent/45 text-amber-950'
                : 'bg-app-elevated/60 border-app-brand/40 text-app-ink'
            }`}
          >
            {activeHashInfo.collision ? (
              <AlertTriangle className="w-4 h-4 text-app-accent shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-app-brand shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <div className="font-mono text-xs text-app-muted">
                hash("{activeHashInfo.key}") = {activeHashInfo.sum} → {activeHashInfo.sum} % {TABLE_SIZE} ={' '}
                <strong className="text-app-brand">Index {activeHashInfo.homeIndex}</strong>
              </div>
              <p className="text-xs font-medium">{activeHashInfo.message}</p>
            </div>
          </div>
        )}

        {/* Buckets Table */}
        <div className="space-y-2">
          {Array.from({ length: TABLE_SIZE }, (_, idx) => {
            const isTarget = activeHashInfo?.finalIndex === idx;
            const isHome = activeHashInfo?.homeIndex === idx;

            return (
              <div
                key={idx}
                className={`flex items-center gap-3 p-2.5 rounded-lg border transition-colors ${
                  isTarget
                    ? 'border-app-brand bg-app-elevated/40'
                    : isHome && activeHashInfo?.collision
                      ? 'border-[#D97706] bg-app-accent-soft/40'
                      : 'border-app-border bg-app-elevated'
                }`}
              >
                <div className="w-16 shrink-0 font-mono text-xs font-bold text-app-brand text-center py-1.5 rounded bg-app-surface border border-app-border tabular-nums">
                  Slot {idx}
                </div>

                <div className="flex-1 overflow-x-auto">
                  {strategy === 'chaining' && tableView.buckets ? (
                    tableView.buckets[idx].length === 0 ? (
                      <span className="font-mono text-xs text-[#94A3B8]">kosong (null)</span>
                    ) : (
                      <div className="flex items-center gap-2 min-w-max">
                        {tableView.buckets[idx].map((entry, nodeIdx, bucketItems) => (
                          <div key={entry.key} className="flex items-center gap-2">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-app-brand bg-app-surface font-mono text-xs">
                              <span className="font-bold text-app-brand">{entry.key}</span>
                              <span className="text-[#94A3B8]">→</span>
                              <span className="text-app-ink">{entry.value}</span>
                              <button
                                type="button"
                                onClick={() => handleRemove(entry.key)}
                                className="text-red-500 hover:text-app-danger ml-1 cursor-pointer"
                                title={`Hapus ${entry.key}`}
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                            {nodeIdx < bucketItems.length - 1 && (
                              <ArrowRight className="w-3.5 h-3.5 text-app-accent" />
                            )}
                          </div>
                        ))}
                      </div>
                    )
                  ) : tableView.slots && tableView.slots[idx] ? (
                    <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-md border border-app-brand bg-app-surface font-mono text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-app-brand">{tableView.slots[idx]!.key}</span>
                        <span className="text-[#94A3B8]">→</span>
                        <span className="text-app-ink">{tableView.slots[idx]!.value}</span>
                        {computeSimpleHash(tableView.slots[idx]!.key).index !== idx && (
                          <span className="text-[10px] font-sans font-semibold text-app-accent">
                            (Probed dari Slot {computeSimpleHash(tableView.slots[idx]!.key).index})
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(tableView.slots![idx]!.key)}
                        className="text-red-500 hover:text-app-danger cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <span className="font-mono text-xs text-[#94A3B8]">kosong</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Control Deck */}
      <div className="lg:col-span-5 bg-app-surface border border-app-border rounded-xl p-6 space-y-5">
        <div className="space-y-3">
          <div className="text-sm font-bold text-app-ink">Operasi HashMap&lt;String, String&gt;</div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-app-muted mb-1">Key (Kode)</label>
              <input
                type="text"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-app-border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                placeholder="KA008"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-app-muted mb-1">Value (Nama)</label>
              <input
                type="text"
                value={valInput}
                onChange={(e) => setValInput(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-app-border font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                placeholder="Dewi"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handlePut}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-app-primary hover:bg-app-primary-hover text-white text-xs font-medium cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> put(key, val)
            </button>
            <button
              type="button"
              onClick={handleGet}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-app-border bg-app-elevated hover:bg-app-surface text-app-ink text-xs font-medium cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" /> get(key)
            </button>
            <button
              type="button"
              onClick={handleReplace}
              className="py-2.5 px-3 rounded-lg border border-app-border text-app-body hover:bg-app-hover text-xs font-medium cursor-pointer"
            >
              replace(key, val)
            </button>
            <button
              type="button"
              onClick={() => handleRemove()}
              className="py-2.5 px-3 rounded-lg border border-app-danger-border bg-app-danger-soft hover:bg-red-100 text-app-danger text-xs font-medium cursor-pointer"
            >
              remove(key)
            </button>
          </div>

          <button
            type="button"
            onClick={handleTriggerCollisionDemo}
            className="w-full py-2.5 px-4 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold cursor-pointer"
          >
            Simulasikan Collision (KA008 vs KA001)
          </button>
        </div>

        {/* Live entrySet() output */}
        <div className="pt-4 border-t border-app-border space-y-2">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-app-ink">Hasil Iterasi entrySet()</div>
            <button
              type="button"
              onClick={() => {
                setEntries(INITIAL_ENTRIES);
                setActiveHashInfo(null);
                setKeyInput('KA008');
                setValInput('Dewi');
              }}
              className="inline-flex items-center gap-1 text-xs text-app-muted hover:text-app-ink cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
          <div className="bg-[#0F172A] text-slate-100 rounded-lg p-3.5 font-mono text-xs space-y-1">
            {entries.length === 0 ? (
              <div className="text-slate-400">HashMap kosong — isEmpty() == true</div>
            ) : (
              entries.map((e) => (
                <div key={e.key}>
                  Key: <span className="text-amber-300">{e.key}</span> | Value:{' '}
                  <span className="text-emerald-300">{e.value}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
