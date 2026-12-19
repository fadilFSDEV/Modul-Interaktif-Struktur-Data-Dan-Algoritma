import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Coins, Pause, Play, RotateCcw, Search, SkipForward } from 'lucide-react';

interface FibonacciGreedySimulatorProps {
  onInteract: () => void;
}

type SimMode = 'fibonacci' | 'greedy';

interface FibStep {
  fibM: number;
  fibMMm1: number;
  fibMMm2: number;
  offset: number;
  probe: number;
  eliminatedLeftMax: number;
  eliminatedRightMin: number;
  foundIndex: number | null;
  done: boolean;
  comparisons: number;
  message: string;
}

interface CoinPreset {
  id: string;
  label: string;
  coins: number[];
  defaultTarget: number;
  isTrap?: boolean;
  dpNote?: string;
}

const FIB_ARRAY = [10, 22, 35, 40, 45, 50, 80, 100];

const COIN_PRESETS: CoinPreset[] = [
  {
    id: 'modul5',
    label: 'Modul 5 Koin (286)',
    coins: [100, 50, 25, 10, 5, 1],
    defaultTarget: 286,
  },
  {
    id: 'rupiah',
    label: 'Rupiah Z-App (Rp 78.000)',
    coins: [100000, 50000, 20000, 10000, 5000, 2000, 1000],
    defaultTarget: 78000,
  },
  {
    id: 'trap',
    label: 'Jebakan Greedy {4, 3, 1} -> 6',
    coins: [4, 3, 1],
    defaultTarget: 6,
    isTrap: true,
    dpNote:
      'Greedy memilih 4 + 1 + 1 (3 koin) karena terpaku pada koin terbesar di langkah pertama. Padahal solusi optimal Dynamic Programming adalah 3 + 3 (2 koin)!',
  },
];

function buildFibonacciSteps(arr: number[], target: number): FibStep[] {
  const n = arr.length;
  const steps: FibStep[] = [];

  let fibMMm2 = 0;
  let fibMMm1 = 1;
  let fibM = fibMMm1 + fibMMm2;
  while (fibM < n) {
    fibMMm2 = fibMMm1;
    fibMMm1 = fibM;
    fibM = fibMMm1 + fibMMm2;
  }

  let offset = -1;
  let comp = 0;
  let rightBound = n;

  steps.push({
    fibM,
    fibMMm1,
    fibMMm2,
    offset,
    probe: -1,
    eliminatedLeftMax: -1,
    eliminatedRightMin: n,
    foundIndex: null,
    done: false,
    comparisons: 0,
    message: `Inisialisasi deret Fibonacci terkecil >= ${n}: fibM = ${fibM}, fibMMm1 = ${fibMMm1}, fibMMm2 = ${fibMMm2}, offset = -1.`,
  });

  while (fibM > 1) {
    const i = Math.min(offset + fibMMm2, n - 1);
    comp++;
    if (arr[i] < target) {
      const nextFibM = fibMMm1;
      const nextFibMMm1 = fibMMm2;
      const nextFibMMm2 = nextFibM - nextFibMMm1;
      steps.push({
        fibM,
        fibMMm1,
        fibMMm2,
        offset,
        probe: i,
        eliminatedLeftMax: offset,
        eliminatedRightMin: rightBound,
        foundIndex: null,
        done: false,
        comparisons: comp,
        message: `i = min(${offset} + ${fibMMm2}, ${n - 1}) = ${i}. arr[${i}] = ${arr[i]} < ${target} -> buang kiri, geser offset = ${i} & turunkan Fibonacci 1 tingkat.`,
      });
      fibM = nextFibM;
      fibMMm1 = nextFibMMm1;
      fibMMm2 = nextFibMMm2;
      offset = i;
    } else if (arr[i] > target) {
      const nextFibM = fibMMm2;
      const nextFibMMm1 = fibMMm1 - fibMMm2;
      const nextFibMMm2 = nextFibM - nextFibMMm1;
      steps.push({
        fibM,
        fibMMm1,
        fibMMm2,
        offset,
        probe: i,
        eliminatedLeftMax: offset,
        eliminatedRightMin: rightBound,
        foundIndex: null,
        done: false,
        comparisons: comp,
        message: `i = min(${offset} + ${fibMMm2}, ${n - 1}) = ${i}. arr[${i}] = ${arr[i]} > ${target} -> buang kanan dari indeks ${i} & turunkan Fibonacci 2 tingkat.`,
      });
      rightBound = Math.min(rightBound, i);
      fibM = nextFibM;
      fibMMm1 = nextFibMMm1;
      fibMMm2 = nextFibMMm2;
    } else {
      steps.push({
        fibM,
        fibMMm1,
        fibMMm2,
        offset,
        probe: i,
        eliminatedLeftMax: offset,
        eliminatedRightMin: rightBound,
        foundIndex: i,
        done: true,
        comparisons: comp,
        message: `i = min(${offset} + ${fibMMm2}, ${n - 1}) = ${i}. arr[${i}] == ${target}. Elemen ditemukan pada indeks ${i}!`,
      });
      return steps;
    }
  }

  if (fibMMm1 === 1 && offset + 1 < n) {
    comp++;
    const idx = offset + 1;
    if (arr[idx] === target) {
      steps.push({
        fibM,
        fibMMm1,
        fibMMm2,
        offset,
        probe: idx,
        eliminatedLeftMax: offset,
        eliminatedRightMin: rightBound,
        foundIndex: idx,
        done: true,
        comparisons: comp,
        message: `Pemeriksaan elemen terakhir di indeks offset+1 = ${idx}: arr[${idx}] == ${target}. Ditemukan!`,
      });
      return steps;
    }
  }

  steps.push({
    fibM,
    fibMMm1,
    fibMMm2,
    offset,
    probe: -1,
    eliminatedLeftMax: n - 1,
    eliminatedRightMin: 0,
    foundIndex: null,
    done: true,
    comparisons: comp,
    message: `Ruang pencarian habis. Target ${target} tidak ditemukan dalam array (return -1).`,
  });
  return steps;
}

