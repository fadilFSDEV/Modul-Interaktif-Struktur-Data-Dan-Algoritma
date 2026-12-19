import { useEffect, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  HelpCircle,
  Play,
  RotateCcw,
  Terminal,
  X,
} from 'lucide-react';
import type {
  ChallengeProgress,
  CodelabExercise,
  CodelabProgress,
  CodingChallenge,
} from '../types';

interface CodelabWorkspaceProps {
  exercises: CodelabExercise[];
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
  exercises,
  savedProgress,
  onSaveResult,
  challenge,
  challengeProgress,
  onSaveChallenge,
}: CodelabWorkspaceProps) {
  const [subTab, setSubTab] = useState<PracticeSubTab>('codelab');
  const [activeCodelabIdx, setActiveCodelabIdx] = useState<number>(0);

  const safeIdx = Math.min(activeCodelabIdx, Math.max(0, exercises.length - 1));
  const exercise = exercises[safeIdx];

  const [answers, setAnswers] = useState<Record<string, string>>(savedProgress.answers || {});
  const [checked, setChecked] = useState<boolean>(savedProgress.passed);
  const [showHints, setShowHints] = useState<boolean>(false);
  const [validationMap, setValidationMap] = useState<Record<string, boolean>>({});

  const [challengeCode, setChallengeCode] = useState<string>(
    challengeProgress.code || challenge.starterCode
  );
  const [challengeChecked, setChallengeChecked] = useState<boolean>(
    challengeProgress.passed || challengeProgress.score > 0
  );
  const [showReference, setShowReference] = useState<boolean>(false);

  useEffect(() => {
    setActiveCodelabIdx(0);
    setAnswers(savedProgress.answers || {});
    setChecked(savedProgress.passed);
    setShowHints(false);
    if (savedProgress.passed) {
      const allOk: Record<string, boolean> = {};
      for (const ex of exercises) {
        for (const id of Object.keys(ex.blanks)) {
          allOk[id] = true;
        }
      }
      setValidationMap(allOk);
    } else {
      setValidationMap({});
    }
  }, [exercises, savedProgress.passed]);

  useEffect(() => {
    setChallengeCode(challengeProgress.code || challenge.starterCode);
    setChallengeChecked(challengeProgress.passed || challengeProgress.score > 0);
    setShowReference(false);
  }, [challenge, challengeProgress.passed]);

  const blankIds = Object.keys(exercise.blanks);

  const isBlankCorrectFor = (ex: CodelabExercise, blankId: string, val: string): boolean => {
    const blank = ex.blanks[blankId];
    if (!blank) return false;
    const norm = normalizeJavaToken(val);
    return blank.acceptedAnswers.some((ans) => normalizeJavaToken(ans) === norm);
  };

  const computeOverallCodelabProgress = (nextAnswers: Record<string, string>) => {
    let totalBlanks = 0;
    let totalCorrect = 0;
    for (const ex of exercises) {
      for (const id of Object.keys(ex.blanks)) {
        totalBlanks += 1;
        if (isBlankCorrectFor(ex, id, nextAnswers[id] || '')) {
          totalCorrect += 1;
        }
      }
    }
    const overallScore = totalBlanks > 0 ? Math.round((totalCorrect / totalBlanks) * 100) : 100;
    const overallPassed = totalCorrect === totalBlanks;
    return { overallScore, overallPassed };
  };

  const handleCheckAndRun = () => {
    const map: Record<string, boolean> = { ...validationMap };
    for (const id of blankIds) {
      map[id] = isBlankCorrectFor(exercise, id, answers[id] || '');
    }
    setValidationMap(map);
    setChecked(true);
    const { overallScore, overallPassed } = computeOverallCodelabProgress(answers);
    onSaveResult(answers, overallScore, overallPassed);
  };

  const handleFillSolution = () => {
    const filled: Record<string, string> = { ...answers };
    const map: Record<string, boolean> = { ...validationMap };
    for (const id of blankIds) {
      filled[id] = exercise.blanks[id].acceptedAnswers[0];
      map[id] = true;
    }
    setAnswers(filled);
    setValidationMap(map);
    setChecked(true);
    const { overallScore, overallPassed } = computeOverallCodelabProgress(filled);
    onSaveResult(filled, overallScore, overallPassed);
  };

  const handleResetCodelab = () => {
    const nextAnswers = { ...answers };
    const nextMap = { ...validationMap };
    for (const id of blankIds) {
      delete nextAnswers[id];
      delete nextMap[id];
    }
    setAnswers(nextAnswers);
    setValidationMap(nextMap);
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

  const correctCount = blankIds.filter((id) => validationMap[id]).length;
  const allCurrentChecked = blankIds.every((id) => id in validationMap);
  const allPassed = checked && allCurrentChecked && correctCount === blankIds.length;

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-3 border-b border-app-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-app-border bg-app-surface p-1">
          <button
            type="button"
            onClick={() => setSubTab('codelab')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
              subTab === 'codelab'
                ? 'bg-app-elevated font-semibold text-app-ink ring-1 ring-app-border-strong'
                : 'text-app-muted hover:text-app-ink'
            }`}
          >
            <span className="font-mono text-xs text-app-accent">01</span>
            Codelab Isi Kode ({exercises.length})
            {savedProgress.passed && (
              <span className="font-mono text-[11px] font-semibold text-app-success">✓</span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('challenge')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
              subTab === 'challenge'
                ? 'bg-app-elevated font-semibold text-app-ink ring-1 ring-app-border-strong'
                : 'text-app-muted hover:text-app-ink'
            }`}
          >
            <span className="font-mono text-xs text-app-accent">02</span>
            Tantangan Demo Praktikum
            {challengeProgress.passed && (
              <span className="font-mono text-[11px] font-semibold text-app-success">✓</span>
            )}
          </button>
        </div>

        <div className="font-mono text-xs text-app-muted tabular-nums">
          Bobot: Codelab <span className="text-app-brand font-semibold">20%</span> · Demo{' '}
          <span className="text-app-brand font-semibold">15%</span>
        </div>
      </div>

      {subTab === 'codelab' ? (
        <div className="space-y-6">
          {exercises.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              {exercises.map((ex, idx) => {
                const exBlankIds = Object.keys(ex.blanks);
                const exSolved = exBlankIds.every((id) =>
                  isBlankCorrectFor(ex, id, answers[id] || '')
                );
                const isSelected = idx === safeIdx;
                return (
                  <button
                    key={ex.fileName + idx}
                    type="button"
                    onClick={() => {
                      setActiveCodelabIdx(idx);
                      setShowHints(false);
                    }}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'border-app-brand bg-app-primary text-white'
                        : 'border-app-border bg-app-surface text-app-body hover:border-app-border-strong hover:bg-app-elevated'
                    }`}
                  >
                    <span className="font-mono font-semibold">Codelab {idx + 1}</span>
                    <span className={isSelected ? 'text-white/85' : 'text-app-muted'}>
                      ({ex.fileName})
                    </span>
                    {exSolved && (
                      <Check
                        className={`h-3.5 w-3.5 ${isSelected ? 'text-emerald-200' : 'text-app-success'}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div className="app-card-shadow rounded-2xl border border-app-border bg-app-surface p-5 sm:p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-1.5 max-w-3xl">
                <div className="font-mono text-xs text-app-accent tabular-nums">
                  {exercise.fileName} · {blankIds.length} bagian rumpang harus dilengkapi
                </div>
                <h3 className="font-serif text-2xl font-semibold tracking-tight text-app-ink">
                  {exercise.title}
                </h3>
                <p className="text-sm leading-relaxed text-app-body">{exercise.context}</p>
                {exercise.instructions && (
                  <p className="text-xs leading-relaxed text-app-muted">{exercise.instructions}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowHints((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-app-border-strong bg-app-elevated px-3 py-2 text-xs font-medium text-app-body hover:border-app-brand hover:text-app-ink whitespace-nowrap cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-app-accent" />
                  {showHints ? 'Tutup Petunjuk' : 'Petunjuk'}
                </button>
                <button
                  type="button"
                  onClick={handleFillSolution}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-app-border-strong bg-app-elevated px-3 py-2 text-xs font-medium text-app-body hover:border-app-brand hover:text-app-ink whitespace-nowrap cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 text-app-brand" /> Isi Solusi
                </button>
                <button
                  type="button"
                  onClick={handleResetCodelab}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-app-border bg-app-elevated/70 px-3 py-2 text-xs font-medium text-app-muted hover:text-app-ink whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
                <button
                  type="button"
                  onClick={handleCheckAndRun}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-app-primary px-4 py-2 text-xs font-semibold text-white hover:bg-app-primary-hover whitespace-nowrap cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" /> Periksa &amp; Jalankan
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 overflow-hidden rounded-xl border border-[#1E293B] bg-[#070B14]">
              <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#0F172A] px-4 py-2.5 font-mono text-xs text-slate-300">
                <span>{exercise.fileName}</span>
                <span className="tabular-nums text-slate-400">
                  {checked && allCurrentChecked
                    ? `${correctCount}/${blankIds.length} benar`
                    : `${blankIds.filter((id) => (answers[id] || '').trim().length > 0).length}/${blankIds.length} terisi`}
                </span>
              </div>

              <div className="overflow-x-auto p-4 font-mono text-[13px] leading-7 text-slate-100">
                {exercise.lines.map((line) => (
                  <div key={line.lineNumber} className="flex items-baseline min-w-max">
                    <span className="w-8 shrink-0 select-none pr-3 text-right text-xs text-slate-500 tabular-nums">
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
                            style={{
                              width: `${Math.max((blank.widthCh || 10) + 2, value.length + 3)}ch`,
                            }}
                            className={`mx-0.5 inline-block rounded border px-1.5 py-0 font-mono text-[13px] leading-6 transition-colors focus:outline-none ${
                              hasResult
                                ? isValid
                                  ? 'border-emerald-400 bg-emerald-950/90 text-emerald-200'
                                  : 'border-rose-400 bg-rose-950/90 text-rose-200'
                                : 'border-amber-400/70 bg-slate-800 text-amber-200 focus:border-amber-300'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-5">
              <div className="overflow-hidden rounded-xl border border-app-border bg-app-surface">
                <div className="flex items-center justify-between border-b border-app-border bg-app-elevated px-4 py-2.5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-app-ink">
                    <Terminal className="h-3.5 w-3.5 text-app-brand" />
                    Konsol Output Java
                  </div>
                  {checked && allCurrentChecked && (
                    <span
                      className={`font-mono text-xs font-semibold ${
                        allPassed ? 'text-app-success' : 'text-app-danger'
                      }`}
                    >
                      {allPassed ? 'Lulus 100%' : 'Perlu Perbaikan'}
                    </span>
                  )}
                </div>

                <div className="min-h-[200px] overflow-x-auto bg-[#070B14] p-4 font-mono text-xs leading-6 text-slate-200">
                  {!checked || !allCurrentChecked ? (
                    <div className="text-slate-400">
                      Lengkapi seluruh bagian rumpang pada editor di sebelah kiri, lalu klik{' '}
                      <span className="text-amber-300">Periksa &amp; Jalankan</span> untuk menguji
                      keluaran program.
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
                    <div className="space-y-2.5">
                      <div className="font-semibold text-rose-400">
                        CompilationError: {blankIds.length - correctCount} bagian kode belum tepat.
                      </div>
                      <ul className="space-y-1.5 text-slate-300">
                        {blankIds
                          .filter((id) => !validationMap[id])
                          .map((id) => (
                            <li key={id} className="text-xs leading-relaxed">
                              — <span className="text-amber-300">{id.toUpperCase()}</span>:{' '}
                              {exercise.blanks[id].hint}
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {showHints && (
                <div className="rounded-xl border border-app-border bg-app-surface p-5">
                  <div className="text-sm font-semibold text-app-ink">Catatan Petunjuk</div>
                  <ul className="mt-3 divide-y divide-app-border text-xs text-app-body">
                    {blankIds.map((id, i) => (
                      <li key={id} className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0">
                        <span className="font-mono text-[11px] font-semibold text-app-accent tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="leading-relaxed">{exercise.blanks[id].hint}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="app-card-shadow rounded-2xl border border-app-border bg-app-surface p-5 sm:p-6 space-y-5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-1.5 max-w-3xl">
                <div className="font-mono text-xs font-semibold text-app-accent">
                  Demo / Tugas Praktikum · {challenge.projectName}
                </div>
                <h3 className="font-serif text-2xl font-semibold tracking-tight text-app-ink">
                  {challenge.title}
                </h3>
                <p className="text-sm leading-relaxed text-app-body">{challenge.scenario}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowReference((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-app-border-strong bg-app-elevated px-3 py-2 text-xs font-medium text-app-body hover:border-app-brand hover:text-app-ink whitespace-nowrap cursor-pointer"
                >
                  {showReference ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-app-brand" /> Tutup Referensi
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5 text-app-brand" /> Referensi Solusi
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetChallenge}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-app-border bg-app-elevated/70 px-3 py-2 text-xs font-medium text-app-muted hover:text-app-ink whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Template
                </button>
                <button
                  type="button"
                  onClick={handleCheckChallenge}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-app-primary px-4 py-2 text-xs font-semibold text-white hover:bg-app-primary-hover whitespace-nowrap cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" /> Periksa Solusi
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-app-border bg-app-elevated/75 px-5 py-4">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-app-brand">
                Spesifikasi Wajib Implementasi (Sesuai Modul Praktikum)
              </div>
              <ol className="mt-2.5 grid gap-2 text-xs text-app-body sm:grid-cols-2">
                {challenge.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-[11px] font-semibold text-app-accent tabular-nums mt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed">{req}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#070B14]">
                <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#0F172A] px-4 py-2.5 font-mono text-xs text-slate-300">
                  <span>Editor Kode Java — Tantangan Demo Praktikum</span>
                  <span className="text-slate-400 tabular-nums">
                    {challengeCode.split('\n').length} baris
                  </span>
                </div>
                <textarea
                  value={challengeCode}
                  onChange={(e) => setChallengeCode(e.target.value)}
                  spellCheck={false}
                  rows={20}
                  aria-label="Editor kode Java untuk Tantangan Coding Praktikum"
                  className="w-full resize-y bg-[#070B14] p-4 font-mono text-[13px] leading-6 text-slate-100 focus:outline-none"
                />
              </div>

              {showReference && (
                <div className="overflow-hidden rounded-xl border border-app-border-strong bg-app-surface">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-app-border bg-app-elevated px-4 py-2.5">
                    <span className="text-xs font-semibold text-app-ink">
                      Referensi Solusi Java — pelajari struktur logikanya sebelum menyalin
                    </span>
                    <button
                      type="button"
                      onClick={handleUseReference}
                      className="rounded-lg border border-app-brand bg-app-surface px-3 py-1 text-xs font-medium text-app-brand hover:bg-app-primary hover:text-white transition-colors cursor-pointer"
                    >
                      Salin ke Editor &amp; Uji
                    </button>
                  </div>
                  <pre className="overflow-x-auto bg-[#070B14] p-4 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{challenge.solutionCode}</code>
                  </pre>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-5">
              <div className="overflow-hidden rounded-xl border border-app-border bg-app-surface">
                <div className="flex items-center justify-between border-b border-app-border bg-app-elevated px-4 py-3">
                  <span className="text-xs font-semibold text-app-ink">
                    Rubrik Pengecekan Otomatis
                  </span>
                  <span
                    className={`font-mono text-xs font-bold tabular-nums ${
                      challengeEval.passed ? 'text-app-success' : 'text-app-brand'
                    }`}
                  >
                    {challengeEval.passedCount}/{challengeEval.results.length} ·{' '}
                    {challengeEval.score}%
                  </span>
                </div>
                <ul className="divide-y divide-app-border">
                  {challengeEval.results.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 px-4 py-3 text-xs"
                    >
                      <span className="leading-snug text-app-body">{item.label}</span>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium ${
                          item.matched
                            ? 'text-app-success'
                            : challengeChecked
                              ? 'text-app-danger'
                              : 'text-app-muted'
                        }`}
                      >
                        {item.matched ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Terpenuhi
                          </>
                        ) : challengeChecked ? (
                          <>
                            <X className="h-3.5 w-3.5" /> Belum
                          </>
                        ) : (
                          'Menunggu'
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-xl border border-app-border bg-app-surface">
                <div className="flex items-center justify-between border-b border-app-border bg-app-elevated px-4 py-2.5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-app-ink">
                    <Terminal className="h-3.5 w-3.5 text-app-brand" />
                    Simulasi Output Proyek
                  </div>
                  {challengeChecked && challengeEval.passed && (
                    <span className="font-mono text-xs font-semibold text-app-success">
                      Terverifikasi
                    </span>
                  )}
                </div>
                <div className="overflow-x-auto bg-[#070B14] p-4 font-mono text-xs leading-6 text-slate-200">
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
                      Penuhi seluruh kriteria rubrik di atas lalu klik{' '}
                      <span className="text-amber-300">Periksa Solusi</span> untuk memverifikasi
                      kelulusan (+15 poin).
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
