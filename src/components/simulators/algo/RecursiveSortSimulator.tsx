import { useEffect, useMemo, useState } from 'react';
import { ArrowDownUp, Pause, Play, RotateCcw, StepForward } from 'lucide-react';

interface RecursiveSortSimulatorProps {
  onInteract: () => void;
}

type AlgoMode = 'merge' | 'quick';
type SortOrder = 'asc' | 'desc';

interface RecStep {
  array: number[];
  range: [number, number] | null;
  mid: number | null;
  pivotIdx: number | null;
  highlight: number[];
  locked: number[];
  phase: string;
  message: string;
}

function generateMergeSteps(input: number[], order: SortOrder): RecStep[] {
  const arr = [...input];
  const steps: RecStep[] = [
    {
      array: [...arr],
      range: [0, arr.length - 1],
      mid: null,
      pivotIdx: null,
      highlight: [],
      locked: [],
      phase: 'Mulai',
      message: `Merge Sort siap membelah array [${arr.join(', ')}] secara rekursif (${order === 'asc' ? 'Ascending' : 'Descending'}).`,
    },
  ];

  function sort(left: number, right: number) {
    if (left >= right) return;
    const mid = Math.floor(left + (right - left) / 2);
    steps.push({
      array: [...arr],
      range: [left, right],
      mid,
      pivotIdx: null,
      highlight: [],
      locked: [],
      phase: 'Divide',
      message: `Divide [${left}..${right}] pada mid = ${mid} → kiri [${left}..${mid}] dan kanan [${mid + 1}..${right}].`,
    });

    sort(left, mid);
    sort(mid + 1, right);

    const leftPart = arr.slice(left, mid + 1);
    const rightPart = arr.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;
    while (i < leftPart.length && j < rightPart.length) {
      const takeLeft = order === 'asc' ? leftPart[i] <= rightPart[j] : leftPart[i] >= rightPart[j];
      arr[k++] = takeLeft ? leftPart[i++] : rightPart[j++];
    }
    while (i < leftPart.length) arr[k++] = leftPart[i++];
    while (j < rightPart.length) arr[k++] = rightPart[j++];

    const mergedRange = Array.from({ length: right - left + 1 }, (_, idx) => left + idx);
    steps.push({
      array: [...arr],
      range: [left, right],
      mid,
      pivotIdx: null,
      highlight: mergedRange,
      locked: left === 0 && right === arr.length - 1 ? mergedRange : [],
      phase: 'Combine',
      message: `Merge [${leftPart.join(', ')}] + [${rightPart.join(', ')}] → [${arr.slice(left, right + 1).join(', ')}].`,
    });
  }

  sort(0, arr.length - 1);
  steps.push({
    array: [...arr],
    range: null,
    mid: null,
    pivotIdx: null,
    highlight: [],
    locked: Array.from({ length: arr.length }, (_, idx) => idx),
    phase: 'Selesai',
    message: `Merge Sort selesai! Seluruh subarray telah digabungkan menjadi [${arr.join(', ')}].`,
  });
  return steps;
}

