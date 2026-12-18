import { useCallback, useEffect, useState } from 'react';
import type {
  GradeInfo,
  LabId,
  LabMeta,
  LabProgress,
  ModuleId,
  ProgressState,
} from '../types';

const STORAGE_KEY_V2 = 'umm_informatika_dual_lab_progress_v2';
const STORAGE_KEY_V1 = 'umm_struktur_data_lab_progress_v1';

export const LAB_IDS: LabId[] = ['struktur-data', 'algoritma'];
export const MODULE_IDS: ModuleId[] = [1, 2, 3, 4, 5, 6];

export const LAB_META: Record<LabId, LabMeta> = {
  'struktur-data': {
    id: 'struktur-data',
    name: 'Lab Struktur Data',
    shortName: 'Struktur Data',
    tagline: 'Generics, List, Stack, Queue, Tree, HashMap, dan Graf',
    description:
      'Mempelajari cara mengorganisasi, menyimpan, dan menelusuri data secara efisien di Java melalui 6 modul praktikum dan studi kasus Food Ordering System.',
    projectSeries: 'Proyek Food Ordering System',
    scaleTitle: 'Skala Penilaian Lab Struktur Data (A–E)',
    accentLabel: '6 Modul · Java Collections & Non-Linear',
  },
  algoritma: {
    id: 'algoritma',
    name: 'Lab Algoritma Pemrograman',
    shortName: 'Algoritma',
    tagline: 'Sorting, Searching, Fibonacci, Greedy, BST Array, & Huffman Coding',
    description:
      'Mempelajari teknik pengurutan, pencarian, optimasi Greedy, serta kompresi data berbasis pohon melalui 6 modul praktikum dan studi kasus Z-App.',
    projectSeries: 'Proyek Z-App Platform',
    scaleTitle: 'Rating Scale Lab Algoritma Pemrograman (SSS–D)',
    accentLabel: '6 Modul · Sorting, Searching & Optimasi',
  },
};

export interface ScaleRow {
  letter: string;
  range: string;
  label: string;
}

export const STRUKTUR_DATA_SCALE: ScaleRow[] = [
  { letter: 'A', range: '81 – 100', label: 'Sepuh' },
  { letter: 'B+', range: '75 – 80', label: 'Very Good' },
  { letter: 'B', range: '70 – 74', label: 'Good' },
  { letter: 'C+', range: '60 – 69', label: 'Fairly Good' },
  { letter: 'C', range: '55 – 59', label: 'Fair' },
  { letter: 'D', range: '41 – 54', label: 'Poor' },
  { letter: 'E', range: '0 – 40', label: 'Bro really...' },
];

export const ALGORITMA_SCALE: ScaleRow[] = [
  { letter: 'SSS', range: '81 – 100', label: 'SSSensational!!!' },
  { letter: 'SS', range: '75 – 80', label: 'Sick Skills!!' },
  { letter: 'S', range: '70 – 74', label: 'Sweet!' },
  { letter: 'A', range: '60 – 69', label: 'Alright' },
  { letter: 'B', range: '55 – 59', label: 'Bravo!' },
  { letter: 'C', range: '41 – 54', label: 'Come on!' },
  { letter: 'D', range: '0 – 40', label: 'Dull' },
];

export function getScaleForLab(labId: LabId): ScaleRow[] {
  return labId === 'algoritma' ? ALGORITMA_SCALE : STRUKTUR_DATA_SCALE;
}

export function getGradeInfo(score: number, labId: LabId = 'struktur-data'): GradeInfo {
  if (labId === 'algoritma') {
    if (score >= 81) return { letter: 'SSS', label: 'SSSensational!!!', tone: 'excellent' };
    if (score >= 75) return { letter: 'SS', label: 'Sick Skills!!', tone: 'good' };
    if (score >= 70) return { letter: 'S', label: 'Sweet!', tone: 'good' };
    if (score >= 60) return { letter: 'A', label: 'Alright', tone: 'fair' };
    if (score >= 55) return { letter: 'B', label: 'Bravo!', tone: 'fair' };
    if (score >= 41) return { letter: 'C', label: 'Come on!', tone: 'poor' };
    return { letter: 'D', label: 'Dull', tone: 'poor' };
  }

  if (score >= 81) return { letter: 'A', label: 'Sepuh', tone: 'excellent' };
  if (score >= 75) return { letter: 'B+', label: 'Very Good', tone: 'good' };
  if (score >= 70) return { letter: 'B', label: 'Good', tone: 'good' };
  if (score >= 60) return { letter: 'C+', label: 'Fairly Good', tone: 'fair' };
  if (score >= 55) return { letter: 'C', label: 'Fair', tone: 'fair' };
  if (score >= 41) return { letter: 'D', label: 'Poor', tone: 'poor' };
  return { letter: 'E', label: 'Bro really...', tone: 'poor' };
}

