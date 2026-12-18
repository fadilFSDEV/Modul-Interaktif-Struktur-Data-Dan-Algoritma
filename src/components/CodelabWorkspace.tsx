import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  HelpCircle,
  Play,
  RotateCcw,
  Terminal,
  Trophy,
  XCircle,
} from 'lucide-react';
import type {
  ChallengeProgress,
  CodelabExercise,
  CodelabProgress,
  CodingChallenge,
} from '../types';

interface CodelabWorkspaceProps {
  exercise: CodelabExercise;
  savedProgress: CodelabProgress;
  onSaveResult: (answers: Record<string, string>, score: number, passed: boolean) => void;
  challenge: CodingChallenge;
  challengeProgress: ChallengeProgress;
  onSaveChallenge: (code: string, score: number, passed: boolean) => void;
}

type PracticeSubTab = 'codelab' | 'challenge';

function normalizeJavaToken(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').replace(/\s*([();,<>.])\s*/g, '$1');
}

function evaluateChallengeRules(code: string, challenge: CodingChallenge) {
  const results = challenge.rules.map((rule) => {
    const matched = rule.anyPatterns.some((pattern) => {
      try {
        return new RegExp(pattern, 'i').test(code);
      } catch {
        return code.toLowerCase().includes(pattern.toLowerCase());
      }
    });
    return { id: rule.id, label: rule.label, matched };
  });
  const passedCount = results.filter((r) => r.matched).length;
  const total = results.length || 1;
  const score = Math.round((passedCount / total) * 100);
  const passed = passedCount === results.length;
  return { results, passedCount, score, passed };
}

