import { useEffect, useMemo, useState } from 'react';
import { ArrowDownUp, Pause, Play, RotateCcw, Shuffle, StepForward } from 'lucide-react';

interface IterativeSortSimulatorProps {
  onInteract: () => void;
}

type SortAlgo = 'bubble' | 'selection';
type SortOrder = 'asc' | 'desc';

interface SortStep {
  array: number[];
  comparing: number[];
  swapping: number[];
  selectedIdx: number | null;
  sortedIndices: number[];
  comparisons: number;
  swaps: number;
  pass: number;
  message: string;
}

function generateBubbleSteps(input: number[], order: SortOrder): SortStep[] {
  const arr = [...input];
  const n = arr.length;
  const steps: SortStep[] = [
    {
      array: [...arr],
      comparing: [],
      swapping: [],
      selectedIdx: null,
      sortedIndices: [],
      comparisons: 0,
      swaps: 0,
      pass: 0,
      message: `Array awal siap diurutkan dengan Bubble Sort (${order === 'asc' ? 'Ascending' : 'Descending'}).`,
    },
  ];

  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      comparisons += 1;
      const shouldSwap = order === 'asc' ? arr[j] > arr[j + 1] : arr[j] < arr[j + 1];
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [],
        selectedIdx: null,
        sortedIndices: [...sorted],
        comparisons,
        swaps,
        pass: i + 1,
        message: `Pass ${i + 1}: Bandingkan arr[${j}] (${arr[j]}) dan arr[${j + 1}] (${arr[j + 1]}) → ${
          shouldSwap ? 'Perlu ditukar' : 'Sudah sesuai'
        }.`,
      });

      if (shouldSwap) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        swaps += 1;
        swapped = true;
        steps.push({
          array: [...arr],
          comparing: [],
          swapping: [j, j + 1],
          selectedIdx: null,
          sortedIndices: [...sorted],
          comparisons,
          swaps,
          pass: i + 1,
          message: `Pass ${i + 1}: Tukar posisi ${arr[j + 1]} dan ${arr[j]} (swapped = true).`,
        });
      }
    }
    sorted.push(n - 1 - i);
    if (!swapped) {
      const allSorted = Array.from({ length: n }, (_, idx) => idx);
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [],
        selectedIdx: null,
        sortedIndices: allSorted,
        comparisons,
        swaps,
        pass: i + 1,
        message: `Pass ${i + 1}: Tidak ada pertukaran (swapped = false) → berhenti dini! Array sudah terurut.`,
      });
      return steps;
    }
  }

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    selectedIdx: null,
    sortedIndices: Array.from({ length: n }, (_, idx) => idx),
    comparisons,
    swaps,
    pass: n - 1,
    message: `Selesai! Bubble Sort menghasilkan [${arr.join(', ')}] dengan ${comparisons} perbandingan dan ${swaps} swap.`,
  });
  return steps;
}

