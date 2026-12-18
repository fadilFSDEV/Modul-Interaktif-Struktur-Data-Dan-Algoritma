import { ArrowLeft, Check } from 'lucide-react';
import type { LabId, LabProgress, ModuleDefinition, ModuleId, WorkspaceTab } from '../types';
import { getModulesByLab } from '../data/curriculum';
import { calculateModuleScore, getGradeInfo, LAB_META } from '../utils/grading';
import LessonWorkspace from './LessonWorkspace';
import { CodelabWorkspace } from './CodelabWorkspace';
import { QuizWorkspace } from './QuizWorkspace';
import { GenericsSimulator } from './simulators/GenericsSimulator';
import { ListSimulator } from './simulators/ListSimulator';
import { StackQueueSimulator } from './simulators/StackQueueSimulator';
import { TreeSimulator } from './simulators/TreeSimulator';
import { HashMapSimulator } from './simulators/HashMapSimulator';
import { GraphSimulator } from './simulators/GraphSimulator';
import { IterativeSortSimulator } from './simulators/algo/IterativeSortSimulator';
import { InsertionShellSimulator } from './simulators/algo/InsertionShellSimulator';
import { RecursiveSortSimulator } from './simulators/algo/RecursiveSortSimulator';
import SearchSimulator from './simulators/algo/SearchSimulator';
import FibonacciGreedySimulator from './simulators/algo/FibonacciGreedySimulator';
import BstHuffmanSimulator from './simulators/algo/BstHuffmanSimulator';

interface ModuleWorkspaceProps {
  labId: LabId;
  module: ModuleDefinition;
  labProgress: LabProgress;
  activeTab: WorkspaceTab;
  onSelectLab: (labId: LabId) => void;
  onSelectModule: (id: ModuleId) => void;
  onSelectTab: (tab: WorkspaceTab) => void;
  onMarkLessonRead: () => void;
  onSimulatorInteract: () => void;
  onSaveCodelab: (answers: Record<string, string>, score: number, passed: boolean) => void;
  onSaveChallenge: (code: string, score: number, passed: boolean) => void;
  onSubmitQuiz: (score: number, answers: Record<string, number>) => void;
  onBackHome: () => void;
}