export function createInitialLabProgress(): LabProgress {
  const lessonRead = {} as Record<ModuleId, boolean>;
  const simulatorExplored = {} as Record<ModuleId, boolean>;
  const codelab = {} as LabProgress['codelab'];
  const challenge = {} as LabProgress['challenge'];
  const quiz = {} as LabProgress['quiz'];

  for (const id of MODULE_IDS) {
    lessonRead[id] = false;
    simulatorExplored[id] = false;
    codelab[id] = { answers: {}, passed: false, score: 0, attempts: 0 };
    challenge[id] = { code: '', passed: false, score: 0, attempts: 0 };
    quiz[id] = { bestScore: 0, lastScore: 0, lastAnswers: {}, completed: false, attempts: 0 };
  }

  return {
    lastVisitedModuleId: 1,
    lessonRead,
    simulatorExplored,
    codelab,
    challenge,
    quiz,
  };
}

export function createInitialProgress(): ProgressState {
  return {
    version: 2,
    activeLabId: 'struktur-data',
    labs: {
      'struktur-data': createInitialLabProgress(),
      algoritma: createInitialLabProgress(),
    },
  };
}

function mergeLabProgress(raw: Partial<LabProgress> | undefined): LabProgress {
  const merged = createInitialLabProgress();
  if (!raw) return merged;

  if (raw.lastVisitedModuleId && MODULE_IDS.includes(raw.lastVisitedModuleId)) {
    merged.lastVisitedModuleId = raw.lastVisitedModuleId;
  }

  for (const id of MODULE_IDS) {
    if (raw.lessonRead && typeof raw.lessonRead[id] === 'boolean') {
      merged.lessonRead[id] = raw.lessonRead[id];
    }
    if (raw.simulatorExplored && typeof raw.simulatorExplored[id] === 'boolean') {
      merged.simulatorExplored[id] = raw.simulatorExplored[id];
    }
    if (raw.codelab && raw.codelab[id]) {
      merged.codelab[id] = {
        answers: raw.codelab[id].answers || {},
        passed: Boolean(raw.codelab[id].passed),
        score: Number(raw.codelab[id].score) || 0,
        attempts: Number(raw.codelab[id].attempts) || 0,
      };
    }
    if (raw.challenge && raw.challenge[id]) {
      merged.challenge[id] = {
        code: typeof raw.challenge[id].code === 'string' ? raw.challenge[id].code : '',
        passed: Boolean(raw.challenge[id].passed),
        score: Number(raw.challenge[id].score) || 0,
        attempts: Number(raw.challenge[id].attempts) || 0,
      };
    }
    if (raw.quiz && raw.quiz[id]) {
      merged.quiz[id] = {
        bestScore: Number(raw.quiz[id].bestScore) || 0,
        lastScore: Number(raw.quiz[id].lastScore) || 0,
        lastAnswers: raw.quiz[id].lastAnswers || {},
        completed: Boolean(raw.quiz[id].completed),
        attempts: Number(raw.quiz[id].attempts) || 0,
      };
    }
  }

  return merged;
}

function loadProgress(): ProgressState {
  const fallback = createInitialProgress();
  try {
    const rawV2 = window.localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<ProgressState>;
      if (parsed && parsed.version === 2) {
        return {
          version: 2,
          activeLabId:
            parsed.activeLabId && LAB_IDS.includes(parsed.activeLabId)
              ? parsed.activeLabId
              : 'struktur-data',
          labs: {
            'struktur-data': mergeLabProgress(parsed.labs?.['struktur-data']),
            algoritma: mergeLabProgress(parsed.labs?.algoritma),
          },
        };
      }
    }

    // Seamless migration from v1 Struktur Data storage
    const rawV1 = window.localStorage.getItem(STORAGE_KEY_V1);
    if (rawV1) {
      const parsedV1 = JSON.parse(rawV1) as Partial<LabProgress> & { version?: number };
      if (parsedV1 && parsedV1.version === 1) {
        return {
          version: 2,
          activeLabId: 'struktur-data',
          labs: {
            'struktur-data': mergeLabProgress(parsedV1),
            algoritma: createInitialLabProgress(),
          },
        };
      }
    }

    return fallback;
  } catch {
    return fallback;
  }
}

export function calculateModuleScore(labProgress: LabProgress, moduleId: ModuleId): number {
  const lessonPart = labProgress.lessonRead[moduleId] ? 10 : 0;
  const simPart = labProgress.simulatorExplored[moduleId] ? 15 : 0;
  const codelabPart = Math.round((labProgress.codelab[moduleId].score / 100) * 20);
  const challengePart = Math.round((labProgress.challenge[moduleId].score / 100) * 15);
  const quizPart = Math.round((labProgress.quiz[moduleId].bestScore / 100) * 40);
  return Math.min(100, lessonPart + simPart + codelabPart + challengePart + quizPart);
}