function generateSelectionSteps(input: number[], order: SortOrder): SortStep[] {
  const arr = [...input];
  const n = arr.length;
  const targetWord = order === 'asc' ? 'terkecil (minIdx)' : 'terbesar (maxIdx)';
  const steps: SortStep[] = [
    {
      array: [...arr],
      comparing: [],
      swapping: [],
      selectedIdx: null,
      sortedIndices: [],
      comparisons: 0,
      swaps: 0,
      pass: 0,
      message: `Array awal siap diurutkan dengan Selection Sort (${order === 'asc' ? 'Ascending' : 'Descending'}).`,
    },
  ];

  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    let extIdx = i;
    steps.push({
      array: [...arr],
      comparing: [],
      swapping: [],
      selectedIdx: extIdx,
      sortedIndices: [...sorted],
      comparisons,
      swaps,
      pass: i + 1,
      message: `Pass ${i + 1}: Asumsikan ${targetWord} = indeks ${i} (nilai ${arr[i]}).`,
    });

    for (let j = i + 1; j < n; j++) {
      comparisons += 1;
      const isBetter = order === 'asc' ? arr[j] < arr[extIdx] : arr[j] > arr[extIdx];
      steps.push({
        array: [...arr],
        comparing: [j, extIdx],
        swapping: [],
        selectedIdx: extIdx,
        sortedIndices: [...sorted],
        comparisons,
        swaps,
        pass: i + 1,
        message: `Pass ${i + 1}: Bandingkan arr[${j}] (${arr[j]}) dengan kandidat ${arr[extIdx]} → ${
          isBetter ? `perbarui kandidat ke indeks ${j}` : 'tetap'
        }.`,
      });
      if (isBetter) {
        extIdx = j;
      }
    }

    if (extIdx !== i) {
      const tmp = arr[extIdx];
      arr[extIdx] = arr[i];
      arr[i] = tmp;
      swaps += 1;
      steps.push({
        array: [...arr],
        comparing: [],
        swapping: [i, extIdx],
        selectedIdx: null,
        sortedIndices: [...sorted],
        comparisons,
        swaps,
        pass: i + 1,
        message: `Pass ${i + 1}: Tukar arr[${i}] dengan arr[${extIdx}] (1 swap di akhir pass).`,
      });
    }
    sorted.push(i);
  }

  steps.push({
    array: [...arr],
    comparing: [],
    swapping: [],
    selectedIdx: null,
    sortedIndices: Array.from({ length: n }, (_, idx) => idx),
    comparisons,
    swaps,
    pass: n - 1,
    message: `Selesai! Selection Sort menghasilkan [${arr.join(', ')}] dengan ${comparisons} perbandingan dan hanya ${swaps} swap.`,
  });
  return steps;
}

const PRESETS: { label: string; data: number[] }[] = [
  { label: 'Modul Bubble {5, 1, 4, 2}', data: [5, 1, 4, 2] },
  { label: 'Modul Selection {7, 5, 4, 2}', data: [7, 5, 4, 2] },
  { label: 'Dataset 7 Elemen', data: [14, 6, 21, 9, 3, 18, 11] },
];

