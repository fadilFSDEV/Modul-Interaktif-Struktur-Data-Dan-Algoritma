export type LabId = 'struktur-data' | 'algoritma';

export type ModuleId = 1 | 2 | 3 | 4 | 5 | 6;

export type WorkspaceTab = 'lesson' | 'codelab' | 'quiz';

export type AppView = 'home' | 'module' | 'gradebook';

export interface CodelabBlank {
  id: string;
  acceptedAnswers: string[];
  placeholder: string;
  hint: string;
  widthCh?: number;
}

export type CodePart =
  | { type: 'text'; value: string }
  | { type: 'blank'; blankId: string };

export interface CodelabLine {
  lineNumber: number;
  parts: CodePart[];
}

export interface CodelabExercise {
  title: string;
  fileName: string;
  context: string;
  instructions: string;
  blanks: Record<string, CodelabBlank>;
  lines: CodelabLine[];
  expectedOutput: string[];
}

export interface ChallengeRule {
  id: string;
  label: string;
  anyPatterns: string[];
}

export interface CodingChallenge {
  title: string;
  projectName: string;
  scenario: string;
  requirements: string[];
  starterCode: string;
  solutionCode: string;
  rules: ChallengeRule[];
  expectedOutput: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ConceptNote {
  title: string;
  summary: string;
  analogy: string;
}

export interface LessonCodeExample {
  title: string;
  code: string;
  caption?: string;
}

export interface LessonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface LessonProsCons {
  title?: string;
  pros: string[];
  cons: string[];
}

export interface LessonCallout {
  title: string;
  body: string;
}

export interface LessonSection {
  id: string;
  title: string;
  paragraphs: string[];
  analogy?: string;
  callout?: LessonCallout;
  bullets?: string[];
  codeExample?: LessonCodeExample;
  codeExamples?: LessonCodeExample[];
  table?: LessonTable;
  prosCons?: LessonProsCons;
}

export interface SimulatorGuide {
  title: string;
  description: string;
  tasks: string[];
}

export interface ModuleDefinition {
  labId: LabId;
  id: ModuleId;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  keywords: string[];
  learningGoal: string;
  concepts: ConceptNote[];
  lessonIntro: LessonSection[];
  simulatorGuide: SimulatorGuide;
  lessonDeepDive: LessonSection[];
  codelab: CodelabExercise;
  codelabs?: CodelabExercise[];
  challenge: CodingChallenge;
  quiz: QuizQuestion[];
}

export interface CodelabProgress {
  answers: Record<string, string>;
  passed: boolean;
  score: number;
  attempts: number;
}

export interface ChallengeProgress {
  code: string;
  passed: boolean;
  score: number;
  attempts: number;
}

export interface QuizProgress {
  bestScore: number;
  lastScore: number;
  lastAnswers: Record<string, number>;
  completed: boolean;
  attempts: number;
}

export interface LabProgress {
  lastVisitedModuleId: ModuleId;
  lessonRead: Record<ModuleId, boolean>;
  simulatorExplored: Record<ModuleId, boolean>;
  codelab: Record<ModuleId, CodelabProgress>;
  challenge: Record<ModuleId, ChallengeProgress>;
  quiz: Record<ModuleId, QuizProgress>;
}

export interface ProgressState {
  version: 2;
  activeLabId: LabId;
  labs: Record<LabId, LabProgress>;
}

export interface GradeInfo {
  letter: string;
  label: string;
  tone: 'excellent' | 'good' | 'fair' | 'poor';
}

export interface LabMeta {
  id: LabId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  projectSeries: string;
  scaleTitle: string;
  accentLabel: string;
}