export function countModuleMilestones(labProgress: LabProgress, moduleId: ModuleId): number {
  let done = 0;
  if (labProgress.lessonRead[moduleId] || labProgress.simulatorExplored[moduleId]) done += 1;
  if (labProgress.codelab[moduleId].passed || labProgress.challenge[moduleId].passed) done += 1;
  if (labProgress.quiz[moduleId].completed) done += 1;
  return done;
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors in restricted iframe environments
    }
  }, [progress]);

  const setActiveLab = useCallback((labId: LabId) => {
    setProgress((prev) =>
      prev.activeLabId === labId ? prev : { ...prev, activeLabId: labId }
    );
  }, []);

  const setLastVisitedModule = useCallback((labId: LabId, moduleId: ModuleId) => {
    setProgress((prev) => {
      const currentLab = prev.labs[labId];
      if (prev.activeLabId === labId && currentLab.lastVisitedModuleId === moduleId) {
        return prev;
      }
      return {
        ...prev,
        activeLabId: labId,
        labs: {
          ...prev.labs,
          [labId]: {
            ...currentLab,
            lastVisitedModuleId: moduleId,
          },
        },
      };
    });
  }, []);

  const markLessonRead = useCallback((labId: LabId, moduleId: ModuleId) => {
    setProgress((prev) => {
      if (prev.labs[labId].lessonRead[moduleId]) return prev;
      return {
        ...prev,
        labs: {
          ...prev.labs,
          [labId]: {
            ...prev.labs[labId],
            lessonRead: {
              ...prev.labs[labId].lessonRead,
              [moduleId]: true,
            },
          },
        },
      };
    });
  }, []);

  const markSimulatorExplored = useCallback((labId: LabId, moduleId: ModuleId) => {
    setProgress((prev) => {
      if (prev.labs[labId].simulatorExplored[moduleId]) return prev;
      return {
        ...prev,
        labs: {
          ...prev.labs,
          [labId]: {
            ...prev.labs[labId],
            simulatorExplored: {
              ...prev.labs[labId].simulatorExplored,
              [moduleId]: true,
            },
          },
        },
      };
    });
  }, []);

  const saveCodelabResult = useCallback(
    (
      labId: LabId,
      moduleId: ModuleId,
      answers: Record<string, string>,
      score: number,
      passed: boolean
    ) => {
      setProgress((prev) => {
        const currentLab = prev.labs[labId];
        const existing = currentLab.codelab[moduleId];
        return {
          ...prev,
          labs: {
            ...prev.labs,
            [labId]: {
              ...currentLab,
              codelab: {
                ...currentLab.codelab,
                [moduleId]: {
                  answers,
                  passed: existing.passed || passed,
                  score: Math.max(existing.score, score),
                  attempts: existing.attempts + 1,
                },
              },
            },
          },
        };
      });
    },
    []
  );

  const saveChallengeResult = useCallback(
    (labId: LabId, moduleId: ModuleId, code: string, score: number, passed: boolean) => {
      setProgress((prev) => {
        const currentLab = prev.labs[labId];
        const existing = currentLab.challenge[moduleId];
        return {
          ...prev,
          labs: {
            ...prev.labs,
            [labId]: {
              ...currentLab,
              challenge: {
                ...currentLab.challenge,
                [moduleId]: {
                  code,
                  passed: existing.passed || passed,
                  score: Math.max(existing.score, score),
                  attempts: existing.attempts + 1,
                },
              },
            },
          },
        };
      });
    },
    []
  );

  const saveQuizResult = useCallback(
    (labId: LabId, moduleId: ModuleId, score: number, lastAnswers: Record<string, number>) => {
      setProgress((prev) => {
        const currentLab = prev.labs[labId];
        const existing = currentLab.quiz[moduleId];
        return {
          ...prev,
          labs: {
            ...prev.labs,
            [labId]: {
              ...currentLab,
              quiz: {
                ...currentLab.quiz,
                [moduleId]: {
                  bestScore: Math.max(existing.bestScore, score),
                  lastScore: score,
                  lastAnswers,
                  completed: true,
                  attempts: existing.attempts + 1,
                },
              },
            },
          },
        };
      });
    },
    []
  );

  const resetLabProgress = useCallback((labId?: LabId) => {
    if (!labId) {
      const fresh = createInitialProgress();
      setProgress(fresh);
      try {
        window.localStorage.removeItem(STORAGE_KEY_V2);
        window.localStorage.removeItem(STORAGE_KEY_V1);
      } catch {
        // ignore
      }
      return;
    }
    setProgress((prev) => ({
      ...prev,
      labs: {
        ...prev.labs,
        [labId]: createInitialLabProgress(),
      },
    }));
  }, []);

  return {
    progress,
    setActiveLab,
    setLastVisitedModule,
    markLessonRead,
    markSimulatorExplored,
    saveCodelabResult,
    saveChallengeResult,
    saveQuizResult,
    resetLabProgress,
  };
}
