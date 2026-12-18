import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Cpu,
  FlaskConical,
  Layers,
} from 'lucide-react';
import type { LabId, ModuleId, ProgressState, WorkspaceTab } from '../types';
import { getModulesByLab } from '../data/curriculum';
import {
  calculateModuleScore,
  countModuleMilestones,
  getGradeInfo,
  LAB_IDS,
  LAB_META,
  MODULE_IDS,
} from '../utils/grading';

interface HomeViewProps {
  progress: ProgressState;
  selectedLabId: LabId;
  onSelectLabFilter: (labId: LabId) => void;
  onOpenModule: (labId: LabId, moduleId: ModuleId, tab?: WorkspaceTab) => void;
  onOpenGradebook: () => void;
}

export function HomeView({
  progress,
  selectedLabId,
  onSelectLabFilter,
  onOpenModule,
  onOpenGradebook,
}: HomeViewProps) {
  const modules = getModulesByLab(selectedLabId);
  const activeLabProgress = progress.labs[selectedLabId];

  const getLabSummary = (labId: LabId) => {
    const labProg = progress.labs[labId];
    const totalScore = MODULE_IDS.reduce((sum, id) => sum + calculateModuleScore(labProg, id), 0);
    const avgScore = Math.round(totalScore / MODULE_IDS.length);
    const totalMilestones = MODULE_IDS.reduce(
      (sum, id) => sum + countModuleMilestones(labProg, id),
      0
    );
    const maxMilestones = MODULE_IDS.length * 3;
    const pct = Math.round((totalMilestones / maxMilestones) * 100);
    const grade = getGradeInfo(avgScore, labId);
    return { avgScore, totalMilestones, maxMilestones, pct, grade };
  };

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:p-10">
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-semibold tracking-wide text-[#1D4ED8] uppercase">
            Portal Praktikum Interaktif · Laboratorium Informatika
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Belajar Materi, Uji Simulasi Langsung, Lalu Taklukkan Codelab &amp; Kuis
          </h1>
          <p className="text-base leading-relaxed text-[#475569]">
            Dua jalur praktikum terpisah dengan materi lengkap berbahasa Indonesia, simulator visual di tengah bacaan, latihan kode Java berpemeriksa otomatis, tantangan proyek, dan kuis evaluasi sesuai skala nilai resmi masing-masing lab.
          </p>
        </div>

        {/* Learning Flow Strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-6 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#0F172A]">1. Materi &amp; Simulasi</div>
              <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                Baca penjelasan konsep, analogi, lalu eksperimen langsung dengan simulator di tengah materi.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#D97706]">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#0F172A]">2. Codelab &amp; Tantangan</div>
              <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                Lengkapi potongan kode Java dan selesaikan tantangan proyek dengan rubrik pengecekan otomatis.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <ClipboardCheck className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#0F172A]">3. Kuis &amp; Rekap Nilai</div>
              <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                Uji pemahaman dengan soal analisis dan pembahasan lengkap. Semua progres tersimpan otomatis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two Distinct Lab Track Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
              Pilih Jalur Laboratorium
            </h2>
            <p className="text-sm text-[#475569]">
              Setiap laboratorium memiliki 6 modul terstruktur, seri proyek, dan skala penilaian tersendiri.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenGradebook}
            className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
          >
            Lihat Rekap Nilai Gabungan →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {LAB_IDS.map((labId) => {
            const meta = LAB_META[labId];
            const summary = getLabSummary(labId);
            const isSelected = selectedLabId === labId;
            const Icon = labId === 'struktur-data' ? Layers : Cpu;
            const lastMod = progress.labs[labId].lastVisitedModuleId;

            return (
              <div
                key={labId}
                className={`rounded-2xl border bg-white p-6 transition-all flex flex-col justify-between gap-5 ${
                  isSelected
                    ? 'border-[#1E3A5F] shadow-sm'
                    : 'border-[#E2E8F0] hover:border-[#94A3B8]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          labId === 'struktur-data'
                            ? 'bg-[#1E3A5F] text-white'
                            : 'bg-[#1D4ED8] text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-[#0F172A]">{meta.name}</h3>
                        <div className="text-xs font-medium text-[#475569]">
                          {meta.accentLabel} · {meta.projectSeries}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-mono text-lg font-extrabold text-[#1E3A5F] tabular-nums">
                        {summary.grade.letter}
                      </div>
                      <div className="text-[11px] font-medium text-[#475569] tabular-nums">
                        Rata-rata {summary.avgScore}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#475569]">{meta.description}</p>

                  <div className="text-xs text-[#64748B]">{meta.scaleTitle}</div>

                  {/* Progress bar */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#475569]">Progres Penyelesaian</span>
                      <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                        {summary.totalMilestones}/{summary.maxMilestones} tahap ({summary.pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all ${
                          labId === 'struktur-data' ? 'bg-[#1E3A5F]' : 'bg-[#1D4ED8]'
                        }`}
                        style={{ width: `${summary.pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenModule(labId, lastMod, 'lesson')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1E3A5F] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#162C49] cursor-pointer"
                  >
                    Buka {meta.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectLabFilter(labId)}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]'
                        : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50'
                    }`}
                  >
                    {isSelected ? 'Sedang Ditampilkan' : 'Lihat Daftar 6 Modul'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curriculum Grid for Selected Lab */}
      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
              Daftar Modul · {LAB_META[selectedLabId].name}
            </h2>
            <p className="text-sm text-[#475569]">{LAB_META[selectedLabId].tagline}</p>
          </div>

          <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-slate-100 p-1 self-start">
            <button
              type="button"
              onClick={() => onSelectLabFilter('struktur-data')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedLabId === 'struktur-data'
                  ? 'bg-[#1E3A5F] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Lab Struktur Data (6 Modul)
            </button>
            <button
              type="button"
              onClick={() => onSelectLabFilter('algoritma')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedLabId === 'algoritma'
                  ? 'bg-[#1E3A5F] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Lab Algoritma Pemrograman (6 Modul)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => {
            const modScore = calculateModuleScore(activeLabProgress, mod.id);
            const grade = getGradeInfo(modScore, selectedLabId);
            const lessonDone =
              activeLabProgress.lessonRead[mod.id] || activeLabProgress.simulatorExplored[mod.id];
            const practiceDone =
              activeLabProgress.codelab[mod.id].passed ||
              activeLabProgress.challenge[mod.id].passed;
            const quizDone = activeLabProgress.quiz[mod.id].completed;

            return (
              <div
                key={`${selectedLabId}-${mod.id}`}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 hover:border-[#94A3B8] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#1D4ED8]">Modul {mod.id}</span>
                    <span className="font-mono font-semibold text-[#1E3A5F] tabular-nums">
                      {modScore}/100 · {grade.letter}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">{mod.shortTitle}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] line-clamp-2">
                      {mod.subtitle}
                    </p>
                  </div>

                  {/* 3 Milestones Row */}
                  <div className="space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[#475569]">
                        <FlaskConical className="h-3.5 w-3.5 text-[#1D4ED8]" />
                        Materi &amp; Simulasi
                      </span>
                      <span
                        className={`font-semibold ${
                          lessonDone ? 'text-emerald-700' : 'text-slate-400'
                        }`}
                      >
                        {lessonDone ? 'Selesai' : 'Belum'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[#475569]">
                        <Code2 className="h-3.5 w-3.5 text-[#D97706]" />
                        Codelab &amp; Tantangan
                      </span>
                      <span
                        className={`font-semibold ${
                          practiceDone ? 'text-emerald-700' : 'text-slate-400'
                        }`}
                      >
                        {practiceDone ? 'Lulus' : 'Belum'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[#475569]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        Kuis Evaluasi
                      </span>
                      <span
                        className={`font-semibold tabular-nums ${
                          quizDone ? 'text-emerald-700' : 'text-slate-400'
                        }`}
                      >
                        {quizDone ? `${activeLabProgress.quiz[mod.id].bestScore}/100` : 'Belum'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenModule(selectedLabId, mod.id, 'lesson')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1E3A5F] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#162C49] cursor-pointer"
                  >
                    Mulai Belajar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModule(selectedLabId, mod.id, 'codelab')}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#334155] whitespace-nowrap hover:bg-white cursor-pointer"
                  >
                    Coding
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModule(selectedLabId, mod.id, 'quiz')}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#334155] whitespace-nowrap hover:bg-white cursor-pointer"
                  >
                    Kuis
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
