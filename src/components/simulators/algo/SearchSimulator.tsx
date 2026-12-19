import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, Search, SkipForward } from 'lucide-react';

interface SearchSimulatorProps {
  onInteract: () => void;
}

type SearchAlgo = 'linear' | 'binary' | 'interpolation';

interface SearchPreset {
  id: string;
  label: string;
  data: number[];
  defaultTarget: number;
  sorted: boolean;
  recommendedAlgo: SearchAlgo;
}

interface SearchStep {
  low: number;
  high: number;
  probe: number;
  eliminated: number[];
  foundIndex: number | null;
  done: boolean;
  comparisons: number;
  formulaText?: string;
  message: string;
}

const PRESETS: SearchPreset[] = [
  {
    id: 'uniform',
    label: 'Data Seragam (10..150)',
    data: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150],
    defaultTarget: 120,
    sorted: true,
    recommendedAlgo: 'interpolation',
  },
  {
    id: 'modul4-interp',
    label: 'Modul 4 Interpolation (target 40)',
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 15, 18, 40, 50, 55, 60],
    defaultTarget: 40,
    sorted: true,
    recommendedAlgo: 'interpolation',
  },
  {
    id: 'modul4-binary',
    label: 'Modul 4 Binary (target 67)',
    data: [8, 11, 19, 23, 45, 50, 67, 72],
    defaultTarget: 67,
    sorted: true,
    recommendedAlgo: 'binary',
  },
  {
    id: 'modul4-linear',
    label: 'Modul 4 Acak Linear (target 30)',
    data: [10, 12, 55, 30, 27, 44, 39, 77],
    defaultTarget: 30,
    sorted: false,
    recommendedAlgo: 'linear',
  },
];

