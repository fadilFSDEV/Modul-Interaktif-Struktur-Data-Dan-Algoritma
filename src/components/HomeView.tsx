import { ArrowRight } from 'lucide-react';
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
    <div className="space-y-16">
      {/* Open-Canvas Academic Masthead (No Floating Card Box) */}
      <section className="grid grid-cols-1 gap-10 border-b border-[#E5E7EB] pb-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="text-xs font-medium text-[#6B7280]">
            Laboratorium Informatika · Kurikulum Praktikum Java 2026
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-[2.75rem] sm:leading-[1.12]">
            Modul Praktikum Struktur Data &amp; Algoritma Pemrograman
          </h1>

          <p className="max-w-2xl text-[15px] leading-7 text-[#4B5563]">
            Dua jalur praktikum terpisah dengan bahan ajar terstruktur berbahasa Indonesia. Setiap modul memadukan bacaan konsep, simulasi visual langsung di tengah materi, latihan kode Java, tantangan proyek, hingga evaluasi tertulis.
          </p>

          {/* Quiet Typographic 3-Step Flow (No Colored Icon Squares) */}
          <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-3 sm:gap-6 border-t border-[#E5E7EB]">
            <div>
              <div className="font-mono text-xs font-semibold text-[#B45309]">01</div>
              <div className="mt-1 text-sm font-semibold text-[#111827]">Materi &amp; Simulasi</div>
              <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                Baca penjelasan teori dan coba langsung simulator di sela-sela materi.
              </p>
            </div>
            <div>
              <div className="font-mono text-xs font-semibold text-[#B45309]">02</div>
              <div className="mt-1 text-sm font-semibold text-[#111827]">Codelab &amp; Tantangan</div>
              <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                Lengkapi kode Java dan selesaikan studi kasus proyek praktikum.
              </p>
            </div>
            <div>
              <div className="font-mono text-xs font-semibold text-[#B45309]">03</div>
              <div className="mt-1 text-sm font-semibold text-[#111827]">Kuis &amp; Penilaian</div>
              <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                Uji pemahaman lewat soal analisis sesuai skala nilai masing-masing lab.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Architectural Lab Ledger */}
        <div className="lg:col-span-5">
          <div className="border-t-2 border-[#0F2942] bg-[#F7F8FA]">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-3.5">
              <span className="text-xs font-semibold text-[#111827]">
                Jalur Praktikum Aktif
              </span>
              <button
                type="button"
                onClick={onOpenGradebook}
                className="text-xs font-medium text-[#0F2942] underline-offset-4 hover:underline cursor-pointer"
              >
                Rekap nilai
              </button>
            </div>

            <div className="divide-y divide-[#E5E7EB]">
              {LAB_IDS.map((labId, idx) => {
                const meta = LAB_META[labId];
                const summary = getLabSummary(labId);
                const isSelected = selectedLabId === labId;
                const lastMod = progress.labs[labId].lastVisitedModuleId;

                return (
                  <div
                    key={labId}
                    className={`p-5 transition-colors ${
                      isSelected ? 'bg-white' : 'bg-[#F7F8FA] hover:bg-white/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-mono text-[11px] text-[#6B7280]">
                          Jalur 0{idx + 1} · {meta.projectSeries}
                        </div>
                        <h2 className="mt-0.5 font-sans text-base font-semibold text-[#111827]">
                          {meta.name}
                        </h2>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono text-base font-semibold text-[#0F2942] tabular-nums">
                          {summary.grade.letter}
                        </div>
                        <div className="font-mono text-[11px] text-[#6B7280] tabular-nums">
                          {summary.avgScore}/100
                        </div>
                      </div>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                      {meta.description}
                    </p>

                    {/* Thin Architectural Progress Hairline */}
                    <div className="mt-3.5 space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-[#6B7280] tabular-nums">
                        <span>{meta.scaleTitle}</span>
                        <span className="font-mono text-[#111827]">
                          {summary.totalMilestones}/{summary.maxMilestones} ({summary.pct}%)
                        </span>
                      </div>
                      <div className="h-[3px] w-full bg-[#E5E7EB]">
                        <div
                          className="h-full bg-[#0F2942] transition-all"
                          style={{ width: `${summary.pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenModule(labId, lastMod, 'lesson')}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2942] px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap hover:bg-[#193B5C] transition-colors cursor-pointer"
                      >
                        Masuk ke Modul {lastMod}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectLabFilter(labId)}
                        className={`text-xs font-medium whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'text-[#B45309]'
                            : 'text-[#4B5563] hover:text-[#111827] underline-offset-4 hover:underline'
                        }`}
                      >
                        {isSelected ? 'Ditampilkan di bawah' : 'Lihat silabus'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Syllabus Index (Clean Tabbed Directory instead of 6 Identical AI Cards) */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 border-b border-[#E5E7EB] sm:flex-row sm:items-end sm:justify-between">
          <div className="pb-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111827]">
              Silabus &amp; Daftar Modul
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">{LAB_META[selectedLabId].tagline}</p>
          </div>

          <div className="flex items-center gap-6 -mb-px">
            <button
              type="button"
              onClick={() => onSelectLabFilter('struktur-data')}
              className={`border-b-2 pb-3.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedLabId === 'struktur-data'
                  ? 'border-[#0F2942] text-[#0F2942]'
                  : 'border-transparent text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Lab Struktur Data (6 Modul)
            </button>
            <button
              type="button"
              onClick={() => onSelectLabFilter('algoritma')}
              className={`border-b-2 pb-3.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedLabId === 'algoritma'
                  ? 'border-[#0F2942] text-[#0F2942]'
                  : 'border-transparent text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Lab Algoritma Pemrograman (6 Modul)
            </button>
          </div>
        </div>

        {/* Clean 6-Row Syllabus Ledger */}
        <div className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB]">
          {modules.map((mod) => {
            const modScore = calculateModuleScore(activeLabProgress, mod.id);
            const grade = getGradeInfo(modScore, selectedLabId);
            const lessonRead = activeLabProgress.lessonRead[mod.id];
            const simDone = activeLabProgress.simulatorExplored[mod.id];
            const codelabDone = activeLabProgress.codelab[mod.id].passed;
            const challengeDone = activeLabProgress.challenge[mod.id].passed;
            const quizDone = activeLabProgress.quiz[mod.id].completed;

            return (
              <div
                key={`${selectedLabId}-${mod.id}`}
                className="group grid grid-cols-1 gap-4 py-5 transition-colors hover:bg-[#F7F8FA]/80 sm:px-3 lg:grid-cols-12 lg:items-center"
              >
                {/* Chapter Number & Title */}
                <div className="flex items-start gap-4 lg:col-span-6">
                  <span className="font-mono text-sm font-semibold text-[#B45309] tabular-nums pt-0.5 shrink-0">
                    0{mod.id}
                  </span>
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenModule(selectedLabId, mod.id, 'lesson')}
                      className="text-left text-base font-semibold text-[#111827] group-hover:text-[#0F2942] transition-colors cursor-pointer"
                    >
                      {mod.shortTitle}
                    </button>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                      {mod.subtitle}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#6B7280]">
                      <span className={lessonRead ? 'text-[#047857] font-medium' : ''}>
                        Materi {lessonRead ? 'selesai' : 'belum'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className={simDone ? 'text-[#047857] font-medium' : ''}>
                        Simulasi {simDone ? 'dicoba' : 'belum'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className={codelabDone || challengeDone ? 'text-[#047857] font-medium' : ''}>
                        Coding {codelabDone && challengeDone ? 'tuntas' : codelabDone || challengeDone ? 'sebagian' : 'belum'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className={quizDone ? 'text-[#047857] font-medium tabular-nums' : ''}>
                        Kuis {quizDone ? `${activeLabProgress.quiz[mod.id].bestScore}` : 'belum'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Score Column */}
                <div className="flex items-center justify-between pl-8 lg:col-span-2 lg:justify-end lg:pl-0">
                  <div className="font-mono text-sm tabular-nums text-[#111827]">
                    <span className="font-semibold">{modScore}</span>
                    <span className="text-[#9CA3AF]">/100</span>
                    <span className="mx-2 text-[#D1D5DB]">/</span>
                    <span className="font-semibold text-[#0F2942]">{grade.letter}</span>
                  </div>
                </div>

                {/* Direct Actions */}
                <div className="flex flex-wrap items-center gap-2 pl-8 lg:col-span-4 lg:justify-end lg:pl-0">
                  <button
                    type="button"
                    onClick={() => onOpenModule(selectedLabId, mod.id, 'lesson')}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#0F2942] bg-[#0F2942] px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-[#193B5C] transition-colors cursor-pointer"
                  >
                    Pelajari Modul
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModule(selectedLabId, mod.id, 'codelab')}
                    className="rounded-md border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-medium text-[#374151] whitespace-nowrap hover:border-[#9CA3AF] hover:text-[#111827] transition-colors cursor-pointer"
                  >
                    Coding
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModule(selectedLabId, mod.id, 'quiz')}
                    className="rounded-md border border-[#D1D5DB] bg-white px-3 py-1.5 text-xs font-medium text-[#374151] whitespace-nowrap hover:border-[#9CA3AF] hover:text-[#111827] transition-colors cursor-pointer"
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
