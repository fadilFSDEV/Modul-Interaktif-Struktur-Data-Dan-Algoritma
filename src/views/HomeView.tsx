import { ArrowRight, Sparkles } from 'lucide-react';
import { getModulesByLab } from '../data/curriculum';
import type { LabId, ModuleId, ProgressState, WorkspaceTab } from '../types';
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
    const totalScore = MODULE_IDS.reduce<number>(
      (sum, id) => sum + calculateModuleScore(labProg, id),
      0
    );
    const avgScore = Math.round(totalScore / MODULE_IDS.length);
    const totalMilestones = MODULE_IDS.reduce<number>(
      (sum, id) => sum + countModuleMilestones(labProg, id),
      0
    );
    const maxMilestones = MODULE_IDS.length * 3;
    const pct = Math.round((totalMilestones / maxMilestones) * 100);
    const grade = getGradeInfo(avgScore, labId);
    return { avgScore, totalMilestones, maxMilestones, pct, grade };
  };

  return (
    <div className="space-y-14">
      <section className="grid grid-cols-1 gap-8 pb-4 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-app-border-strong bg-app-surface px-3.5 py-1 font-mono text-xs text-app-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Laboratorium Informatika · Kurikulum Praktikum Java 2026</span>
          </div>

          <h1 className="font-serif text-3xl font-semibold tracking-tight text-app-ink sm:text-[2.75rem] sm:leading-[1.14]">
            Modul Praktikum Struktur Data &amp; Algoritma Pemrograman
          </h1>

          <p className="max-w-2xl text-[15px] leading-7 text-app-body">
            Dua jalur praktikum terintegrasi berbahasa Indonesia mengacu penuh pada modul resmi
            laboratorium. Setiap modul memadukan materi teori mendalam, visualisasi simulator
            interaktif di tengah bacaan, latihan <strong className="text-app-ink">Codelab</strong>,{' '}
            <strong className="text-app-ink">Tantangan Demo Praktikum</strong>, serta evaluasi kuis
            berskala nilai resmi.
          </p>

          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            <div className="rounded-xl border border-app-border bg-app-surface p-3.5">
              <div className="font-mono text-xs font-semibold text-app-accent">01 · Materi</div>
              <div className="mt-1 text-sm font-semibold text-app-ink">Teori &amp; Simulasi</div>
              <p className="mt-1 text-xs leading-relaxed text-app-muted">
                Penjelasan konsep lengkap, tabel operasi Java, dan eksperimen visual langsung.
              </p>
            </div>
            <div className="rounded-xl border border-app-border bg-app-surface p-3.5">
              <div className="font-mono text-xs font-semibold text-app-accent">02 · Praktik</div>
              <div className="mt-1 text-sm font-semibold text-app-ink">Codelab &amp; Demo</div>
              <p className="mt-1 text-xs leading-relaxed text-app-muted">
                Lengkapi program rumpang Codelab dan bangun studi kasus proyek tiap modul.
              </p>
            </div>
            <div className="rounded-xl border border-app-border bg-app-surface p-3.5">
              <div className="font-mono text-xs font-semibold text-app-accent">03 · Evaluasi</div>
              <div className="mt-1 text-sm font-semibold text-app-ink">Kuis &amp; Grade</div>
              <p className="mt-1 text-xs leading-relaxed text-app-muted">
                Uji analisis kompleksitas dan kode sesuai skala A–E maupun SSS–D.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="app-card-shadow overflow-hidden rounded-2xl border border-app-border-strong bg-app-surface">
            <div className="flex items-center justify-between border-b border-app-border bg-app-elevated/80 px-5 py-3.5">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-app-ink">
                Pilih Jalur Praktikum
              </span>
              <button
                type="button"
                onClick={onOpenGradebook}
                className="font-mono text-xs font-medium text-app-brand underline-offset-4 hover:underline cursor-pointer"
              >
                Lihat Rekap Nilai
              </button>
            </div>

            <div className="divide-y divide-app-border">
              {LAB_IDS.map((labId, idx) => {
                const meta = LAB_META[labId];
                const summary = getLabSummary(labId);
                const isSelected = selectedLabId === labId;
                const lastMod = progress.labs[labId].lastVisitedModuleId;

                return (
                  <div
                    key={labId}
                    className={`p-5 transition-colors ${
                      isSelected ? 'bg-app-surface' : 'bg-app-elevated/40 hover:bg-app-hover/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-mono text-[11px] text-app-accent">
                          Jalur 0{idx + 1} · {meta.projectSeries}
                        </div>
                        <h2 className="mt-0.5 text-base font-semibold text-app-ink">
                          {meta.name}
                        </h2>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono text-lg font-bold text-app-brand tabular-nums">
                          {summary.grade.letter}
                        </div>
                        <div className="font-mono text-[11px] text-app-muted tabular-nums">
                          {summary.avgScore}/100
                        </div>
                      </div>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-app-body">{meta.description}</p>

                    <div className="mt-3.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-app-muted tabular-nums">
                        <span>{meta.scaleTitle}</span>
                        <span className="font-mono text-app-ink">
                          {summary.totalMilestones}/{summary.maxMilestones} ({summary.pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-app-elevated">
                        <div
                          className="h-full rounded-full bg-app-brand transition-all"
                          style={{ width: `${Math.max(summary.pct, 2)}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenModule(labId, lastMod, 'lesson')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-app-primary px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-app-primary-hover transition-colors cursor-pointer"
                      >
                        Masuk ke Modul {lastMod}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectLabFilter(labId)}
                        className={`text-xs font-medium whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'font-mono text-app-accent'
                            : 'text-app-muted hover:text-app-ink underline-offset-4 hover:underline'
                        }`}
                      >
                        {isSelected ? '● Silabus Aktif' : 'Tampilkan Silabus'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6 border-t border-app-border pt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
              {LAB_META[selectedLabId].accentLabel} · {LAB_META[selectedLabId].projectSeries}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-app-ink sm:text-3xl">
              Silabus &amp; Daftar Modul — {LAB_META[selectedLabId].name}
            </h2>
            <p className="mt-1 text-sm text-app-body">{LAB_META[selectedLabId].tagline}</p>
          </div>

          <div className="inline-flex self-start rounded-xl border border-app-border bg-app-surface p-1">
            <button
              type="button"
              onClick={() => onSelectLabFilter('struktur-data')}
              className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedLabId === 'struktur-data'
                  ? 'bg-app-elevated font-semibold text-app-brand ring-1 ring-app-border-strong'
                  : 'text-app-muted hover:text-app-ink'
              }`}
            >
              Struktur Data (6 Modul)
            </button>
            <button
              type="button"
              onClick={() => onSelectLabFilter('algoritma')}
              className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedLabId === 'algoritma'
                  ? 'bg-app-elevated font-semibold text-app-brand ring-1 ring-app-border-strong'
                  : 'text-app-muted hover:text-app-ink'
              }`}
            >
              Algoritma (6 Modul)
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {modules.map((mod) => {
            const modScore = calculateModuleScore(activeLabProgress, mod.id);
            const grade = getGradeInfo(modScore, selectedLabId);
            const lessonRead = activeLabProgress.lessonRead[mod.id];
            const simDone = activeLabProgress.simulatorExplored[mod.id];
            const codelabDone = activeLabProgress.codelab[mod.id].passed;
            const challengeDone = activeLabProgress.challenge[mod.id].passed;
            const quizDone = activeLabProgress.quiz[mod.id].completed;
            const codelabCount = mod.codelabs?.length ?? 1;

            return (
              <article
                key={`${selectedLabId}-${mod.id}`}
                className="app-card-shadow rounded-2xl border border-app-border bg-app-surface p-5 transition-all hover:border-app-border-strong sm:p-6"
              >
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
                  <div className="flex items-start gap-4 lg:col-span-7">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-app-border-strong bg-app-elevated font-mono text-sm font-bold text-app-accent tabular-nums">
                      0{mod.id}
                    </span>
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenModule(selectedLabId, mod.id, 'lesson')}
                        className="text-left font-serif text-lg font-semibold text-app-ink hover:text-app-brand transition-colors cursor-pointer"
                      >
                        {mod.title}
                      </button>
                      <p className="mt-1 text-xs leading-relaxed text-app-body">{mod.subtitle}</p>

                      <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[11px]">
                        <span
                          className={`rounded-md border px-2 py-0.5 ${
                            lessonRead
                              ? 'border-app-success-border bg-app-success-soft text-app-success'
                              : 'border-app-border bg-app-elevated text-app-muted'
                          }`}
                        >
                          Materi {lessonRead ? '✓' : '•'}
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 ${
                            simDone
                              ? 'border-app-success-border bg-app-success-soft text-app-success'
                              : 'border-app-border bg-app-elevated text-app-muted'
                          }`}
                        >
                          Simulasi {simDone ? '✓' : '•'}
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 ${
                            codelabDone
                              ? 'border-app-success-border bg-app-success-soft text-app-success'
                              : 'border-app-border bg-app-elevated text-app-muted'
                          }`}
                        >
                          Codelab ({codelabCount}) {codelabDone ? '✓' : '•'}
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 ${
                            challengeDone
                              ? 'border-app-success-border bg-app-success-soft text-app-success'
                              : 'border-app-border bg-app-elevated text-app-muted'
                          }`}
                        >
                          Demo {challengeDone ? '✓' : '•'}
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 ${
                            quizDone
                              ? 'border-app-success-border bg-app-success-soft text-app-success'
                              : 'border-app-border bg-app-elevated text-app-muted'
                          }`}
                        >
                          Kuis {quizDone ? `${activeLabProgress.quiz[mod.id].bestScore}%` : '•'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2.5 lg:col-span-5 lg:justify-end">
                    <div className="mr-2 text-left lg:text-right">
                      <div className="font-mono text-base font-bold tabular-nums text-app-brand">
                        {modScore}
                        <span className="text-xs font-normal text-app-muted">/100</span>
                        <span className="mx-1.5 text-app-border-strong">·</span>
                        <span>{grade.letter}</span>
                      </div>
                      <div className="font-mono text-[11px] text-app-muted">{grade.label}</div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenModule(selectedLabId, mod.id, 'lesson')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-app-primary px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-app-primary-hover transition-colors cursor-pointer"
                      >
                        Pelajari
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenModule(selectedLabId, mod.id, 'codelab')}
                        className="rounded-lg border border-app-border-strong bg-app-elevated px-3 py-2 text-xs font-medium text-app-ink whitespace-nowrap hover:border-app-brand hover:bg-app-hover transition-colors cursor-pointer"
                      >
                        Codelab &amp; Demo
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenModule(selectedLabId, mod.id, 'quiz')}
                        className="rounded-lg border border-app-border bg-app-elevated/70 px-3 py-2 text-xs font-medium text-app-body whitespace-nowrap hover:border-app-brand hover:text-app-ink transition-colors cursor-pointer"
                      >
                        Kuis
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