interface GreedyStep {
  stepNo: number;
  beforeRemaining: number;
  coin: number;
  afterRemaining: number;
}

function solveGreedy(coins: number[], target: number) {
  const sorted = [...coins].sort((a, b) => b - a);
  let remaining = Math.max(0, Math.floor(target));
  const trace: GreedyStep[] = [];
  const chosen: number[] = [];
  let safety = 0;

  for (const coin of sorted) {
    while (remaining >= coin && safety < 80) {
      const before = remaining;
      remaining -= coin;
      chosen.push(coin);
      trace.push({
        stepNo: trace.length + 1,
        beforeRemaining: before,
        coin,
        afterRemaining: remaining,
      });
      safety++;
    }
  }
  return { chosen, trace, remaining };
}

function solveOptimalDP(coins: number[], target: number): number[] | null {
  if (target < 0 || target > 2000) return null;
  const dp = new Array<number>(target + 1).fill(Infinity);
  const parent = new Array<number>(target + 1).fill(-1);
  dp[0] = 0;

  for (let amt = 1; amt <= target; amt++) {
    for (const c of coins) {
      if (amt >= c && dp[amt - c] + 1 < dp[amt]) {
        dp[amt] = dp[amt - c] + 1;
        parent[amt] = c;
      }
    }
  }
  if (!Number.isFinite(dp[target])) return null;
  const result: number[] = [];
  let cur = target;
  while (cur > 0 && parent[cur] !== -1) {
    result.push(parent[cur]);
    cur -= parent[cur];
  }
  return result.sort((a, b) => b - a);
}