export function CodelabWorkspace({
  exercise,
  savedProgress,
  onSaveResult,
  challenge,
  challengeProgress,
  onSaveChallenge,
}: CodelabWorkspaceProps) {
  const [subTab, setSubTab] = useState<PracticeSubTab>('codelab');

  // Sub-tab 1: Fill-in-the-blank Codelab state
  const [answers, setAnswers] = useState<Record<string, string>>(savedProgress.answers || {});
  const [checked, setChecked] = useState<boolean>(savedProgress.passed);
  const [showHints, setShowHints] = useState<boolean>(false);
  const [validationMap, setValidationMap] = useState<Record<string, boolean>>({});

  // Sub-tab 2: Coding Challenge state
  const [challengeCode, setChallengeCode] = useState<string>(
    challengeProgress.code || challenge.starterCode
  );
  const [challengeChecked, setChallengeChecked] = useState<boolean>(
    challengeProgress.passed || challengeProgress.score > 0
  );
  const [showReference, setShowReference] = useState<boolean>(false);

  useEffect(() => {
    setAnswers(savedProgress.answers || {});
    setChecked(savedProgress.passed);
    setShowHints(false);
    if (savedProgress.passed) {
      const allOk: Record<string, boolean> = {};
      for (const id of Object.keys(exercise.blanks)) {
        allOk[id] = true;
      }
      setValidationMap(allOk);
    } else {
      setValidationMap({});
    }
  }, [exercise, savedProgress.passed]);

  useEffect(() => {
    setChallengeCode(challengeProgress.code || challenge.starterCode);
    setChallengeChecked(challengeProgress.passed || challengeProgress.score > 0);
    setShowReference(false);
  }, [challenge, challengeProgress.passed]);

  const blankIds = Object.keys(exercise.blanks);

  const isBlankCorrect = (blankId: string, val: string): boolean => {
    const blank = exercise.blanks[blankId];
    if (!blank) return false;
    const norm = normalizeJavaToken(val);
    return blank.acceptedAnswers.some((ans) => normalizeJavaToken(ans) === norm);
  };

  const handleCheckAndRun = () => {
    const map: Record<string, boolean> = {};
    let correctCount = 0;
    for (const id of blankIds) {
      const ok = isBlankCorrect(id, answers[id] || '');
      map[id] = ok;
      if (ok) correctCount += 1;
    }
    const score = Math.round((correctCount / blankIds.length) * 100);
    const passed = correctCount === blankIds.length;
    setValidationMap(map);
    setChecked(true);
    onSaveResult(answers, score, passed);
  };

  const handleFillSolution = () => {
    const filled: Record<string, string> = {};
    const map: Record<string, boolean> = {};
    for (const id of blankIds) {
      filled[id] = exercise.blanks[id].acceptedAnswers[0];
      map[id] = true;
    }
    setAnswers(filled);
    setValidationMap(map);
    setChecked(true);
    onSaveResult(filled, 100, true);
  };

  const handleResetCodelab = () => {
    setAnswers({});
    setValidationMap({});
    setChecked(false);
    setShowHints(false);
  };

  const challengeEval = evaluateChallengeRules(challengeCode, challenge);

  const handleCheckChallenge = () => {
    setChallengeChecked(true);
    onSaveChallenge(challengeCode, challengeEval.score, challengeEval.passed);
  };

  const handleResetChallenge = () => {
    setChallengeCode(challenge.starterCode);
    setChallengeChecked(false);
    setShowReference(false);
  };

  const handleUseReference = () => {
    setChallengeCode(challenge.solutionCode);
    const evalRef = evaluateChallengeRules(challenge.solutionCode, challenge);
    setChallengeChecked(true);
    onSaveChallenge(challenge.solutionCode, evalRef.score, evalRef.passed);
  };

  const correctCount = Object.values(validationMap).filter(Boolean).length;
  const allPassed = checked && correctCount === blankIds.length;

  return (
    <div className="space-y-6">
      {/* Sub-Tab Segmented Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setSubTab('codelab')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              subTab === 'codelab'
                ? 'bg-[#1E3A5F] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            1. Codelab Isi Kode
            {savedProgress.passed && (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('challenge')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              subTab === 'challenge'
                ? 'bg-[#1E3A5F] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Trophy className="h-3.5 w-3.5" />
            2. Tantangan Coding Praktikum
            {challengeProgress.passed && (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            )}
          </button>
        </div>

        <div className="text-xs text-slate-500 tabular-nums">
          Bobot Praktik: Codelab <strong className="text-slate-800">20%</strong> · Tantangan Coding{' '}
          <strong className="text-slate-800">15%</strong>
        </div>
      </div>

      {subTab === 'codelab' ? (
        <div className="space-y-6">
          {/* Header & Instructions */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#475569]">
                {exercise.fileName} · {blankIds.length} bagian kode harus dilengkapi
              </div>
              <h3 className="text-xl font-bold text-[#0F172A]">{exercise.title}</h3>
              <p className="text-sm text-[#475569] max-w-3xl">{exercise.context}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowHints((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-medium text-[#334155] whitespace-nowrap cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#D97706]" />
                {showHints ? 'Sembunyikan Petunjuk' : 'Lihat Petunjuk'}
              </button>
              <button
                type="button"
                onClick={handleFillSolution}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-medium text-[#334155] whitespace-nowrap cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#1D4ED8]" /> Isi Solusi
              </button>
              <button
                type="button"
                onClick={handleResetCodelab}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-medium text-[#334155] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={handleCheckAndRun}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E3A5F] hover:bg-[#162C49] text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" /> Periksa &amp; Jalankan
              </button>
            </div>
          </div>

          {/* Main Split: Code Editor + Console / Hints */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Java Code Canvas */}
            <div className="lg:col-span-8 bg-[#0F172A] rounded-xl border border-slate-800 overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs text-slate-300 font-mono">
                <span>{exercise.fileName}</span>
                <span className="tabular-nums text-slate-400">
                  {checked
                    ? `${correctCount}/${blankIds.length} benar`
                    : `${Object.values(answers).filter((v) => v.trim().length > 0).length}/${blankIds.length} terisi`}
                </span>
              </div>

              <div className="p-4 overflow-x-auto font-mono text-[13px] leading-7 text-slate-100">
                {exercise.lines.map((line) => (
                  <div key={line.lineNumber} className="flex items-baseline min-w-max">
                    <span className="w-8 shrink-0 select-none text-right pr-3 text-slate-500 text-xs tabular-nums">
                      {line.lineNumber}
                    </span>
                    <div className="whitespace-pre">
                      {line.parts.map((part, idx) => {
                        if (part.type === 'text') {
                          return <span key={idx}>{part.value}</span>;
                        }
                        const blank = exercise.blanks[part.blankId];
                        const value = answers[part.blankId] || '';
                        const hasResult = checked && part.blankId in validationMap;
                        const isValid = validationMap[part.blankId];

                        return (
                          <input
                            key={part.blankId}
                            type="text"
                            value={value}
                            onChange={(e) => {
                              setAnswers((prev) => ({ ...prev, [part.blankId]: e.target.value }));
                              if (checked) {
                                setChecked(false);
                              }
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleCheckAndRun();
                            }}
                            placeholder={blank.placeholder}
                            aria-label={`Isian kode ${part.blankId}: ${blank.hint}`}
                            style={{ width: `${Math.max((blank.widthCh || 10) + 2, value.length + 3)}ch` }}
                            className={`inline-block mx-0.5 px-1.5 py-0 rounded border font-mono text-[13px] leading-6 focus:outline-none transition-colors ${
                              hasResult
                                ? isValid
                                  ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                                  : 'bg-red-950/90 border-red-400 text-red-200'
                                : 'bg-slate-800 border-amber-400/70 text-amber-200 focus:border-amber-300 focus:bg-slate-800'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Panel: Terminal Output + Progressive Hints */}
            <div className="lg:col-span-4 space-y-5">
              {/* Terminal Output */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                    <Terminal className="w-4 h-4 text-[#1E3A5F]" /> Output Konsol Java
                  </div>
                  {checked && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        allPassed ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {allPassed ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Lulus 100%
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3.5 h-3.5" /> Perlu Perbaikan
                        </>
                      )}
                    </span>
                  )}
                </div>

                <div className="bg-[#0F172A] text-slate-200 p-4 font-mono text-xs leading-6 min-h-[190px] overflow-x-auto">
                  {!checked ? (
                    <div className="text-slate-400">
                      Lengkapi seluruh kolom berwarna kuning pada editor kode di sebelah kiri, lalu klik{' '}
                      <span className="text-amber-300">Periksa &amp; Jalankan</span> untuk melihat hasil eksekusi program.
                    </div>
                  ) : allPassed ? (
                    <div className="space-y-0.5 text-emerald-300">
                      {exercise.expectedOutput.map((outLine, i) => (
                        <div key={i} className="whitespace-pre">
                          {outLine || ' '}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-rose-400 font-semibold">
                        CompilationError: {blankIds.length - correctCount} bagian kode belum tepat.
                      </div>
                      <ul className="space-y-1.5 text-slate-300">
                        {blankIds
                          .filter((id) => !validationMap[id])
                          .map((id) => (
                            <li key={id} className="text-xs">
                              • Bagian <span className="text-amber-300">{id.toUpperCase()}</span>:{' '}
                              {exercise.blanks[id].hint}
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Hints Drawer */}
              {showHints && (
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-3">
                  <div className="text-sm font-bold text-[#0F172A]">Petunjuk Pengerjaan</div>
                  <ul className="space-y-2 text-xs text-[#334155]">
                    {blankIds.map((id, i) => (
                      <li key={id} className="pb-2 border-b border-[#F1F5F9] last:border-0 last:pb-0">
                        <span className="font-mono font-semibold text-[#1E3A5F]">Isian #{i + 1}:</span>{' '}
                        {exercise.blanks[id].hint}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Sub-tab 2: Tantangan Coding Praktikum */
        <div className="space-y-6">
          {/* Challenge Brief Header */}
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 space-y-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#D97706]">
                  Tantangan Proyek · {challenge.projectName}
                </div>
                <h3 className="text-xl font-bold text-[#0F172A]">{challenge.title}</h3>
                <p className="max-w-3xl text-sm leading-relaxed text-[#475569]">
                  {challenge.scenario}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowReference((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#334155] whitespace-nowrap hover:bg-[#F8FAFC] cursor-pointer"
                >
                  {showReference ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-[#1D4ED8]" /> Sembunyikan Referensi
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[#1D4ED8]" /> Lihat Referensi Solusi
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetChallenge}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#334155] whitespace-nowrap hover:bg-[#F8FAFC] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Template
                </button>
                <button
                  type="button"
                  onClick={handleCheckChallenge}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A5F] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#162C49] cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" /> Periksa Solusi Tantangan
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold text-[#1E3A5F]">
                Spesifikasi Wajib Implementasi:
              </div>
              <ul className="mt-2 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                {challenge.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]" />
                    <span className="leading-relaxed">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Code Editor + Rubric Checker */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]">
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5 font-mono text-xs text-slate-300">
                  <span>Editor Kode Java — Tantangan Praktikum</span>
                  <span className="text-slate-400 tabular-nums">
                    {challengeCode.split('\n').length} baris
                  </span>
                </div>
                <textarea
                  value={challengeCode}
                  onChange={(e) => setChallengeCode(e.target.value)}
                  spellCheck={false}
                  rows={18}
                  aria-label="Editor kode Java untuk Tantangan Coding Praktikum"
                  className="w-full resize-y bg-[#0F172A] p-4 font-mono text-[13px] leading-6 text-slate-100 focus:outline-none"
                />
              </div>

              {showReference && (
                <div className="overflow-hidden rounded-xl border border-amber-200 bg-white">
                  <div className="flex items-center justify-between border-b border-amber-200 bg-amber-50 px-4 py-2.5">
                    <span className="text-xs font-bold text-amber-900">
                      Referensi Solusi Java (Pelajari logikanya sebelum menyalin)
                    </span>
                    <button
                      type="button"
                      onClick={handleUseReference}
                      className="rounded-lg bg-[#D97706] px-3 py-1 text-[11px] font-semibold text-white hover:bg-amber-600 cursor-pointer"
                    >
                      Salin ke Editor &amp; Uji
                    </button>
                  </div>
                  <pre className="overflow-x-auto bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{challenge.solutionCode}</code>
                  </pre>
                </div>
              )}
            </div>

            {/* Right Panel: Rubric Checklist & Expected Output */}
            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                    <Trophy className="h-4 w-4 text-[#D97706]" />
                    Rubrik Pengecekan Otomatis
                  </div>
                  <span
                    className={`font-mono text-xs font-bold tabular-nums ${
                      challengeEval.passed ? 'text-emerald-700' : 'text-[#1E3A5F]'
                    }`}
                  >
                    {challengeEval.score}%
                  </span>
                </div>
                <div className="p-4 space-y-2.5">
                  {challengeEval.results.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-start gap-2.5 rounded-lg border p-2.5 text-xs ${
                        item.matched
                          ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                          : challengeChecked
                          ? 'border-rose-200 bg-rose-50/70 text-rose-950'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {item.matched ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      ) : challengeChecked ? (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span className="leading-snug">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                    <Terminal className="h-4 w-4 text-[#1E3A5F]" />
                    Simulasi Output Proyek
                  </div>
                  {challengeChecked && challengeEval.passed && (
                    <span className="text-xs font-semibold text-emerald-700">Terverifikasi</span>
                  )}
                </div>
                <div className="bg-[#0F172A] p-4 font-mono text-xs leading-6 text-slate-200 overflow-x-auto">
                  {challengeChecked && challengeEval.passed ? (
                    <div className="space-y-0.5 text-emerald-300">
                      {challenge.expectedOutput.map((line, i) => (
                        <div key={i} className="whitespace-pre">
                          {line || ' '}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-slate-400">
                      Lengkapi kode Java sesuai seluruh rubrik di atas lalu klik{' '}
                      <span className="text-amber-300">Periksa Solusi Tantangan</span> untuk memverifikasi kelulusan (+15 poin).
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