export function ModuleWorkspace({
  labId,
  module,
  labProgress,
  activeTab,
  onSelectLab,
  onSelectModule,
  onSelectTab,
  onMarkLessonRead,
  onSimulatorInteract,
  onSaveCodelab,
  onSaveChallenge,
  onSubmitQuiz,
  onBackHome,
}: ModuleWorkspaceProps) {
  const labModules = getModulesByLab(labId);
  const labMeta = LAB_META[labId];
  const moduleScore = calculateModuleScore(labProgress, module.id);
  const grade = getGradeInfo(moduleScore, labId);

  const renderSimulator = () => {
    if (labId === 'struktur-data') {
      switch (module.id) {
        case 1:
          return <GenericsSimulator onInteract={onSimulatorInteract} />;
        case 2:
          return <ListSimulator onInteract={onSimulatorInteract} />;
        case 3:
          return <StackQueueSimulator onInteract={onSimulatorInteract} />;
        case 4:
          return <TreeSimulator onInteract={onSimulatorInteract} />;
        case 5:
          return <HashMapSimulator onInteract={onSimulatorInteract} />;
        case 6:
          return <GraphSimulator onInteract={onSimulatorInteract} />;
      }
    }
    switch (module.id) {
      case 1:
        return <IterativeSortSimulator onInteract={onSimulatorInteract} />;
      case 2:
        return <InsertionShellSimulator onInteract={onSimulatorInteract} />;
      case 3:
        return <RecursiveSortSimulator onInteract={onSimulatorInteract} />;
      case 4:
        return <SearchSimulator onInteract={onSimulatorInteract} />;
      case 5:
        return <FibonacciGreedySimulator onInteract={onSimulatorInteract} />;
      case 6:
        return <BstHuffmanSimulator onInteract={onSimulatorInteract} />;
    }
  };

  const lessonComplete =
    labProgress.lessonRead[module.id] && labProgress.simulatorExplored[module.id];
  const practiceComplete =
    labProgress.codelab[module.id].passed && labProgress.challenge[module.id].passed;
  const quizComplete = labProgress.quiz[module.id].completed;

  const tabs: { id: WorkspaceTab; num: string; label: string; done: boolean }[] = [
    { id: 'lesson', num: '01', label: 'Materi & Simulasi', done: lessonComplete },
    { id: 'codelab', num: '02', label: 'Codelab & Tantangan', done: practiceComplete },
    { id: 'quiz', num: '03', label: 'Kuis & Soal', done: quizComplete },
  ];

  return (
    <div className="space-y-8">
      {/* Unified Open-Canvas Editorial Workspace Header */}
      <div className="space-y-6">
        {/* Top Utility Strip: Back + Lab Track Switcher + Score */}
        <div className="flex flex-col gap-3 border-b border-[#E5E7EB] pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 font-medium text-[#4B5563] hover:text-[#111827] whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Beranda
            </button>
            <span className="text-[#D1D5DB]" aria-hidden="true">/</span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectLab('struktur-data')}
                className={`whitespace-nowrap transition-colors cursor-pointer ${
                  labId === 'struktur-data'
                    ? 'font-semibold text-[#0F2942] underline decoration-[#B45309] decoration-2 underline-offset-4'
                    : 'font-medium text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Lab Struktur Data
              </button>
              <button
                type="button"
                onClick={() => onSelectLab('algoritma')}
                className={`whitespace-nowrap transition-colors cursor-pointer ${
                  labId === 'algoritma'
                    ? 'font-semibold text-[#0F2942] underline decoration-[#B45309] decoration-2 underline-offset-4'
                    : 'font-medium text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Lab Algoritma Pemrograman
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#4B5563] tabular-nums">
            <span>Nilai Modul 0{module.id}:</span>
            <span className="font-mono font-semibold text-[#111827]">{moduleScore}/100</span>
            <span className="text-[#D1D5DB]" aria-hidden="true">·</span>
            <span className="font-mono font-semibold text-[#0F2942]">
              {grade.letter} ({grade.label})
            </span>
          </div>
        </div>

        {/* Compact Horizontal 6-Module Chapter Index */}
        <div className="grid grid-cols-2 border-t border-l border-[#E5E7EB] sm:grid-cols-3 lg:grid-cols-6">
          {labModules.map((m) => {
            const isCurrent = m.id === module.id;
            const mScore = calculateModuleScore(labProgress, m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectModule(m.id)}
                className={`border-r border-b border-[#E5E7EB] px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#0F2942] text-white'
                    : 'bg-white text-[#374151] hover:bg-[#F7F8FA]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                  <span className={isCurrent ? 'text-[#FCD34D] font-semibold' : 'text-[#B45309] font-medium'}>
                    0{m.id}
                  </span>
                  <span className={isCurrent ? 'text-white/75' : 'text-[#9CA3AF]'}>{mScore}%</span>
                </div>
                <div className="mt-0.5 truncate text-xs font-semibold">{m.shortTitle}</div>
              </button>
            );
          })}
        </div>

        {/* Module Title & Underlined 3-Stage Tabs */}
        <div className="space-y-5 pt-1">
          <div className="space-y-1.5">
            <div className="text-xs text-[#6B7280]">
              {labMeta.name} · Modul 0{module.id} · {labMeta.projectSeries}
            </div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl">
              {module.title}
            </h1>
          </div>

          <div className="flex overflow-x-auto border-b border-[#E5E7EB] gap-6 sm:gap-8">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`relative -mb-px inline-flex items-center gap-2 border-b-2 pb-3.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#0F2942] text-[#0F2942]'
                      : 'border-transparent text-[#6B7280] hover:text-[#111827]'
                  }`}
                >
                  <span className="font-mono text-xs text-[#B45309]">{tab.num}</span>
                  <span>{tab.label}</span>
                  {tab.done && (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#047857]" aria-label="Selesai" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Workspace Tab Content */}
      <div>
        {activeTab === 'lesson' && (
          <LessonWorkspace
            module={module}
            lessonRead={labProgress.lessonRead[module.id]}
            simulatorExplored={labProgress.simulatorExplored[module.id]}
            onMarkLessonRead={onMarkLessonRead}
            onContinueToPractice={() => onSelectTab('codelab')}
            simulatorNode={renderSimulator()}
          />
        )}

        {activeTab === 'codelab' && (
          <CodelabWorkspace
            exercise={module.codelab}
            savedProgress={labProgress.codelab[module.id]}
            onSaveResult={onSaveCodelab}
            challenge={module.challenge}
            challengeProgress={labProgress.challenge[module.id]}
            onSaveChallenge={onSaveChallenge}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizWorkspace
            labId={labId}
            moduleTitle={`Modul 0${module.id}: ${module.shortTitle}`}
            questions={module.quiz}
            savedProgress={labProgress.quiz[module.id]}
            onSubmitQuiz={onSubmitQuiz}
          />
        )}
      </div>
    </div>
  );
}