export function IterativeSortSimulator({ onInteract }: IterativeSortSimulatorProps) {
  const [algo, setAlgo] = useState<SortAlgo>('bubble');
  const [order, setOrder] = useState<SortOrder>('asc');
  const [baseArray, setBaseArray] = useState<number[]>([5, 1, 4, 2]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = useMemo(
    () => (algo === 'bubble' ? generateBubbleSteps(baseArray, order) : generateSelectionSteps(baseArray, order)),
    [algo, baseArray, order]
  );

  const current = steps[Math.min(stepIdx, steps.length - 1)];
  const maxVal = Math.max(...baseArray, 1);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 650);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, steps.length]);

  const resetWith = (nextAlgo: SortAlgo, nextOrder: SortOrder, nextArr: number[]) => {
    setPlaying(false);
    setAlgo(nextAlgo);
    setOrder(nextOrder);
    setBaseArray(nextArr);
    setStepIdx(0);
    onInteract();
  };

  const handleRandomize = () => {
    const arr = Array.from({ length: 6 }, () => Math.floor(Math.random() * 25) + 3);
    resetWith(algo, order, arr);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Control Panel */}
      <div className="space-y-4 rounded-xl border border-app-border bg-app-elevated p-4 lg:col-span-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-app-muted">
            Pilih Algoritma
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => resetWith('bubble', order, baseArray)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                algo === 'bubble'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'border border-app-border bg-app-surface text-app-body hover:bg-app-hover'
              }`}
            >
              Bubble Sort
            </button>
            <button
              type="button"
              onClick={() => resetWith('selection', order, baseArray)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                algo === 'selection'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'border border-app-border bg-app-surface text-app-body hover:bg-app-hover'
              }`}
            >
              Selection Sort
            </button>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-app-muted">
            Arah Urutan
          </p>
          <button
            type="button"
            onClick={() => resetWith(algo, order === 'asc' ? 'desc' : 'asc', baseArray)}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-app-border bg-app-surface px-3 py-2 text-xs font-semibold text-app-body hover:bg-app-hover"
          >
            <ArrowDownUp className="h-3.5 w-3.5 text-app-brand" />
            {order === 'asc' ? 'Ascending (Kecil → Besar)' : 'Descending (Besar → Kecil)'}
          </button>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-app-muted">
            Dataset Preset
          </p>
          <div className="mt-2 flex flex-col gap-1.5">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => resetWith(algo, order, preset.data)}
                className="rounded-lg border border-app-border bg-app-surface px-3 py-1.5 text-left text-xs font-medium text-app-body hover:border-blue-300 hover:text-app-brand"
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-app-border bg-app-surface px-3 py-1.5 text-xs font-semibold text-app-body hover:bg-app-hover"
            >
              <Shuffle className="h-3.5 w-3.5" /> Acak 6 Angka Baru
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-app-border pt-3">
          <div className="rounded-lg bg-app-surface p-2 text-center border border-app-border">
            <div className="text-[11px] text-app-muted">Pass</div>
            <div className="font-mono text-base font-bold text-app-brand tabular-nums">
              {current.pass}
            </div>
          </div>
          <div className="rounded-lg bg-app-surface p-2 text-center border border-app-border">
            <div className="text-[11px] text-app-muted">Banding</div>
            <div className="font-mono text-base font-bold text-app-brand tabular-nums">
              {current.comparisons}
            </div>
          </div>
          <div className="rounded-lg bg-app-surface p-2 text-center border border-app-border">
            <div className="text-[11px] text-app-muted">Swap</div>
            <div className="font-mono text-base font-bold text-app-accent tabular-nums">
              {current.swaps}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Stage */}
      <div className="flex flex-col justify-between rounded-xl border border-app-border bg-app-surface p-5 lg:col-span-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-app-border">
            <div>
              <h4 className="text-sm font-bold text-app-brand">
                {algo === 'bubble' ? 'Bubble Sort' : 'Selection Sort'} · Langkah{' '}
                <span className="tabular-nums">
                  {stepIdx}/{steps.length - 1}
                </span>
              </h4>
              <p className="text-xs text-app-muted">
                Biru: dibandingkan · Emas: ditukar/kandidat · Hijau: terkunci terurut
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

          {/* Bars */}
          <div className="mt-6 flex h-52 items-end justify-center gap-3 px-2">
            {current.array.map((val, idx) => {
              const isSwapping = current.swapping.includes(idx);
              const isComparing = current.comparing.includes(idx);
              const isSelected = current.selectedIdx === idx;
              const isSorted = current.sortedIndices.includes(idx);

              let barStyle = 'bg-slate-200 text-app-ink border-app-border-strong';
              let badge = '';
              if (isSwapping) {
                barStyle = 'bg-app-accent-soft0 text-white border-amber-600';
                badge = 'SWAP';
              } else if (isComparing) {
                barStyle = 'bg-[#1D4ED8] text-white border-blue-800';
                badge = 'CEK';
              } else if (isSelected) {
                barStyle = 'bg-amber-100 text-app-accent border-amber-400';
                badge = order === 'asc' ? 'MIN' : 'MAX';
              } else if (isSorted) {
                barStyle = 'bg-emerald-600 text-white border-emerald-700';
                badge = 'OK';
              }

              const heightPct = Math.max(22, Math.round((val / maxVal) * 100));

              return (
                <div key={idx} className="flex flex-1 max-w-[74px] flex-col items-center gap-1.5">
                  <span className="h-4 text-[10px] font-bold tracking-wide text-app-body">
                    {badge}
                  </span>
                  <div className="flex h-36 w-full items-end">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`flex w-full items-center justify-center rounded-t-lg border font-mono text-sm font-bold transition-all duration-300 tabular-nums ${barStyle}`}
                    >
                      {val}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">[{idx}]</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step explanation banner */}
        <div className="mt-5 rounded-lg border border-app-border bg-app-elevated px-4 py-3 text-xs leading-relaxed text-app-body">
          <span className="font-bold text-app-brand">Status: </span>
          {current.message}
        </div>
      </div>
    </div>
  );
}
