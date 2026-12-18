import { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import type { LabId, ModuleId, ProgressState, WorkspaceTab } from '../types';
import { getModulesByLab } from '../data/curriculum';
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
    const total = MODULE_IDS.reduce((sum, id) => sum + calculateModuleScore(lp, id), 0);
    return Math.round(total / MODULE_IDS.length);
  };

  const selectedAvg = computeAverage(selectedLabId);
  const selectedGrade = getGradeInfo(selectedAvg, selectedLabId);

  return (
    <div className="space-y-10">
      {/* Editorial Transcript Masthead */}
      <header className="space-y-3">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
          Transkrip Nilai Praktikum
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[#4B5563]">
          Rekap pencapaian otomatis dari dua mata praktikum. Komposisi bobot tiap modul: Materi{' '}
          <span className="font-mono text-[#111827]">10%</span> · Simulasi{' '}
          <span className="font-mono text-[#111827]">15%</span> · Codelab{' '}
          <span className="font-mono text-[#111827]">20%</span> · Tantangan Coding{' '}
          <span className="font-mono text-[#111827]">15%</span> · Kuis{' '}
          <span className="font-mono text-[#111827]">40%</span>.
        </p>
      </header>

      {/* Two-Lab Architectural Summary Strip */}
      <section aria-label="Ringkasan dua laboratorium">
        <div className="grid grid-cols-1 border-y border-[#E5E7EB] bg-[#F7F8FA] divide-y divide-[#E5E7EB] md:grid-cols-2 md:divide-y-0 md:divide-x">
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
                className={`relative px-6 py-5 text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-white border-t-2 border-t-[#0F2942]'
                    : 'bg-[#F7F8FA] hover:bg-white/70'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-mono text-[11px] text-[#6B7280]">
                      {meta.projectSeries}
                    </div>
                    <div className="font-display text-xl font-semibold text-[#111827]">
                      {meta.name}
                    </div>
                    <div className="text-xs text-[#6B7280]">{meta.scaleTitle}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-3xl font-bold tracking-tight text-[#0F2942] tabular-nums">
                      {grade.letter}
                    </div>
                    <div className="mt-1 font-mono text-xs text-[#4B5563] tabular-nums">
                      {avg}/100 · {grade.label}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Detailed 6-Module Academic Transcript Table */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#111827]">
              Rincian Per Modul — {LAB_META[selectedLabId].name}
            </h2>
            <p className="mt-0.5 font-mono text-xs text-[#4B5563] tabular-nums">
              Rata-rata Kumulatif: <strong className="text-[#111827]">{selectedAvg}/100</strong> (
              {selectedGrade.letter} — {selectedGrade.label})
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 self-start rounded-md border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-medium text-[#4B5563] hover:border-[#B91C1C] hover:text-[#B91C1C] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progres Lab Ini
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 border-y border-[#E5E7EB] bg-[#F7F8FA] px-3 py-1.5 text-xs">
              <span className="font-medium text-[#111827]">
                Hapus progres {LAB_META[selectedLabId].shortName}?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetLab(selectedLabId);
                  setConfirmReset(false);
                }}
                className="rounded-md bg-[#B91C1C] px-2.5 py-1 font-semibold text-white hover:bg-red-800 cursor-pointer"
              >
                Ya, Hapus
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-md border border-[#D1D5DB] bg-white px-2.5 py-1 font-medium text-[#374151] hover:text-[#111827] cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto border-t-2 border-b-2 border-[#111827]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-[#E5E7EB] bg-[#F7F8FA] text-[#374151]">
              <tr>
                <th className="px-4 py-3 font-semibold">Modul</th>
                <th className="px-3 py-3 font-semibold text-center tabular-nums">Materi (10)</th>
                <th className="px-3 py-3 font-semibold text-center tabular-nums">Simulasi (15)</th>
                <th className="px-3 py-3 font-semibold text-center tabular-nums">Codelab (20)</th>
                <th className="px-3 py-3 font-semibold text-center tabular-nums">Tantangan (15)</th>
                <th className="px-3 py-3 font-semibold text-center tabular-nums">Kuis (40)</th>
                <th className="px-4 py-3 font-semibold text-right tabular-nums">Total &amp; Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {modules.map((mod) => {
                const lessonPts = labProg.lessonRead[mod.id] ? 10 : 0;
                const simPts = labProg.simulatorExplored[mod.id] ? 15 : 0;
                const codelabPts = Math.round((labProg.codelab[mod.id].score / 100) * 20);
                const challengePts = Math.round((labProg.challenge[mod.id].score / 100) * 15);
                const quizPts = Math.round((labProg.quiz[mod.id].bestScore / 100) * 40);
                const total = calculateModuleScore(labProg, mod.id);
                const g = getGradeInfo(total, selectedLabId);

                return (
                  <tr key={mod.id} className="hover:bg-[#F7F8FA]/80 transition-colors">
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenModule(selectedLabId, mod.id, 'lesson')}
                        className="group inline-flex items-baseline gap-2.5 text-left cursor-pointer"
                      >
                        <span className="font-mono text-xs font-semibold text-[#B45309] tabular-nums">
                          {String(mod.id).padStart(2, '0')}
                        </span>
                        <span className="font-semibold text-[#111827] group-hover:text-[#0F2942] group-hover:underline">
                          {mod.shortTitle}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={lessonPts > 0 ? 'font-semibold text-[#15803D]' : 'text-[#9CA3AF]'}>
                        {lessonPts}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={simPts > 0 ? 'font-semibold text-[#15803D]' : 'text-[#9CA3AF]'}>
                        {simPts}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={codelabPts > 0 ? 'font-semibold text-[#111827]' : 'text-[#9CA3AF]'}>
                        {codelabPts}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={challengePts > 0 ? 'font-semibold text-[#111827]' : 'text-[#9CA3AF]'}>
                        {challengePts}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={quizPts > 0 ? 'font-semibold text-[#111827]' : 'text-[#9CA3AF]'}>
                        {quizPts}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums">
                      <span className="font-semibold text-[#111827]">{total}</span>
                      <span className="mx-2 text-[#CBD5E1]">/</span>
                      <span className="font-bold text-[#0F2942]">{g.letter}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Official Grading Scale Reference Grid */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-[#111827]">
            Acuan Skala Penilaian — {LAB_META[selectedLabId].scaleTitle}
          </h2>
          <span className="font-mono text-xs text-[#6B7280]">Rentang 0–100</span>
        </div>

        <div className="grid grid-cols-2 border-t border-l border-[#E5E7EB] sm:grid-cols-4 lg:grid-cols-7">
          {scaleRows.map((row) => (
            <div
              key={row.letter}
              className="border-r border-b border-[#E5E7EB] bg-white px-3 py-3.5 text-center"
            >
              <div className="font-display text-lg font-bold text-[#0F2942]">{row.letter}</div>
              <div className="mt-0.5 font-mono text-[11px] text-[#6B7280] tabular-nums">
                {row.range}
              </div>
              <div className="mt-1 text-xs text-[#374151]">{row.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
