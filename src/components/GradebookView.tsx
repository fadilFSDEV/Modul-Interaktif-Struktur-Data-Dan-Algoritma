import { useState } from 'react';
import { Award, CheckCircle2, Cpu, Layers, RotateCcw, Trash2 } from 'lucide-react';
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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-[#1D4ED8]">
            Evaluasi &amp; Transkrip Praktikum
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Rekap Nilai Dua Laboratorium
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Bobot penilaian per modul: Materi (10%) · Simulasi (15%) · Codelab (20%) · Tantangan Coding (15%) · Kuis (40%).
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-slate-100 p-1 self-start">
          <button
            type="button"
            onClick={() => {
              setSelectedLabId('struktur-data');
              setConfirmReset(false);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedLabId === 'struktur-data'
                ? 'bg-[#1E3A5F] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Lab Struktur Data
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedLabId('algoritma');
              setConfirmReset(false);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedLabId === 'algoritma'
                ? 'bg-[#1E3A5F] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            Lab Algoritma Pemrograman
          </button>
        </div>
      </div>

      {/* Combined Two-Lab Overview Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
              className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                isCurrent
                  ? 'border-[#1E3A5F] bg-white shadow-sm'
                  : 'border-[#E2E8F0] bg-white/80 hover:border-[#94A3B8]'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[#475569]">{meta.projectSeries}</div>
                  <div className="mt-0.5 text-lg font-extrabold text-[#0F172A]">{meta.name}</div>
                  <div className="mt-1 text-xs text-[#64748B]">{meta.scaleTitle}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="inline-flex h-12 min-w-14 items-center justify-center rounded-xl bg-[#1E3A5F] px-3 font-mono text-lg font-extrabold text-[#F59E0B]">
                    {grade.letter}
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold text-[#334155] tabular-nums">
                    Rata-rata {avg}/100 · {grade.label}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed 6-Module Table */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-[#E2E8F0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">
              Rincian Nilai · {LAB_META[selectedLabId].name}
            </h2>
            <p className="text-xs text-[#475569] tabular-nums">
              Rata-rata Kumulatif: <strong>{selectedAvg}/100</strong> ({selectedGrade.letter} —{' '}
              {selectedGrade.label})
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progres Lab Ini
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs">
              <span className="font-semibold text-rose-900">
                Hapus progres {LAB_META[selectedLabId].shortName}?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetLab(selectedLabId);
                  setConfirmReset(false);
                }}
                className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2.5 py-1 font-semibold text-white hover:bg-rose-700 cursor-pointer"
              >
                <Trash2 className="h-3 w-3" /> Ya, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]">
              <tr>
                <th className="px-4 py-3 font-semibold">Modul</th>
                <th className="px-3 py-3 font-semibold text-center">Materi (10)</th>
                <th className="px-3 py-3 font-semibold text-center">Simulasi (15)</th>
                <th className="px-3 py-3 font-semibold text-center">Codelab (20)</th>
                <th className="px-3 py-3 font-semibold text-center">Tantangan (15)</th>
                <th className="px-3 py-3 font-semibold text-center">Kuis (40)</th>
                <th className="px-4 py-3 font-semibold text-right">Total &amp; Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {modules.map((mod) => {
                const lessonPts = labProg.lessonRead[mod.id] ? 10 : 0;
                const simPts = labProg.simulatorExplored[mod.id] ? 15 : 0;
                const codelabPts = Math.round((labProg.codelab[mod.id].score / 100) * 20);
                const challengePts = Math.round((labProg.challenge[mod.id].score / 100) * 15);
                const quizPts = Math.round((labProg.quiz[mod.id].bestScore / 100) * 40);
                const total = calculateModuleScore(labProg, mod.id);
                const g = getGradeInfo(total, selectedLabId);

                return (
                  <tr key={mod.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenModule(selectedLabId, mod.id, 'lesson')}
                        className="text-left group cursor-pointer"
                      >
                        <div className="text-[11px] font-semibold text-[#1D4ED8]">
                          Modul {mod.id}
                        </div>
                        <div className="font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                          {mod.shortTitle}
                        </div>
                      </button>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      {lessonPts > 0 ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" /> 10
                        </span>
                      ) : (
                        <span className="text-slate-400">0</span>
                      )}
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      {simPts > 0 ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" /> 15
                        </span>
                      ) : (
                        <span className="text-slate-400">0</span>
                      )}
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={codelabPts > 0 ? 'font-semibold text-[#0F172A]' : 'text-slate-400'}>
                        {codelabPts}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={challengePts > 0 ? 'font-semibold text-[#0F172A]' : 'text-slate-400'}>
                        {challengePts}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-center font-mono tabular-nums">
                      <span className={quizPts > 0 ? 'font-semibold text-[#0F172A]' : 'text-slate-400'}>
                        {quizPts}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums">
                      <span className="font-bold text-[#0F172A]">{total}</span>
                      <span className="mx-1.5 text-slate-300">·</span>
                      <span className="font-extrabold text-[#1E3A5F]">{g.letter}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Official Grading Scale Reference */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
          <Award className="h-4 w-4 text-[#D97706]" />
          <span>{LAB_META[selectedLabId].scaleTitle}</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {scaleRows.map((row) => (
            <div
              key={row.letter}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-center"
            >
              <div className="font-mono text-lg font-extrabold text-[#1E3A5F]">{row.letter}</div>
              <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#475569] tabular-nums">
                {row.range}
              </div>
              <div className="mt-1 text-xs font-medium text-[#334155]">{row.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
