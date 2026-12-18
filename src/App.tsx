/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { LabId, ModuleId, WorkspaceTab } from './types';
import { getModuleById } from './data/curriculum';
import { useProgress } from './utils/grading';
import { HomeView } from './components/HomeView';
import { ModuleWorkspace } from './components/ModuleWorkspace';
import { GradebookView } from './components/GradebookView';

type AppView = 'home' | 'module' | 'gradebook';

export default function App() {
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

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Strict 3-Zone Single-Row Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-base font-extrabold tracking-tight text-[#1E3A5F] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lab Informatika
          </button>

          {/* Zone 2: Primary Nav Links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Navigasi utama">
            <button
              type="button"
              onClick={() => setView('home')}
              className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                view === 'home' ? 'text-[#1E3A5F]' : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => openLabWorkspace('struktur-data')}
              className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                view === 'module' && activeLabId === 'struktur-data'
                  ? 'text-[#1D4ED8]'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Struktur Data
            </button>
            <button
              type="button"
              onClick={() => openLabWorkspace('algoritma')}
              className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                view === 'module' && activeLabId === 'algoritma'
                  ? 'text-[#1D4ED8]'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Algoritma
            </button>
            <button
              type="button"
              onClick={() => {
                setView('gradebook');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                view === 'gradebook' ? 'text-[#1E3A5F]' : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Rekap Nilai
            </button>
          </nav>

          {/* Zone 3: Single Primary CTA */}
          <button
            type="button"
            onClick={() => openLabWorkspace(activeLabId)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A5F] px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#162C49] transition-colors cursor-pointer"
          >
            Lanjutkan Belajar
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile Compact Nav Row */}
        <div className="flex md:hidden items-center justify-around border-t border-slate-100 px-2 py-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setView('home')}
            className={view === 'home' ? 'text-[#1E3A5F]' : 'text-[#475569]'}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => openLabWorkspace('struktur-data')}
            className={
              view === 'module' && activeLabId === 'struktur-data'
                ? 'text-[#1D4ED8]'
                : 'text-[#475569]'
            }
          >
            Struktur Data
          </button>
          <button
            type="button"
            onClick={() => openLabWorkspace('algoritma')}
            className={
              view === 'module' && activeLabId === 'algoritma'
                ? 'text-[#1D4ED8]'
                : 'text-[#475569]'
            }
          >
            Algoritma
          </button>
          <button
            type="button"
            onClick={() => setView('gradebook')}
            className={view === 'gradebook' ? 'text-[#1E3A5F]' : 'text-[#475569]'}
          >
            Rekap Nilai
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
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
            onSelectLab={(nextLab) => openLabWorkspace(nextLab)}
            onSelectModule={(nextMod) => openModule(activeLabId, nextMod, 'lesson')}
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
            onResetLab={(labId) => resetLabProgress(labId)}
          />
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#64748B] sm:flex-row sm:px-6">
          <span>Lab Informatika · Praktikum Struktur Data &amp; Algoritma Pemrograman</span>
          <span>Progres belajar, kode latihan, dan nilai kuis tersimpan otomatis di browser.</span>
        </div>
      </footer>
    </div>
  );
}
