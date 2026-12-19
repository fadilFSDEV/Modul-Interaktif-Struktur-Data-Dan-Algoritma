import { useEffect, useState } from 'react';
import { ArrowRight, Code2, Palette } from 'lucide-react';
import { getModuleById } from './data/curriculum';
import type { AppView, LabId, ModuleId, WorkspaceTab } from './types';
import { useProgress } from './utils/grading';
import { applyUiTheme, loadUiTheme, UI_THEMES, type UiThemeId } from './utils/theme';
import { GradebookView } from './views/GradebookView';
import { HomeView } from './views/HomeView';
import { ModuleWorkspace } from './views/ModuleWorkspace';

export function App() {
  const {
    progress,
    setActiveLab,
    setLastVisitedModule,
    markLessonRead,
    markSimulatorExplored,
    saveCodelabResult,
    saveChallengeResult,
    saveQuizResult,
    resetLabProgress,
  } = useProgress();

  const [view, setView] = useState<AppView>('home');
  const [activeLabId, setActiveLabId] = useState<LabId>(progress.activeLabId);
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>(
    progress.labs[progress.activeLabId].lastVisitedModuleId
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('lesson');
  const [theme, setTheme] = useState<UiThemeId>(() => loadUiTheme());

  useEffect(() => {
    applyUiTheme(theme);
  }, [theme]);

  const openModule = (labId: LabId, moduleId: ModuleId, tab: WorkspaceTab = 'lesson') => {
    setActiveLabId(labId);
    setActiveModuleId(moduleId);
    setActiveTab(tab);
    setActiveLab(labId);
    setLastVisitedModule(labId, moduleId);
    setView('module');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLabWorkspace = (labId: LabId) => {
    const lastMod = progress.labs[labId].lastVisitedModuleId;
    openModule(labId, lastMod, 'lesson');
  };

  const handleSelectLabFilter = (labId: LabId) => {
    setActiveLabId(labId);
    setActiveLab(labId);
  };

  const activeModule = getModuleById(activeLabId, activeModuleId);
  const activeLabProgress = progress.labs[activeLabId];

  const navPillClass = (active: boolean) =>
    `rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
      active
        ? 'bg-app-surface text-app-brand shadow-sm ring-1 ring-app-border-strong'
        : 'text-app-muted hover:text-app-ink'
    }`;

  return (
    <div className="min-h-screen flex flex-col text-app-ink">
      <header className="sticky top-0 z-30 border-b border-app-border bg-app-surface/85 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-2.5 sm:px-8">
          <button
            type="button"
            onClick={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-3 text-left cursor-pointer"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-app-border-strong bg-app-elevated text-app-brand transition-colors group-hover:border-app-brand">
              <Code2 className="h-4 w-4" />
            </span>
            <div>
              <span className="block font-serif text-base font-semibold tracking-tight text-app-ink sm:text-lg">
                Lab Informatika
              </span>
              <span className="block font-mono text-[11px] text-app-muted">
                Struktur Data &amp; Algoritma Java
              </span>
            </div>
          </button>

          <nav
            className="hidden md:flex items-center gap-1 rounded-lg border border-app-border bg-app-elevated/80 p-1"
            aria-label="Navigasi utama"
          >
            <button
              type="button"
              onClick={() => setView('home')}
              className={navPillClass(view === 'home')}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => openLabWorkspace('struktur-data')}
              className={navPillClass(view === 'module' && activeLabId === 'struktur-data')}
            >
              Struktur Data
            </button>
            <button
              type="button"
              onClick={() => openLabWorkspace('algoritma')}
              className={navPillClass(view === 'module' && activeLabId === 'algoritma')}
            >
              Algoritma
            </button>
            <button
              type="button"
              onClick={() => {
                setView('gradebook');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={navPillClass(view === 'gradebook')}
            >
              Rekap Nilai
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Pilih Tema Tampilan"
              className="flex items-center gap-1 rounded-lg border border-app-border bg-app-elevated/80 p-1"
            >
              <Palette className="ml-1.5 hidden h-3.5 w-3.5 text-app-muted sm:inline" />
              {UI_THEMES.map((option) => {
                const isSelected = theme === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setTheme(option.id)}
                    title={`Tema ${option.label}`}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-app-surface font-semibold text-app-ink ring-1 ring-app-border-strong'
                        : 'text-app-muted hover:text-app-ink'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: option.swatch }}
                    />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openLabWorkspace(activeLabId)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-app-primary px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-app-primary-hover cursor-pointer"
            >
              Lanjutkan
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex md:hidden items-center justify-around border-t border-app-border bg-app-elevated/60 px-3 py-2 text-xs font-medium">
          <button
            type="button"
            onClick={() => setView('home')}
            className={view === 'home' ? 'text-app-brand font-semibold' : 'text-app-muted'}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => openLabWorkspace('struktur-data')}
            className={
              view === 'module' && activeLabId === 'struktur-data'
                ? 'text-app-brand font-semibold'
                : 'text-app-muted'
            }
          >
            Struktur Data
          </button>
          <button
            type="button"
            onClick={() => openLabWorkspace('algoritma')}
            className={
              view === 'module' && activeLabId === 'algoritma'
                ? 'text-app-brand font-semibold'
                : 'text-app-muted'
            }
          >
            Algoritma
          </button>
          <button
            type="button"
            onClick={() => setView('gradebook')}
            className={view === 'gradebook' ? 'text-app-brand font-semibold' : 'text-app-muted'}
          >
            Rekap Nilai
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 sm:py-11">
        {view === 'home' && (
          <HomeView
            progress={progress}
            selectedLabId={activeLabId}
            onSelectLabFilter={handleSelectLabFilter}
            onOpenModule={openModule}
            onOpenGradebook={() => {
              setView('gradebook');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'module' && (
          <ModuleWorkspace
            labId={activeLabId}
            module={activeModule}
            labProgress={activeLabProgress}
            activeTab={activeTab}
            onSelectLab={(nextLab) => {
              const targetMod = progress.labs[nextLab].lastVisitedModuleId;
              openModule(nextLab, targetMod, 'lesson');
            }}
            onSelectModule={(id) => openModule(activeLabId, id, 'lesson')}
            onSelectTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onMarkLessonRead={() => markLessonRead(activeLabId, activeModuleId)}
            onSimulatorInteract={() => markSimulatorExplored(activeLabId, activeModuleId)}
            onSaveCodelab={(answers, score, passed) =>
              saveCodelabResult(activeLabId, activeModuleId, answers, score, passed)
            }
            onSaveChallenge={(code, score, passed) =>
              saveChallengeResult(activeLabId, activeModuleId, code, score, passed)
            }
            onSubmitQuiz={(score, answers) =>
              saveQuizResult(activeLabId, activeModuleId, score, answers)
            }
            onBackHome={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'gradebook' && (
          <GradebookView
            progress={progress}
            initialLabId={activeLabId}
            onOpenModule={openModule}
            onResetLab={resetLabProgress}
          />
        )}
      </main>

      <footer className="mt-14 border-t border-app-border bg-app-surface/75">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-app-muted sm:px-8">
          <p>
            Laboratorium Informatika — Praktikum Struktur Data &amp; Algoritma Pemrograman Java (12
            Modul)
          </p>
          <p className="font-mono text-[11px]">
            Progres, Nilai &amp; Pilihan Tema Tersimpan Otomatis di Browser
          </p>
        </div>
      </footer>
    </div>
  );
}