function buildSteps(data: number[], target: number, algo: SearchAlgo): SearchStep[] {
  const steps: SearchStep[] = [];
  const n = data.length;

  if (algo === 'linear') {
    const eliminated: number[] = [];
    for (let i = 0; i < n; i++) {
      const comp = i + 1;
      if (data[i] === target) {
        steps.push({
          low: 0,
          high: n - 1,
          probe: i,
          eliminated: [...eliminated],
          foundIndex: i,
          done: true,
          comparisons: comp,
          message: `Indeks ${i}: arr[${i}] = ${data[i]} cocok dengan target ${target}. Ditemukan dalam ${comp} perbandingan.`,
        });
        return steps;
      }
      steps.push({
        low: 0,
        high: n - 1,
        probe: i,
        eliminated: [...eliminated],
        foundIndex: null,
        done: false,
        comparisons: comp,
        message: `Indeks ${i}: arr[${i}] = ${data[i]} != ${target}. Lanjut memeriksa indeks berikutnya.`,
      });
      eliminated.push(i);
    }
    steps.push({
      low: 0,
      high: n - 1,
      probe: -1,
      eliminated,
      foundIndex: null,
      done: true,
      comparisons: n,
      message: `Seluruh ${n} elemen telah diperiksa. Target ${target} tidak ditemukan (return -1).`,
    });
    return steps;
  }

  if (algo === 'binary') {
    let low = 0;
    let high = n - 1;
    let comp = 0;
    const eliminatedSet = new Set<number>();

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      comp++;
      const formulaText = `mid = (${low} + ${high}) / 2 = ${mid}`;
      if (data[mid] === target) {
        steps.push({
          low,
          high,
          probe: mid,
          eliminated: Array.from(eliminatedSet),
          foundIndex: mid,
          done: true,
          comparisons: comp,
          formulaText,
          message: `Bandingkan arr[${mid}] = ${data[mid]} dengan ${target}. Cocok! Target ditemukan di indeks ${mid}.`,
        });
        return steps;
      }

      if (data[mid] < target) {
        steps.push({
          low,
          high,
          probe: mid,
          eliminated: Array.from(eliminatedSet),
          foundIndex: null,
          done: false,
          comparisons: comp,
          formulaText,
          message: `arr[${mid}] = ${data[mid]} < ${target}. Buang separuh kiri (0..${mid}), geser low = ${mid + 1}.`,
        });
        for (let k = low; k <= mid; k++) eliminatedSet.add(k);
        low = mid + 1;
      } else {
        steps.push({
          low,
          high,
          probe: mid,
          eliminated: Array.from(eliminatedSet),
          foundIndex: null,
          done: false,
          comparisons: comp,
          formulaText,
          message: `arr[${mid}] = ${data[mid]} > ${target}. Buang separuh kanan (${mid}..${high}), geser high = ${mid - 1}.`,
        });
        for (let k = mid; k <= high; k++) eliminatedSet.add(k);
        high = mid - 1;
      }
    }

    steps.push({
      low,
      high,
      probe: -1,
      eliminated: Array.from({ length: n }, (_, idx) => idx),
      foundIndex: null,
      done: true,
      comparisons: comp,
      message: `Ruang pencarian kosong (low > high). Target ${target} tidak ditemukan (return -1).`,
    });
    return steps;
  }

  // Interpolation Search
  let low = 0;
  let high = n - 1;
  let comp = 0;
  const eliminatedSet = new Set<number>();

  while (low <= high && target >= data[low] && target <= data[high]) {
    comp++;
    if (low === high) {
      const formulaText = `low == high == ${low}`;
      if (data[low] === target) {
        steps.push({
          low,
          high,
          probe: low,
          eliminated: Array.from(eliminatedSet),
          foundIndex: low,
          done: true,
          comparisons: comp,
          formulaText,
          message: `Hanya tersisa indeks ${low}: arr[${low}] = ${data[low]} == ${target}. Target ditemukan!`,
        });
        return steps;
      }
      break;
    }

    const denom = data[high] - data[low];
    const pos =
      denom === 0
        ? low
        : low + Math.floor(((target - data[low]) * (high - low)) / denom);
    const clampedPos = Math.max(low, Math.min(high, pos));
    const formulaText = `pos = ${low} + ((${target} - ${data[low]}) * (${high} - ${low})) / (${data[high]} - ${data[low]}) = ${clampedPos}`;

    if (data[clampedPos] === target) {
      steps.push({
        low,
        high,
        probe: clampedPos,
        eliminated: Array.from(eliminatedSet),
        foundIndex: clampedPos,
        done: true,
        comparisons: comp,
        formulaText,
        message: `Probe di indeks ${clampedPos}: arr[${clampedPos}] = ${data[clampedPos]} == ${target}. Tepat sasaran!`,
      });
      return steps;
    }

    if (data[clampedPos] < target) {
      steps.push({
        low,
        high,
        probe: clampedPos,
        eliminated: Array.from(eliminatedSet),
        foundIndex: null,
        done: false,
        comparisons: comp,
        formulaText,
        message: `Probe indeks ${clampedPos} (nilai ${data[clampedPos]}) < ${target}. Naikkan batas bawah low = ${clampedPos + 1}.`,
      });
      for (let k = low; k <= clampedPos; k++) eliminatedSet.add(k);
      low = clampedPos + 1;
    } else {
      steps.push({
        low,
        high,
        probe: clampedPos,
        eliminated: Array.from(eliminatedSet),
        foundIndex: null,
        done: false,
        comparisons: comp,
        formulaText,
        message: `Probe indeks ${clampedPos} (nilai ${data[clampedPos]}) > ${target}. Turunkan batas atas high = ${clampedPos - 1}.`,
      });
      for (let k = clampedPos; k <= high; k++) eliminatedSet.add(k);
      high = clampedPos - 1;
    }
  }

  steps.push({
    low,
    high,
    probe: -1,
    eliminated: Array.from({ length: n }, (_, idx) => idx),
    foundIndex: null,
    done: true,
    comparisons: comp,
    message: `Target ${target} berada di luar rentang [${data[low] ?? '-'}..${data[high] ?? '-'}] atau tidak ada di array (return -1).`,
  });
  return steps;
}

