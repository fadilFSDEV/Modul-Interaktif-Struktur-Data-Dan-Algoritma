import { useEffect, useMemo, useState } from 'react';
import { ArrowDownUp, Pause, Play, RotateCcw, StepForward } from 'lucide-react';

interface InsertionShellSimulatorProps {
  onInteract: () => void;
}

type AlgoMode = 'insertion' | 'shell';
type SortOrder = 'asc' | 'desc';

interface ShiftStep {
  array: number[];
  gap: number;
  keyValue: number | null;
  keyTargetIdx: number | null;
  activeIndices: number[];
  shiftedIdx: number | null;
  sortedPrefixEnd: number;
  comparisons: number;
  shifts: number;
  message: string;
}

function buildInsertionSteps(input: number[], order: SortOrder): ShiftStep[] {
  const arr = [...input];
  const n = arr.length;
  const steps: ShiftStep[] = [
    {
      array: [...arr],
      gap: 1,
      keyValue: null,
      keyTargetIdx: null,
      activeIndices: [],
      shiftedIdx: null,
      sortedPrefixEnd: 0,
      comparisons: 0,
      shifts: 0,
      message: `Elemen indeks 0 (${arr[0]}) dianggap sudah terurut. Siap menyisipkan elemen berikutnya.`,
    },
  ];

  let comparisons = 0;
  let shifts = 0;

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    steps.push({
      array: [...arr],
      gap: 1,
      keyValue: key,
      keyTargetIdx: i,
      activeIndices: [i],
      shiftedIdx: null,
      sortedPrefixEnd: i - 1,
      comparisons,
      shifts,
      message: `Ambil key = arr[${i}] (${key}) untuk disisipkan ke zona terurut kiri [0..${i - 1}].`,
    });

    while (j >= 0) {
      comparisons += 1;
      const shouldShift = order === 'asc' ? arr[j] > key : arr[j] < key;
      if (!shouldShift) {
        steps.push({
          array: [...arr],
          gap: 1,
          keyValue: key,
          keyTargetIdx: j + 1,
          activeIndices: [j],
          shiftedIdx: null,
          sortedPrefixEnd: i - 1,
          comparisons,
          shifts,
          message: `Bandingkan arr[${j}] (${arr[j]}) dengan key (${key}) → sudah pada urutan benar, berhenti menggeser.`,
        });
        break;
      }
      arr[j + 1] = arr[j];
      shifts += 1;
      steps.push({
        array: [...arr],
        gap: 1,
        keyValue: key,
        keyTargetIdx: j,
        activeIndices: [j],
        shiftedIdx: j + 1,
        sortedPrefixEnd: i - 1,
        comparisons,
        shifts,
        message: `arr[${j}] (${arr[j]}) digeser ke kanan (indeks ${j + 1}) untuk memberi ruang bagi key = ${key}.`,
      });
      j -= 1;
    }

    arr[j + 1] = key;
    steps.push({
      array: [...arr],
      gap: 1,
      keyValue: null,
      keyTargetIdx: j + 1,
      activeIndices: [j + 1],
      shiftedIdx: null,
      sortedPrefixEnd: i,
      comparisons,
      shifts,
      message: `Sisipkan key = ${key} pada indeks ${j + 1}. Zona terurut kini [0..${i}].`,
    });
  }

  steps.push({
    array: [...arr],
    gap: 1,
    keyValue: null,
    keyTargetIdx: null,
    activeIndices: [],
    shiftedIdx: null,
    sortedPrefixEnd: n - 1,
    comparisons,
    shifts,
    message: `Selesai! Insertion Sort (${order === 'asc' ? 'Ascending' : 'Descending'}) selesai dengan ${comparisons} perbandingan dan ${shifts} pergeseran.`,
  });

  return steps;
}

