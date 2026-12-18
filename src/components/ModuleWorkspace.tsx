import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Cpu,
  Layers,
} from 'lucide-react';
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

  const tabs: { id: WorkspaceTab; label: string; icon: typeof BookOpen; done: boolean }[] = [
    { id: 'lesson', label: '1. Materi & Simulasi', icon: BookOpen, done: lessonComplete },
    { id: 'codelab', label: '2. Codelab & Tantangan', icon: Code2, done: practiceComplete },
    { id: 'quiz', label: '3. Kuis & Soal', icon: ClipboardCheck, done: quizComplete },
  ];

  return (
    <div className="space-y-6">
      {/* Top Strip: Back + Lab Track Switcher + Module Selector */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#1E3A5F] whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Beranda
            </button>
            <span className="text-slate-300">|</span>
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => onSelectLab('struktur-data')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  labId === 'struktur-data'
                    ? 'bg-[#1E3A5F] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Lab Struktur Data
              </button>
              <button
                type="button"
                onClick={() => onSelectLab('algoritma')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  labId === 'algoritma'
                    ? 'bg-[#1E3A5F] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Cpu className="h-3.5 w-3.5" />
                Lab Algoritma Pemrograman
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-500">
              Nilai Modul {module.id}:{' '}
              <strong className="font-mono text-sm text-[#0F172A] tabular-nums">
                {moduleScore}/100
              </strong>
            </span>
            <span className="text-slate-300">·</span>
            <span className="font-mono font-bold text-[#1E3A5F]">
              {grade.letter} ({grade.label})
            </span>
          </div>
        </div>

        {/* M1 - M6 Selector Strip */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {labModules.map((m) => {
            const isCurrent = m.id === module.id;
            const mScore = calculateModuleScore(labProgress, m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectModule(m.id)}
                className={`rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white shadow-sm'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#94A3B8] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className={isCurrent ? 'text-amber-300' : 'text-[#1D4ED8]'}>
                    Modul {m.id}
                  </span>
                  <span className="font-mono tabular-nums opacity-80">{mScore}%</span>
                </div>
                <div className="mt-0.5 truncate text-xs font-bold">{m.shortTitle}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Module Banner & 3-Stage Tab Bar */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden">
        <div className="px-5 py-4 sm:px-6 border-b border-[#E2E8F0] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-semibold text-[#475569]">
              {labMeta.name} · Modul {module.id} · {labMeta.projectSeries}
            </div>
            <h1 className="mt-0.5 text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
              {module.title}
            </h1>
          </div>
          <div className="text-xs font-medium text-[#475569]">
            Alur Belajar: Materi → Simulasi → Codelab &amp; Tantangan → Kuis
          </div>
        </div>

        <div className="flex overflow-x-auto border-b border-[#E2E8F0] bg-[#F8FAFC] px-3 sm:px-5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`relative inline-flex items-center gap-2 border-b-2 px-4 py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#1E3A5F] text-[#1E3A5F] bg-white'
                    : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.label}</span>
                {tab.done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />}
              </button>
            );
          })}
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
            moduleTitle={`Modul ${module.id}: ${module.shortTitle}`}
            questions={module.quiz}
            savedProgress={labProgress.quiz[module.id]}
            onSubmitQuiz={onSubmitQuiz}
          />
        )}
      </div>
    </div>
  );
}