export default function SearchSimulator({ onInteract }: SearchSimulatorProps) {
  const [algo, setAlgo] = useState<SearchAlgo>('interpolation');
  const [presetId, setPresetId] = useState<string>('uniform');
  const [targetInput, setTargetInput] = useState<string>('120');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const preset = useMemo(
    () => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0],
    [presetId]
  );

  const targetNum = useMemo(() => {
    const parsed = Number(targetInput);
    return Number.isFinite(parsed) ? parsed : preset.defaultTarget;
  }, [targetInput, preset.defaultTarget]);

  const effectiveData = useMemo(() => {
    if (algo !== 'linear' && !preset.sorted) {
      return [...preset.data].sort((a, b) => a - b);
    }
    return preset.data;
  }, [algo, preset]);

  const steps = useMemo(
    () => buildSteps(effectiveData, targetNum, algo),
    [effectiveData, targetNum, algo]
  );

  const currentStep = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, steps.length]);

  const handleSelectAlgo = (next: SearchAlgo) => {
    setAlgo(next);
    setStepIdx(0);
    setIsPlaying(false);
    onInteract();
  };

  const handleSelectPreset = (nextPreset: SearchPreset) => {
    setPresetId(nextPreset.id);
    setTargetInput(String(nextPreset.defaultTarget));
    setAlgo(nextPreset.recommendedAlgo);
    setStepIdx(0);
    setIsPlaying(false);
    onInteract();
  };

  const handleTargetChange = (value: string) => {
    setTargetInput(value);
    setStepIdx(0);
    setIsPlaying(false);
    onInteract();
  };

  const handleStepForward = () => {
    setIsPlaying(false);
    setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    onInteract();
  };

  const handleTogglePlay = () => {
    if (stepIdx >= steps.length - 1) {
      setStepIdx(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
    onInteract();
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
    onInteract();
  };

  const eliminatedSet = new Set(currentStep.eliminated);

  return (
    <div className="space-y-5">
      {/* Algorithm Switcher & Preset Row */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex rounded-xl border border-app-border bg-app-elevated p-1">
          {(
            [
              { id: 'linear', label: 'Linear Search' },
              { id: 'binary', label: 'Binary Search' },
              { id: 'interpolation', label: 'Interpolation Search' },
            ] as { id: SearchAlgo; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectAlgo(item.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                algo === item.id
                  ? 'bg-app-primary text-white shadow-sm'
                  : 'text-app-body hover:text-app-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 rounded-xl border border-app-border bg-app-surface px-3 py-1.5 text-xs font-medium text-app-body">
            <Search className="h-3.5 w-3.5 text-app-brand" />
            <span>Target:</span>
            <input
              type="number"
              value={targetInput}
              onChange={(e) => handleTargetChange(e.target.value)}
              className="w-20 rounded-md border border-app-border bg-app-elevated px-2 py-1 font-mono text-xs font-semibold text-app-ink tabular-nums focus:border-app-brand focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#1E40AF]"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Jeda' : stepIdx >= steps.length - 1 ? 'Putar Ulang' : 'Jalankan'}
          </button>
          <button
            type="button"
            onClick={handleStepForward}
            disabled={stepIdx >= steps.length - 1}
            className="inline-flex items-center gap-1.5 rounded-xl border border-app-border bg-app-surface px-3 py-2 text-xs font-semibold text-app-body whitespace-nowrap hover:bg-app-hover disabled:opacity-40"
          >
            <SkipForward className="h-3.5 w-3.5" />
            Langkah
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-app-border bg-app-surface px-3 py-2 text-xs font-semibold text-app-body whitespace-nowrap hover:bg-app-hover"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-app-muted">Dataset Preset:</span>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => handleSelectPreset(p)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
              presetId === p.id
                ? 'border-app-brand bg-app-elevated text-app-brand'
                : 'border-app-border bg-app-surface text-app-body hover:bg-app-hover'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {!preset.sorted && algo !== 'linear' && (
        <div className="rounded-xl border border-app-accent/45 bg-app-accent-soft px-4 py-2.5 text-xs text-app-accent">
          Dataset preset asli bersifat acak. Karena <strong>{algo === 'binary' ? 'Binary Search' : 'Interpolation Search'}</strong> mewajibkan array terurut, simulator otomatis mengurutkan array secara menaik terlebih dahulu.
        </div>
      )}

      {/* Array Visualization */}
      <div className="rounded-2xl border border-app-border bg-app-elevated p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-app-body">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-app-ink">
              Langkah <span className="tabular-nums">{stepIdx + 1}</span> / <span className="tabular-nums">{steps.length}</span>
            </span>
            <span className="text-slate-300">·</span>
            <span>
              Total Perbandingan:{' '}
              <strong className="font-mono text-app-brand tabular-nums">{currentStep.comparisons}</strong>
            </span>
            {algo !== 'linear' && (
              <>
                <span className="text-slate-300">·</span>
                <span className="font-mono tabular-nums">
                  low={currentStep.low}, high={currentStep.high}
                </span>
              </>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-app-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#1D4ED8]" /> Probe / Mid
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" /> Ditemukan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-slate-200" /> Dieliminasi
            </span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {effectiveData.map((val, idx) => {
            const isFound = currentStep.foundIndex === idx;
            const isProbe = currentStep.probe === idx;
            const isEliminated = eliminatedSet.has(idx) && !isFound;
            const isLow = algo !== 'linear' && currentStep.low === idx && !currentStep.done;
            const isHigh = algo !== 'linear' && currentStep.high === idx && !currentStep.done;

            let cardStyle = 'border-app-border bg-app-surface text-app-ink';
            if (isFound) {
              cardStyle = 'border-emerald-600 bg-emerald-600 text-white shadow-sm';
            } else if (isProbe) {
              cardStyle = 'border-app-brand bg-[#1D4ED8] text-white shadow-sm';
            } else if (isEliminated) {
              cardStyle = 'border-app-border bg-slate-200/70 text-slate-400 line-through';
            }

            return (
              <div key={idx} className="flex flex-col items-center">
                <div
                  className={`flex w-full flex-col items-center justify-center rounded-xl border py-2.5 transition-all ${cardStyle}`}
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
                <div className="mt-1 flex min-h-4 items-center gap-1 font-mono text-[10px] font-bold">
                  {isLow && <span className="text-app-brand">L</span>}
                  {isProbe && <span className="text-app-accent">{algo === 'interpolation' ? 'POS' : algo === 'binary' ? 'MID' : 'i'}</span>}
                  {isHigh && <span className="text-rose-600">H</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Formula Box & Narration */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-app-border bg-app-surface p-3.5">
          <div className="text-xs font-semibold text-app-muted">Status Langkah Saat Ini</div>
          <p className="mt-1 text-sm font-medium text-app-ink">{currentStep.message}</p>
        </div>
        <div className="rounded-xl border border-app-border bg-slate-900 p-3.5 text-slate-100">
          <div className="text-xs font-semibold text-slate-400">
            {algo === 'interpolation'
              ? 'Substitusi Rumus Interpolasi'
              : algo === 'binary'
              ? 'Perhitungan Titik Tengah'
              : 'Aturan Pencarian Sekuensial'}
          </div>
          <code className="mt-1 block font-mono text-xs text-amber-300">
            {currentStep.formulaText ??
              (algo === 'linear'
                ? `Cek berurutan arr[0] .. arr[${effectiveData.length - 1}] sampai arr[i] == ${targetNum}`
                : 'Pencarian selesai.')}
          </code>
        </div>
      </div>
    </div>
  );
}