function buildShellSteps(input: number[], order: SortOrder): ShiftStep[] {
  const arr = [...input];
  const n = arr.length;
  const steps: ShiftStep[] = [
    {
      array: [...arr],
      gap: Math.floor(n / 2),
      keyValue: null,
      keyTargetIdx: null,
      activeIndices: [],
      shiftedIdx: null,
      sortedPrefixEnd: -1,
      comparisons: 0,
      shifts: 0,
      message: `Shell Sort dimulai dengan gap awal = n / 2 = ${Math.floor(n / 2)}.`,
    },
  ];

  let comparisons = 0;
  let shifts = 0;

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    steps.push({
      array: [...arr],
      gap,
      keyValue: null,
      keyTargetIdx: null,
      activeIndices: [],
      shiftedIdx: null,
      sortedPrefixEnd: -1,
      comparisons,
      shifts,
      message: `Memulai pass Shell Sort dengan gap = ${gap}${gap === 1 ? ' (Insertion Sort akhir)' : ''}.`,
    });

    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;
      while (j >= gap) {
        comparisons += 1;
        const shouldShift = order === 'asc' ? arr[j - gap] > temp : arr[j - gap] < temp;
        steps.push({
          array: [...arr],
          gap,
          keyValue: temp,
          keyTargetIdx: j,
          activeIndices: [j - gap, j],
          shiftedIdx: null,
          sortedPrefixEnd: -1,
          comparisons,
          shifts,
          message: `gap=${gap}: Bandingkan arr[${j - gap}] (${arr[j - gap]}) dengan temp (${temp}) → ${
            shouldShift ? `geser maju sejauh ${gap}` : 'tidak perlu digeser'
          }.`,
        });
        if (!shouldShift) break;
        arr[j] = arr[j - gap];
        shifts += 1;
        j -= gap;
        steps.push({
          array: [...arr],
          gap,
          keyValue: temp,
          keyTargetIdx: j,
          activeIndices: [j, j + gap],
          shiftedIdx: j + gap,
          sortedPrefixEnd: -1,
          comparisons,
          shifts,
          message: `gap=${gap}: Geser nilai ${arr[j + gap]} dari indeks ${j} ke indeks ${j + gap}.`,
        });
      }
      arr[j] = temp;
      steps.push({
        array: [...arr],
        gap,
        keyValue: null,
        keyTargetIdx: j,
        activeIndices: [j],
        shiftedIdx: null,
        sortedPrefixEnd: -1,
        comparisons,
        shifts,
        message: `gap=${gap}: Tempatkan temp = ${temp} pada indeks ${j}.`,
      });
    }
  }

  steps.push({
    array: [...arr],
    gap: 0,
    keyValue: null,
    keyTargetIdx: null,
    activeIndices: [],
    shiftedIdx: null,
    sortedPrefixEnd: n - 1,
    comparisons,
    shifts,
    message: `Selesai! Shell Sort menghasilkan [${arr.join(', ')}] dengan ${comparisons} perbandingan dan ${shifts} pergeseran.`,
  });

  return steps;
}

const PRESETS = [
  { label: 'Modul Insertion {12, 11, 13, 5, 6}', data: [12, 11, 13, 5, 6] },
  { label: 'Modul Shell (9 Elemen)', data: [22, 34, 25, 12, 67, 11, 90, 88, 45] },
  { label: 'Hampir Terurut {10, 20, 25, 22, 30, 40}', data: [10, 20, 25, 22, 30, 40] },
];