export default function FibonacciGreedySimulator({ onInteract }: FibonacciGreedySimulatorProps) {
  const [mode, setMode] = useState<SimMode>('fibonacci');

  // Fibonacci Search state
  const [fibTargetInput, setFibTargetInput] = useState<string>('80');
  const [fibStepIdx, setFibStepIdx] = useState<number>(0);
  const [fibPlaying, setFibPlaying] = useState<boolean>(false);

  // Greedy Coin Change state
  const [coinPresetId, setCoinPresetId] = useState<string>('modul5');
  const [coinTargetInput, setCoinTargetInput] = useState<string>('286');

  const fibTarget = useMemo(() => {
    const parsed = Number(fibTargetInput);
    return Number.isFinite(parsed) ? parsed : 80;
  }, [fibTargetInput]);

  const fibSteps = useMemo(() => buildFibonacciSteps(FIB_ARRAY, fibTarget), [fibTarget]);
  const currentFib = fibSteps[Math.min(fibStepIdx, fibSteps.length - 1)];

  useEffect(() => {
    if (!fibPlaying || mode !== 'fibonacci') return;
    if (fibStepIdx >= fibSteps.length - 1) {
      setFibPlaying(false);
      return;
    }
    const t = window.setTimeout(() => {
      setFibStepIdx((prev) => Math.min(prev + 1, fibSteps.length - 1));
    }, 900);
    return () => window.clearTimeout(t);
  }, [fibPlaying, fibStepIdx, fibSteps.length, mode]);

  const coinPreset = useMemo(
    () => COIN_PRESETS.find((c) => c.id === coinPresetId) ?? COIN_PRESETS[0],
    [coinPresetId]
  );

  const coinTarget = useMemo(() => {
    const parsed = Number(coinTargetInput);
    return Number.isFinite(parsed) && parsed >= 0 ? Math.min(parsed, 500000) : coinPreset.defaultTarget;
  }, [coinTargetInput, coinPreset.defaultTarget]);

  const greedyResult = useMemo(
    () => solveGreedy(coinPreset.coins, coinTarget),
    [coinPreset.coins, coinTarget]
  );

  const optimalResult = useMemo(
    () => (coinTarget <= 2000 ? solveOptimalDP(coinPreset.coins, coinTarget) : null),
    [coinPreset.coins, coinTarget]
  );

  const isGreedySuboptimal =
    optimalResult !== null &&
    greedyResult.remaining === 0 &&
    optimalResult.length < greedyResult.chosen.length;

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-app-border bg-app-elevated p-1">
          <button
            type="button"
            onClick={() => {
              setMode('fibonacci');
              onInteract();
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              mode === 'fibonacci'
                ? 'bg-app-primary text-white shadow-sm'
                : 'text-app-body hover:text-app-ink'
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            Fibonacci Search
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('greedy');
              onInteract();
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              mode === 'greedy'
                ? 'bg-app-primary text-white shadow-sm'
                : 'text-app-body hover:text-app-ink'
            }`}
          >
            <Coins className="h-3.5 w-3.5" />
            Greedy Coin Change
          </button>
        </div>

        {mode === 'fibonacci' && (
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 rounded-xl border border-app-border bg-app-surface px-3 py-1.5 text-xs font-medium text-app-body">
              <span>Target:</span>
              <input
                type="number"
                value={fibTargetInput}
                onChange={(e) => {
                  setFibTargetInput(e.target.value);
                  setFibStepIdx(0);
                  setFibPlaying(false);
                  onInteract();
                }}
                className="w-20 rounded-md border border-app-border bg-app-elevated px-2 py-1 font-mono text-xs font-semibold text-app-ink tabular-nums focus:border-app-brand focus:outline-none"
              />
            </label>
            <button
              type="button"
              onClick={() => {
                if (fibStepIdx >= fibSteps.length - 1) {
                  setFibStepIdx(0);
                  setFibPlaying(true);
                } else {
                  setFibPlaying((p) => !p);
                }
                onInteract();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#1E40AF]"
            >
              {fibPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {fibPlaying ? 'Jeda' : fibStepIdx >= fibSteps.length - 1 ? 'Putar Ulang' : 'Jalankan'}
            </button>
            <button
              type="button"
              onClick={() => {
                setFibPlaying(false);
                setFibStepIdx((p) => Math.min(p + 1, fibSteps.length - 1));
                onInteract();
              }}
              disabled={fibStepIdx >= fibSteps.length - 1}
              className="inline-flex items-center gap-1.5 rounded-xl border border-app-border bg-app-surface px-3 py-2 text-xs font-semibold text-app-body whitespace-nowrap hover:bg-app-hover disabled:opacity-40"
            >
              <SkipForward className="h-3.5 w-3.5" />
              Langkah
            </button>
            <button
              type="button"
              onClick={() => {
                setFibPlaying(false);
                setFibStepIdx(0);
                onInteract();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-app-border bg-app-surface px-3 py-2 text-xs font-semibold text-app-body whitespace-nowrap hover:bg-app-hover"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        )}
      </div>

      {mode === 'fibonacci' ? (
        <div className="space-y-4">
          {/* State Variables Strip */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {[
              { label: 'fibM', value: currentFib.fibM },
              { label: 'fibMMm1', value: currentFib.fibMMm1 },
              { label: 'fibMMm2', value: currentFib.fibMMm2 },
              { label: 'offset', value: currentFib.offset },
              { label: 'Perbandingan', value: currentFib.comparisons },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-app-border bg-app-surface px-3 py-2.5 text-center"
              >
                <div className="font-mono text-[11px] font-medium text-app-muted">{item.label}</div>
                <div className="mt-0.5 font-mono text-lg font-bold text-app-brand tabular-nums">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Array Boxes */}
          <div className="rounded-2xl border border-app-border bg-app-elevated p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-app-body">
              <span>
                Langkah <strong className="tabular-nums">{fibStepIdx + 1}</strong> /{' '}
                <strong className="tabular-nums">{fibSteps.length}</strong> · Array Terurut Modul 5
              </span>
              <span className="font-mono text-[11px] text-app-muted">
                i = min(offset + fibMMm2, n - 1)
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
              {FIB_ARRAY.map((val, idx) => {
                const isFound = currentFib.foundIndex === idx;
                const isProbe = currentFib.probe === idx;
                const isEliminated =
                  !isFound &&
                  (idx <= currentFib.eliminatedLeftMax || idx >= currentFib.eliminatedRightMin);

                let style = 'border-app-border bg-app-surface text-app-ink';
                if (isFound) style = 'border-emerald-600 bg-emerald-600 text-white shadow-sm';
                else if (isProbe) style = 'border-app-brand bg-[#1D4ED8] text-white shadow-sm';
                else if (isEliminated) style = 'border-app-border bg-slate-200/70 text-slate-400 line-through';

                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div
                      className={`flex w-full flex-col items-center justify-center rounded-xl border py-3 transition-all ${style}`}
                    >
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isFound || isProbe ? 'text-white/80' : 'text-slate-400'
                        }`}
                      >
                        [{idx}]
                      </span>
                      <span className="font-mono text-sm font-bold tabular-nums">{val}</span>
                    </div>
                    <div className="mt-1 min-h-4 font-mono text-[10px] font-bold">
                      {isProbe && <span className="text-app-accent">i={idx}</span>}
                      {!isProbe && currentFib.offset === idx && (
                        <span className="text-app-muted">off</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-app-border bg-app-surface p-3.5 text-sm font-medium text-app-ink">
            {currentFib.message}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Greedy Presets & Target */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {COIN_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setCoinPresetId(preset.id);
                    setCoinTargetInput(String(preset.defaultTarget));
                    onInteract();
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    coinPresetId === preset.id
                      ? preset.isTrap
                        ? 'border-amber-500 bg-app-accent-soft text-app-accent'
                        : 'border-app-brand bg-app-elevated text-app-brand'
                      : 'border-app-border bg-app-surface text-app-body hover:bg-app-hover'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 rounded-xl border border-app-border bg-app-surface px-3 py-1.5 text-xs font-medium text-app-body">
              <span>Nominal Target:</span>
              <input
                type="number"
                min={1}
                max={500000}
                value={coinTargetInput}
                onChange={(e) => {
                  setCoinTargetInput(e.target.value);
                  onInteract();
                }}
                className="w-24 rounded-md border border-app-border bg-app-elevated px-2 py-1 font-mono text-xs font-semibold text-app-ink tabular-nums focus:border-app-brand focus:outline-none"
              />
            </label>
          </div>

          {/* Greedy vs Optimal Warning Banner */}
          {(isGreedySuboptimal || coinPreset.isTrap) && optimalResult && (
            <div className="rounded-xl border border-amber-300 bg-app-accent-soft p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div className="space-y-2 text-xs text-amber-950">
                  <div className="font-bold">
                    Perbandingan Jebakan Greedy vs Solusi Optimal (Dynamic Programming)
                  </div>
                  <p className="leading-relaxed">
                    {isGreedySuboptimal
                      ? `Untuk target ${coinTarget} dengan pecahan {${coinPreset.coins.join(', ')}}, strategi Greedy tidak menghasilkan jumlah koin paling sedikit karena tidak bisa menarik kembali keputusan lokal pertama.`
                      : coinPreset.dpNote}
                  </p>
                  <div className="grid gap-2 pt-1 sm:grid-cols-2">
                    <div className="rounded-lg border border-app-accent/45 bg-app-surface p-2.5">
                      <div className="text-[11px] font-semibold text-app-accent">Hasil Greedy</div>
                      <div className="mt-0.5 font-mono text-sm font-bold text-app-ink tabular-nums">
                        {greedyResult.chosen.join(' + ')} ({greedyResult.chosen.length} koin)
                      </div>
                    </div>
                    <div className="rounded-lg border border-app-success-border bg-app-success-soft/70 p-2.5">
                      <div className="text-[11px] font-semibold text-app-success">
                        Optimal (Dynamic Programming)
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-bold text-app-success tabular-nums">
                        {optimalResult.join(' + ')} ({optimalResult.length} koin)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Available Denominations & Summary */}
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-app-border bg-app-surface p-3.5 md:col-span-2">
              <div className="text-xs font-semibold text-app-muted">
                Pecahan Koin Tersedia (Urut Menurun)
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {coinPreset.coins.map((c) => {
                  const usedCount = greedyResult.chosen.filter((x) => x === c).length;
                  return (
                    <div
                      key={c}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold tabular-nums ${
                        usedCount > 0
                          ? 'border-app-brand bg-app-elevated text-app-brand'
                          : 'border-app-border bg-app-elevated text-slate-400'
                      }`}
                    >
                      {c.toLocaleString('id-ID')}{' '}
                      <span className="font-normal text-app-muted">×{usedCount}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-xl border border-app-border bg-app-primary p-3.5 text-white">
              <div className="text-xs font-medium text-blue-200">Total Koin Greedy</div>
              <div className="mt-1 font-mono text-2xl font-bold tabular-nums">
                {greedyResult.chosen.length} koin
              </div>
              <div className="mt-1 text-xs text-blue-100">
                {greedyResult.remaining === 0
                  ? 'Tepat habis (sisa 0)'
                  : `Sisa tak terpecah: ${greedyResult.remaining.toLocaleString('id-ID')}`}
              </div>
            </div>
          </div>

          {/* Step-by-Step Trace Table */}
          <div className="overflow-x-auto rounded-xl border border-app-border bg-app-surface">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-app-border bg-app-elevated text-app-body">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">Langkah</th>
                  <th className="px-3.5 py-2.5 font-semibold">Sisa Sebelum</th>
                  <th className="px-3.5 py-2.5 font-semibold">Koin Dipilih (Terbesar ≤ Sisa)</th>
                  <th className="px-3.5 py-2.5 font-semibold">Sisa Setelah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {greedyResult.trace.slice(0, 15).map((row) => (
                  <tr key={row.stepNo} className="hover:bg-app-hover">
                    <td className="px-3.5 py-2 text-app-muted">#{row.stepNo}</td>
                    <td className="px-3.5 py-2 text-app-body">
                      {row.beforeRemaining.toLocaleString('id-ID')}
                    </td>
                    <td className="px-3.5 py-2 font-bold text-app-brand">
                      - {row.coin.toLocaleString('id-ID')}
                    </td>
                    <td className="px-3.5 py-2 font-semibold text-app-success">
                      {row.afterRemaining.toLocaleString('id-ID')}
                    </td>
                  </tr>
                ))}
                {greedyResult.trace.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-3.5 py-4 text-center font-sans text-app-muted">
                      Masukkan nominal target lebih besar dari pecahan terkecil untuk melihat langkah Greedy.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
