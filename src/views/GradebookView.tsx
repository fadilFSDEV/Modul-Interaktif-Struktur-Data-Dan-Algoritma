import { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { getModulesByLab } from '../data/curriculum';
import type { LabId, ModuleId, ProgressState, WorkspaceTab } from '../types';
import {
  calculateModuleScore,
  getGradeInfo,
  getScaleForLab,
  LAB_IDS,
  LAB_META,
  MODULE_IDS,
} from '../utils/grading';

interface GradebookViewProps {
  progress: ProgressState;
  initialLabId: LabId;
  onOpenModule: (labId: LabId, moduleId: ModuleId, tab?: WorkspaceTab) => void;
  onResetLab: (labId: LabId) => void;
}

export function GradebookView({
  progress,
  initialLabId,
  onOpenModule,
  onResetLab,
}: GradebookViewProps) {
  const [selectedLabId, setSelectedLabId] = useState<LabId>(initialLabId);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  const labProg = progress.labs[selectedLabId];
  const modules = getModulesByLab(selectedLabId);
  const scaleRows = getScaleForLab(selectedLabId);

  const computeAverage = (labId: LabId) => {
    const lp = progress.labs[labId];
    const total = MODULE_IDS.reduce<number>(
      (sum, id) => sum + calculateModuleScore(lp, id),
      0
    );
    return Math.round(total / MODULE_IDS.length);
  };

  const selectedAvg = computeAverage(selectedLabId);
  const selectedGrade = getGradeInfo(selectedAvg, selectedLabId);

  return (
    <div className="space-y-10">
      <header className="space-y-2.5">
        <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
          Rekapitulasi Evaluasi Praktikum
        </p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-app-ink sm:text-4xl">
          Transkrip Nilai Praktikum
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-app-body">
          Rekap pencapaian otomatis dari dua mata praktikum. Komposisi bobot tiap modul: Materi{' '}
          <span className="font-mono text-app-brand">10%</span> · Simulasi{' '}
          <span className="font-mono text-app-brand">15%</span> · Codelab{' '}
          <span className="font-mono text-app-brand">20%</span> · Tantangan Demo{' '}
          <span className="font-mono text-app-brand">15%</span> · Kuis{' '}
          <span className="font-mono text-app-brand">40%</span>.
        </p>
      </header>

      <section aria-label="Ringkasan dua laboratorium" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {LAB_IDS.map((labId) => {
          const avg = computeAverage(labId);
          const grade = getGradeInfo(avg, labId);
          const meta = LAB_META[labId];
          const isCurrent = selectedLabId === labId;

          return (
            <button
              key={labId}
              type="button"
              onClick={() => {
                setSelectedLabId(labId);
                setConfirmReset(false);
              }}
              className={`app-card-shadow rounded-2xl border p-6 text-left transition-all cursor-pointer ${
                isCurrent
                  ? 'border-app-brand bg-app-surface ring-1 ring-app-brand/30'
                  : 'border-app-border bg-app-surface/75 hover:border-app-border-strong'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-mono text-[11px] text-app-accent">{meta.projectSeries}</div>
                  <div className="font-serif text-xl font-semibold text-app-ink">{meta.name}</div>
                  <div className="text-xs text-app-muted">{meta.scaleTitle}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-serif text-3xl font-bold tracking-tight text-app-brand tabular-nums">
                    {grade.letter}
                  </div>
                  <div className="mt-1 font-mono text-xs text-app-body tabular-nums">
                    {avg}/100 · {grade.label}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-app-ink">
              Rincian Per Modul — {LAB_META[selectedLabId].name}
            </h2>
            <p className="mt-0.5 font-mono text-xs text-app-body tabular-nums">
              Rata-rata Kumulatif: <strong className="text-app-brand">{selectedAvg}/100</strong> (
              {selectedGrade.letter} — {selectedGrade.label})
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-app-danger-border bg-app-danger-soft px-3 py-1.5 text-xs font-medium text-app-danger hover:brightness-110 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progres Lab Ini
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-app-border bg-app-elevated px-3 py-1.5 text-xs">
              <span className="font-medium text-app-ink">
                Hapus progres {LAB_META[selectedLabId].shortName}?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetLab(selectedLabId);
                  setConfirmReset(false);
                }}
                className="rounded-md bg-[#BE123C] px-2.5 py-1 font-semibold text-white cursor-pointer"
              >
                Ya, Hapus
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-md border border-app-border-strong bg-app-surface px-2.5 py-1 font-medium text-app-body cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>

        <div className="app-card-shadow overflow-x-auto rounded-xl border border-app-border bg-app-surface">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-app-border-strong bg-app-elevated font-mono text-app-ink">
              <tr>
                <th className="px-4 py-3.5 font-semibold">Modul</th>
                <th className="px-3 py-3.5 font-semibold text-center tabular-nums">Materi (10)</th>
                <th className="px-3 py-3.5 font-semibold text-center tabular-nums">Simulasi (15)</th>
                <th className="px-3 py-3.5 font-semibold text-center tabular-nums">Codelab (20)</th>
                <th className="px-3 py-3.5 font-semibold text-center tabular-nums">Demo (15)</th>
                <th className="px-3 py-3.5 font-semibold text-center tabular-nums">Kuis (40)</th>
                <th className="px-4 py-3.5 font-semibold text-right tabular-nums">Total &amp; Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-border">
              {modules.map((mod) => {
                const lessonPts = labProg.lessonRead[mod.id] ? 10 : 0;
                const simPts = labProg.simulatorExplored[mod.id] ? 15 : 0;
                const codelabPts = Math.round((labProg.codelab[mod.id].score / 100) * 20);
                const challengePts = Math.round((labProg.challenge[mod.id].score / 100) * 15);
                const quizPts = Math.round((labProg.quiz[mod.id].bestScore / 100) * 40);
                const total = calculateModuleScore(labProg, mod.id);
                const g = getGradeInfo(total, selectedLabId);

                return (
                  <tr key={mod.id} className="hover:bg-app-elevated/60 transition-colors">
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenModule(selectedLabId, mod.id, 'lesson')}
                        className="group inline-flex items-baseline gap-2.5 text-left cursor-pointer"
                      >
                        <span className="font-mono text-xs font-semibold text-app-accent tabular-nums">
                          {String(mod.id).padStart(2, '0')}
                        </span>
                        <span className="font-semibold text-app-ink group-hover:text-app-brand group-hover:underline">
                          {mod.shortTitle}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-app-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={lessonPts > 0 ? 'font-semibold text-app-success' : 'text-app-muted'}>
                        {lessonPts}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={simPts > 0 ? 'font-semibold text-app-success' : 'text-app-muted'}>
                        {simPts}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={codelabPts > 0 ? 'font-semibold text-app-ink' : 'text-app-muted'}>
                        {codelabPts}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={challengePts > 0 ? 'font-semibold text-app-ink' : 'text-app-muted'}>
                        {challengePts}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={quizPts > 0 ? 'font-semibold text-app-ink' : 'text-app-muted'}>
                        {quizPts}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums">
                      <span className="font-semibold text-app-ink">{total}</span>
                      <span className="mx-2 text-app-border-strong">/</span>
                      <span className="font-bold text-app-brand">{g.letter}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-serif text-lg font-semibold text-app-ink">
            Acuan Skala Penilaian — {LAB_META[selectedLabId].scaleTitle}
          </h2>
          <span className="font-mono text-xs text-app-muted">Rentang 0–100</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {scaleRows.map((row) => (
            <div
              key={row.letter}
              className="rounded-xl border border-app-border bg-app-surface px-3 py-3.5 text-center"
            >
              <div className="font-serif text-lg font-bold text-app-brand">{row.letter}</div>
              <div className="mt-0.5 font-mono text-[11px] text-app-muted tabular-nums">
                {row.range}
              </div>
              <div className="mt-1 text-xs text-app-body">{row.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