export function InsertionShellSimulator({ onInteract }: InsertionShellSimulatorProps) {
  const [algo, setAlgo] = useState<AlgoMode>('insertion');
  const [order, setOrder] = useState<SortOrder>('asc');
  const [baseArray, setBaseArray] = useState<number[]>([12, 11, 13, 5, 6]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = useMemo(
    () => (algo === 'insertion' ? buildInsertionSteps(baseArray, order) : buildShellSteps(baseArray, order)),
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
    }, 700);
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
          <p className="text-xs font-semibold uppercase tracking-wide text-app-muted">Algoritma</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => resetWith('insertion', order, baseArray)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                algo === 'insertion'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'border border-app-border bg-app-surface text-app-body hover:bg-app-hover'
              }`}
            >
              Insertion Sort
            </button>
            <button
              type="button"
              onClick={() => resetWith('shell', order, baseArray)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                algo === 'shell'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'border border-app-border bg-app-surface text-app-body hover:bg-app-hover'
              }`}
            >
              Shell Sort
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

        <div className="grid grid-cols-3 gap-2 border-t border-app-border pt-3">
          <div className="rounded-lg border border-app-border bg-app-surface p-2 text-center">
            <div className="text-[11px] text-app-muted">Gap</div>
            <div className="font-mono text-base font-bold text-app-brand tabular-nums">
              {current.gap}
            </div>
          </div>
          <div className="rounded-lg border border-app-border bg-app-surface p-2 text-center">
            <div className="text-[11px] text-app-muted">Banding</div>
            <div className="font-mono text-base font-bold text-app-brand tabular-nums">
              {current.comparisons}
            </div>
          </div>
          <div className="rounded-lg border border-app-border bg-app-surface p-2 text-center">
            <div className="text-[11px] text-app-muted">Shift</div>
            <div className="font-mono text-base font-bold text-app-accent tabular-nums">
              {current.shifts}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-app-border bg-app-surface p-5 lg:col-span-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border pb-4">
            <div>
              <h4 className="text-sm font-bold text-app-brand">
                {algo === 'insertion' ? 'Insertion Sort (Key & Shift)' : `Shell Sort (Gap = ${current.gap})`} · Langkah{' '}
                <span className="tabular-nums">
                  {stepIdx}/{steps.length - 1}
                </span>
              </h4>
              <p className="text-xs text-app-muted">
                {current.keyValue !== null ? (
                  <>
                    Variabel <span className="font-mono font-bold text-amber-700">key/temp = {current.keyValue}</span> sedang disisipkan
                  </>
                ) : (
                  'Amati bagaimana elemen bergeser untuk memberi ruang pada key.'
                )}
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

          {/* Floating Key / Temp Indicator */}
          <div className="mt-5 flex items-center justify-between rounded-lg border border-app-border bg-app-elevated px-4 py-2.5 text-xs">
            <span className="font-semibold text-app-body">
              Buffer {algo === 'insertion' ? 'key' : 'temp'} saat ini:
            </span>
            <span
              className={`rounded-md px-2.5 py-1 font-mono font-bold tabular-nums ${
                current.keyValue !== null
                  ? 'bg-app-accent-soft0 text-white'
                  : 'bg-slate-200 text-app-muted'
              }`}
            >
              {current.keyValue !== null ? current.keyValue : 'kosong'}
            </span>
          </div>

          {/* Array Boxes */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {current.array.map((val, idx) => {
              const isShifted = current.shiftedIdx === idx;
              const isKeyTarget = current.keyTargetIdx === idx;
              const isActive = current.activeIndices.includes(idx);
              const isSortedPrefix = idx <= current.sortedPrefixEnd;

              let cellClass = 'border-app-border bg-app-elevated text-app-ink';
              let tag = '';
              if (isShifted) {
                cellClass = 'border-amber-500 bg-app-accent-soft0 text-white';
                tag = 'SHIFT';
              } else if (isKeyTarget && current.keyValue !== null) {
                cellClass = 'border-amber-400 bg-app-accent-soft text-app-accent border-dashed';
                tag = 'SLOT';
              } else if (isActive) {
                cellClass = 'border-app-brand bg-[#1D4ED8] text-white';
                tag = algo === 'shell' ? `GAP ${current.gap}` : 'CEK';
              } else if (isSortedPrefix) {
                cellClass = 'border-emerald-300 bg-app-success-soft text-app-success';
                tag = 'URUT';
              }

              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <span className="h-4 text-[10px] font-bold text-app-muted">{tag}</span>
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 font-mono text-base font-bold transition-all duration-300 tabular-nums ${cellClass}`}
                  >
                    {val}
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">[{idx}]</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-app-border bg-app-elevated px-4 py-3 text-xs leading-relaxed text-app-body">
          <span className="font-bold text-app-brand">Penjelasan Langkah: </span>
          {current.message}
        </div>
      </div>
    </div>
  );
}