function generateQuickSteps(input: number[], order: SortOrder): RecStep[] {
  const arr = [...input];
  const locked = new Set<number>();
  const steps: RecStep[] = [
    {
      array: [...arr],
      range: [0, arr.length - 1],
      mid: null,
      pivotIdx: null,
      highlight: [],
      locked: [],
      phase: 'Mulai',
      message: `Quick Sort siap mempartisi array [${arr.join(', ')}] menggunakan pivot arr[high] (${order === 'asc' ? 'Ascending' : 'Descending'}).`,
    },
  ];

  function quick(low: number, high: number) {
    if (low > high) return;
    if (low === high) {
      locked.add(low);
      return;
    }

    const pivot = arr[high];
    steps.push({
      array: [...arr],
      range: [low, high],
      mid: null,
      pivotIdx: high,
      highlight: [high],
      locked: [...locked],
      phase: 'Pilih Pivot',
      message: `Rentang [${low}..${high}]: Pilih pivot = arr[${high}] (${pivot}).`,
    });

    let i = low - 1;
    for (let j = low; j < high; j++) {
      const cond = order === 'asc' ? arr[j] < pivot : arr[j] > pivot;
      if (cond) {
        i += 1;
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
        steps.push({
          array: [...arr],
          range: [low, high],
          mid: null,
          pivotIdx: high,
          highlight: [i, j],
          locked: [...locked],
          phase: 'Partisi',
          message: `arr[${j}] memenuhi syarat terhadap pivot ${pivot} → tukar indeks ${i} & ${j}.`,
        });
      }
    }

    const pi = i + 1;
    const tmp = arr[pi];
    arr[pi] = arr[high];
    arr[high] = tmp;
    locked.add(pi);

    steps.push({
      array: [...arr],
      range: [low, high],
      mid: null,
      pivotIdx: pi,
      highlight: [pi],
      locked: [...locked],
      phase: 'Pivot Final',
      message: `Pivot ${pivot} ditempatkan pada posisi final indeks ${pi}. Lanjut rekursi kiri [${low}..${pi - 1}] dan kanan [${pi + 1}..${high}].`,
    });

    quick(low, pi - 1);
    quick(pi + 1, high);
  }

  quick(0, arr.length - 1);
  steps.push({
    array: [...arr],
    range: null,
    mid: null,
    pivotIdx: null,
    highlight: [],
    locked: Array.from({ length: arr.length }, (_, idx) => idx),
    phase: 'Selesai',
    message: `Quick Sort selesai! Hasil akhir: [${arr.join(', ')}].`,
  });

  return steps;
}

const PRESETS = [
  { label: 'Modul Merge {38, 27, 43, 3, 19, 10}', data: [38, 27, 43, 3, 19, 10] },
  { label: 'Modul Quick {10, 7, 8, 9, 1, 5}', data: [10, 7, 8, 9, 1, 5] },
  { label: 'Worst Case Quick {1, 2, 3, 4, 5, 6}', data: [1, 2, 3, 4, 5, 6] },
];

