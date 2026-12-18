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

  const navItemClass = (active: boolean) =>
    `relative py-5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
      active
        ? 'text-[#0F2942] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0F2942]'
        : 'text-[#4B5563] hover:text-[#111827]'
    }`;

  return (
    <div className="min-h-screen bg-white text-[#111827] flex flex-col">
      {/* Strict 3-Zone Single-Row Editorial Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-semibold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lab Informatika
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
            <button
              type="button"
              onClick={() => setView('home')}
              className={navItemClass(view === 'home')}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => openLabWorkspace('struktur-data')}
              className={navItemClass(view === 'module' && activeLabId === 'struktur-data')}
            >
              Struktur Data
            </button>
            <button
              type="button"
              onClick={() => openLabWorkspace('algoritma')}
              className={navItemClass(view === 'module' && activeLabId === 'algoritma')}
            >
              Algoritma
            </button>
            <button
              type="button"
              onClick={() => {
                setView('gradebook');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={navItemClass(view === 'gradebook')}
            >
              Rekap Nilai
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <button
            type="button"
            onClick={() => openLabWorkspace(activeLabId)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2942] px-4 py-2 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#193B5C] transition-colors cursor-pointer"
          >
            Lanjutkan
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile Compact Nav Row */}
        <div className="flex md:hidden items-center justify-around border-t border-[#F1F3F5] px-3 py-2.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setView('home')}
            className={view === 'home' ? 'text-[#0F2942] font-semibold' : 'text-[#4B5563]'}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => openLabWorkspace('struktur-data')}
            className={
              view === 'module' && activeLabId === 'struktur-data'
                ? 'text-[#0F2942] font-semibold'
                : 'text-[#4B5563]'
            }
          >
            Struktur Data
          </button>
          <button
            type="button"
            onClick={() => openLabWorkspace('algoritma')}
            className={
              view === 'module' && activeLabId === 'algoritma'
                ? 'text-[#0F2942] font-semibold'
                : 'text-[#4B5563]'
            }
          >
            Algoritma
          </button>
          <button
            type="button"
            onClick={() => setView('gradebook')}
            className={view === 'gradebook' ? 'text-[#0F2942] font-semibold' : 'text-[#4B5563]'}
          >
            Rekap Nilai
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 sm:py-12">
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

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E5E7EB] bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-5 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:px-8">
          <span>Lab Informatika · Praktikum Struktur Data &amp; Algoritma Pemrograman</span>
          <span>Catatan progres dan latihan tersimpan lokal di peramban ini.</span>
        </div>
      </footer>
    </div>
  );
}
