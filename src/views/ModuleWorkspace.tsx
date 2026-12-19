import { lazy, Suspense } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { CodelabWorkspace } from '../components/CodelabWorkspace';
import { LessonWorkspace } from '../components/LessonWorkspace';
import { QuizWorkspace } from '../components/QuizWorkspace';
import { getModulesByLab } from '../data/curriculum';

const GenericsSimulator = lazy(() =>
  import('../components/simulators/GenericsSimulator').then((m) => ({
    default: m.GenericsSimulator,
  }))
);
const ListSimulator = lazy(() =>
  import('../components/simulators/ListSimulator').then((m) => ({
    default: m.ListSimulator,
  }))
);
const StackQueueSimulator = lazy(() =>
  import('../components/simulators/StackQueueSimulator').then((m) => ({
    default: m.StackQueueSimulator,
  }))
);
const TreeSimulator = lazy(() =>
  import('../components/simulators/TreeSimulator').then((m) => ({
    default: m.TreeSimulator,
  }))
);
const HashMapSimulator = lazy(() =>
  import('../components/simulators/HashMapSimulator').then((m) => ({
    default: m.HashMapSimulator,
  }))
);
const GraphSimulator = lazy(() =>
  import('../components/simulators/GraphSimulator').then((m) => ({
    default: m.GraphSimulator,
  }))
);
const IterativeSortSimulator = lazy(() =>
  import('../components/simulators/algo/IterativeSortSimulator').then((m) => ({
    default: m.IterativeSortSimulator,
  }))
);
const InsertionShellSimulator = lazy(() =>
  import('../components/simulators/algo/InsertionShellSimulator').then((m) => ({
    default: m.InsertionShellSimulator,
  }))
);
const RecursiveSortSimulator = lazy(() =>
  import('../components/simulators/algo/RecursiveSortSimulator').then((m) => ({
    default: m.RecursiveSortSimulator,
  }))
);
const SearchSimulator = lazy(() => import('../components/simulators/algo/SearchSimulator'));
const FibonacciGreedySimulator = lazy(
  () => import('../components/simulators/algo/FibonacciGreedySimulator')
);
const BstHuffmanSimulator = lazy(
  () => import('../components/simulators/algo/BstHuffmanSimulator')
);
import type { LabId, LabProgress, ModuleDefinition, ModuleId, WorkspaceTab } from '../types';
import { calculateModuleScore, getGradeInfo, LAB_META } from '../utils/grading';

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
    { id: 'codelab', num: '02', label: 'Codelab & Tantangan Demo', done: practiceComplete },
    { id: 'quiz', num: '03', label: 'Kuis & Evaluasi', done: quizComplete },
  ];

  const codelabList =
    module.codelabs && module.codelabs.length > 0 ? module.codelabs : [module.codelab];

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-3 border-b border-app-border pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 font-medium text-app-muted hover:text-app-brand whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Beranda
          </button>
          <span className="text-app-border-strong" aria-hidden="true">
            /
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectLab('struktur-data')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap transition-colors cursor-pointer ${
                labId === 'struktur-data'
                  ? 'bg-app-elevated font-semibold text-app-brand ring-1 ring-app-border-strong'
                  : 'font-medium text-app-muted hover:text-app-ink'
              }`}
            >
              Lab Struktur Data
            </button>
            <button
              type="button"
              onClick={() => onSelectLab('algoritma')}
              className={`rounded-md px-2.5 py-1 whitespace-nowrap transition-colors cursor-pointer ${
                labId === 'algoritma'
                  ? 'bg-app-elevated font-semibold text-app-brand ring-1 ring-app-border-strong'
                  : 'font-medium text-app-muted hover:text-app-ink'
              }`}
            >
              Lab Algoritma Pemrograman
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-app-muted tabular-nums">
          <span>Nilai Modul 0{module.id}:</span>
          <span className="rounded-md bg-app-elevated px-2.5 py-0.5 font-semibold text-app-brand">
            {moduleScore}/100 · {grade.letter} ({grade.label})
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {labModules.map((m) => {
          const isCurrent = m.id === module.id;
          const mScore = calculateModuleScore(labProgress, m.id);
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectModule(m.id)}
              className={`rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                isCurrent
                  ? 'border-app-primary bg-app-primary text-white shadow-sm'
                  : 'border-app-border bg-app-surface text-app-body hover:border-app-border-strong hover:bg-app-elevated'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                <span className={isCurrent ? 'text-amber-200 font-semibold' : 'text-app-accent font-semibold'}>
                  0{m.id}
                </span>
                <span className={isCurrent ? 'text-white/80' : 'text-app-muted'}>{mScore}%</span>
              </div>
              <div className="mt-0.5 truncate text-xs font-semibold">{m.shortTitle}</div>
            </button>
          );
        })}
      </div>

      <header className="app-card-shadow rounded-2xl border border-app-border bg-app-surface p-6">
        <div className="font-mono text-xs uppercase tracking-wider text-app-accent">
          {labMeta.name} · Modul 0{module.id} · {labMeta.projectSeries}
        </div>
        <h1 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-app-ink sm:text-3xl">
          {module.title}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-app-body">{module.subtitle}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {module.keywords.map((kw) => (
            <span
              key={kw}
              className="rounded-md border border-app-border bg-app-elevated px-2.5 py-0.5 font-mono text-[11px] text-app-brand"
            >
              {kw}
            </span>
          ))}
        </div>
      </header>

      <div className="flex flex-wrap gap-2 rounded-xl border border-app-border bg-app-surface p-1.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-app-elevated font-semibold text-app-ink shadow-sm ring-1 ring-app-border-strong'
                  : 'text-app-muted hover:bg-app-elevated/50 hover:text-app-ink'
              }`}
            >
              <span className="font-mono text-xs text-app-accent">{tab.num}</span>
              <span>{tab.label}</span>
              {tab.done && (
                <Check className="h-3.5 w-3.5 shrink-0 text-app-success" aria-label="Selesai" />
              )}
            </button>
          );
        })}
      </div>

      <div>
        {activeTab === 'lesson' && (
          <LessonWorkspace
            module={module}
            lessonRead={labProgress.lessonRead[module.id]}
            simulatorExplored={labProgress.simulatorExplored[module.id]}
            onMarkLessonRead={onMarkLessonRead}
            onContinueToPractice={() => onSelectTab('codelab')}
            simulatorNode={
              <Suspense
                fallback={
                  <div className="py-12 text-center font-mono text-xs text-app-muted">
                    Memuat laboratorium visual interaktif...
                  </div>
                }
              >
                {renderSimulator()}
              </Suspense>
            }
          />
        )}

        {activeTab === 'codelab' && (
          <CodelabWorkspace
            exercises={codelabList}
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