export function RecursiveSortSimulator({ onInteract }: RecursiveSortSimulatorProps) {
  const [algo, setAlgo] = useState<AlgoMode>('merge');
  const [order, setOrder] = useState<SortOrder>('asc');
  const [baseArray, setBaseArray] = useState<number[]>([38, 27, 43, 3, 19, 10]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = useMemo(
    () => (algo === 'merge' ? generateMergeSteps(baseArray, order) : generateQuickSteps(baseArray, order)),
    [algo, baseArray, order]
  );

  const current = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, steps.length]);

  const resetWith = (nextAlgo: AlgoMode, nextOrder: SortOrder, nextArr: number[]) => {
    setPlaying(false);
    setAlgo(nextAlgo);
    setOrder(nextOrder);
    setBaseArray(nextArr);
    setStepIdx(0);
    onInteract();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="space-y-4 rounded-xl border border-app-border bg-app-elevated p-4 lg:col-span-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-app-muted">
            Algoritma Divide & Conquer
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => resetWith('merge', order, baseArray)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                algo === 'merge'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'border border-app-border bg-app-surface text-app-body hover:bg-app-hover'
              }`}
            >
              Merge Sort
            </button>
            <button
              type="button"
              onClick={() => resetWith('quick', order, baseArray)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                algo === 'quick'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'border border-app-border bg-app-surface text-app-body hover:bg-app-hover'
              }`}
            >
              Quick Sort
            </button>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-app-muted">Arah Urutan</p>
          <button
            type="button"
            onClick={() => resetWith(algo, order === 'asc' ? 'desc' : 'asc', baseArray)}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-app-border bg-app-surface px-3 py-2 text-xs font-semibold text-app-body hover:bg-app-hover"
          >
            <ArrowDownUp className="h-3.5 w-3.5 text-app-brand" />
            {order === 'asc' ? 'Ascending' : 'Descending'}
          </button>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-app-muted">Preset Data</p>
          <div className="mt-2 flex flex-col gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => resetWith(algo, order, p.data)}
                className="rounded-lg border border-app-border bg-app-surface px-3 py-1.5 text-left text-xs font-medium text-app-body hover:border-blue-300 hover:text-app-brand"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-app-border bg-app-surface p-3 text-xs">
          <div className="text-[11px] font-semibold uppercase text-slate-400">Fase Rekursi</div>
          <div className="mt-1 font-bold text-app-brand">{current.phase}</div>
          <div className="mt-1 font-mono text-[11px] text-app-muted tabular-nums">
            Rentang aktif:{' '}
            {current.range ? `[${current.range[0]} .. ${current.range[1]}]` : 'Semua selesai'}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-app-border bg-app-surface p-5 lg:col-span-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border pb-4">
            <div>
              <h4 className="text-sm font-bold text-app-brand">
                {algo === 'merge' ? 'Merge Sort (Divide & Combine)' : 'Quick Sort (Pivot Partitioning)'} · Langkah{' '}
                <span className="tabular-nums">
                  {stepIdx}/{steps.length - 1}
                </span>
              </h4>
              <p className="text-xs text-app-muted">
                {algo === 'merge'
                  ? 'Garis pemisah menandai titik tengah mid saat subarray dibelah atau digabungkan.'
                  : 'Emas menandai Pivot; Hijau menandai elemen yang sudah berada di posisi final.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onInteract();
                  if (stepIdx >= steps.length - 1) setStepIdx(0);
                  setPlaying((p) => !p);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? 'Jeda' : 'Putar'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  onInteract();
                  setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
                }}
                disabled={stepIdx >= steps.length - 1}
                className="inline-flex items-center gap-1 rounded-lg border border-app-border bg-app-surface px-3 py-1.5 text-xs font-semibold text-app-body hover:bg-app-hover disabled:opacity-40 whitespace-nowrap"
              >
                <StepForward className="h-3.5 w-3.5" /> Langkah
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(0);
                  onInteract();
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-app-border bg-app-surface px-2.5 py-1.5 text-xs font-semibold text-app-body hover:bg-app-hover"
                title="Reset"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {current.array.map((val, idx) => {
              const inRange =
                current.range !== null && idx >= current.range[0] && idx <= current.range[1];
              const isPivot = current.pivotIdx === idx;
              const isLocked = current.locked.includes(idx);
              const isHighlight = current.highlight.includes(idx);

              let cls = 'border-app-border bg-app-elevated text-slate-400';
              let tag = '';
              if (isPivot) {
                cls = 'border-amber-500 bg-app-accent-soft0 text-white';
                tag = 'PIVOT';
              } else if (isLocked) {
                cls = 'border-emerald-600 bg-emerald-600 text-white';
                tag = 'FINAL';
              } else if (isHighlight) {
                cls = 'border-app-brand bg-[#1D4ED8] text-white';
                tag = algo === 'merge' ? 'MERGE' : 'SWAP';
              } else if (inRange) {
                cls = 'border-blue-300 bg-app-elevated text-app-brand';
                tag = 'AKTIF';
              }

              return (
                <div key={idx} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-1">
                    <span className="h-4 text-[10px] font-bold text-app-muted">{tag}</span>
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 font-mono text-base font-bold transition-all duration-300 tabular-nums ${cls}`}
                    >
                      {val}
                    </div>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">[{idx}]</span>
                  </div>
                  {algo === 'merge' && current.mid === idx && (
                    <div
                      className="mx-1 h-16 w-0.5 rounded-full bg-app-accent-soft0"
                      title={`Batas mid = ${idx}`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-app-border bg-app-elevated px-4 py-3 text-xs leading-relaxed text-app-body">
          <span className="font-bold text-app-brand">Log Rekursi: </span>
          {current.message}
        </div>
      </div>
    </div>
  );
}
