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
    <div className="space-y-8">
      {/* Editorial Underlined Sub-Tab Switcher */}
      <div className="flex flex-col gap-3 border-b border-[#E5E7EB] sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-6 overflow-x-auto">
          <button
            type="button"
            onClick={() => setSubTab('codelab')}
            className={`relative inline-flex items-center gap-2 pb-3 text-sm whitespace-nowrap transition-colors cursor-pointer ${
              subTab === 'codelab'
                ? 'font-semibold text-[#0F2942] border-b-2 border-[#0F2942] -mb-[1px]'
                : 'font-medium text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            <span className="font-mono text-xs text-[#B45309]">01</span>
            Codelab Isi Kode
            {savedProgress.passed && (
              <span className="font-mono text-[11px] font-medium text-[#15803D]">(Selesai)</span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setSubTab('challenge')}
            className={`relative inline-flex items-center gap-2 pb-3 text-sm whitespace-nowrap transition-colors cursor-pointer ${
              subTab === 'challenge'
                ? 'font-semibold text-[#0F2942] border-b-2 border-[#0F2942] -mb-[1px]'
                : 'font-medium text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            <span className="font-mono text-xs text-[#B45309]">02</span>
            Tantangan Coding Praktikum
            {challengeProgress.passed && (
              <span className="font-mono text-[11px] font-medium text-[#15803D]">(Selesai)</span>
            )}
          </button>
        </div>

        <div className="pb-3 font-mono text-xs text-[#6B7280] tabular-nums">
          Bobot: Codelab <span className="text-[#111827] font-medium">20%</span> · Tantangan{' '}
          <span className="text-[#111827] font-medium">15%</span>
        </div>
      </div>

      {subTab === 'codelab' ? (
        <div className="space-y-6">
          {/* Open-Canvas Brief & Controls */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1.5 max-w-3xl">
              <div className="font-mono text-xs text-[#6B7280] tabular-nums">
                {exercise.fileName} · {blankIds.length} bagian kode harus dilengkapi
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111827]">
                {exercise.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4B5563]">{exercise.context}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowHints((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-medium text-[#374151] hover:border-[#9CA3AF] hover:text-[#111827] whitespace-nowrap cursor-pointer"
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#B45309]" />
                {showHints ? 'Tutup Petunjuk' : 'Petunjuk'}
              </button>
              <button
                type="button"
                onClick={handleFillSolution}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-medium text-[#374151] hover:border-[#9CA3AF] hover:text-[#111827] whitespace-nowrap cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5 text-[#0F2942]" /> Isi Solusi
              </button>
              <button
                type="button"
                onClick={handleResetCodelab}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-medium text-[#374151] hover:border-[#9CA3AF] hover:text-[#111827] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={handleCheckAndRun}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#193B5C] whitespace-nowrap cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" /> Periksa &amp; Jalankan
              </button>
            </div>
          </div>

          {/* Main Split: Code Editor + Console / Hints */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* Java Code Canvas */}
            <div className="lg:col-span-8 overflow-hidden rounded-md border border-[#1F2937] bg-[#111827]">
              <div className="flex items-center justify-between border-b border-[#1F2937] bg-[#0B1220] px-4 py-2.5 font-mono text-xs text-slate-300">
                <span>{exercise.fileName}</span>
                <span className="tabular-nums text-slate-400">
                  {checked
                    ? `${correctCount}/${blankIds.length} benar`
                    : `${Object.values(answers).filter((v) => v.trim().length > 0).length}/${blankIds.length} terisi`}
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
                            style={{ width: `${Math.max((blank.widthCh || 10) + 2, value.length + 3)}ch` }}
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

            {/* Right Panel: Terminal Output + Progressive Hints */}
            <div className="lg:col-span-4 space-y-6">
              {/* Terminal Output */}
              <div className="overflow-hidden rounded-md border border-[#E5E7EB]">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F7F8FA] px-4 py-2.5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#111827]">
                    <Terminal className="h-3.5 w-3.5 text-[#0F2942]" />
                    Konsol Java
                  </div>
                  {checked && (
                    <span
                      className={`font-mono text-xs font-semibold ${
                        allPassed ? 'text-[#15803D]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {allPassed ? 'Lulus 100%' : 'Perlu Perbaikan'}
                    </span>
                  )}
                </div>

                <div className="min-h-[200px] overflow-x-auto bg-[#111827] p-4 font-mono text-xs leading-6 text-slate-200">
                  {!checked ? (
                    <div className="text-slate-400">
                      Lengkapi seluruh bagian rumpang pada editor di sebelah kiri, lalu pilih{' '}
                      <span className="text-amber-300">Periksa &amp; Jalankan</span> untuk menguji keluaran program.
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

              {/* Hints Panel */}
              {showHints && (
                <div className="border-t-2 border-[#0F2942] bg-[#F7F8FA] p-5">
                  <div className="text-sm font-semibold text-[#111827]">Catatan Petunjuk</div>
                  <ul className="mt-3 divide-y divide-[#E5E7EB] text-xs text-[#374151]">
                    {blankIds.map((id, i) => (
                      <li key={id} className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0">
                        <span className="font-mono text-[11px] font-semibold text-[#B45309] tabular-nums">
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
        /* Sub-tab 2: Tantangan Coding Praktikum */
        <div className="space-y-6">
          {/* Open-Canvas Challenge Brief */}
          <div className="space-y-5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-1.5 max-w-3xl">
                <div className="font-mono text-xs font-medium text-[#B45309]">
                  Studi Kasus Praktikum · {challenge.projectName}
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111827]">
                  {challenge.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B5563]">{challenge.scenario}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowReference((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-medium text-[#374151] hover:border-[#9CA3AF] hover:text-[#111827] whitespace-nowrap cursor-pointer"
                >
                  {showReference ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-[#0F2942]" /> Tutup Referensi
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[#0F2942]" /> Referensi Solusi
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetChallenge}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-medium text-[#374151] hover:border-[#9CA3AF] hover:text-[#111827] whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Template
                </button>
                <button
                  type="button"
                  onClick={handleCheckChallenge}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#193B5C] whitespace-nowrap cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" /> Periksa Solusi
                </button>
              </div>
            </div>

            {/* Specifications Strip */}
            <div className="border-y border-[#E5E7EB] bg-[#F7F8FA] px-5 py-4">
              <div className="text-xs font-semibold text-[#0F2942]">
                Spesifikasi Wajib Implementasi
              </div>
              <ol className="mt-2.5 grid gap-2 text-xs text-[#374151] sm:grid-cols-2">
                {challenge.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-[11px] font-semibold text-[#B45309] tabular-nums mt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed">{req}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Code Editor + Rubric Checker */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="overflow-hidden rounded-md border border-[#1F2937] bg-[#111827]">
                <div className="flex items-center justify-between border-b border-[#1F2937] bg-[#0B1220] px-4 py-2.5 font-mono text-xs text-slate-300">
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
                  className="w-full resize-y bg-[#111827] p-4 font-mono text-[13px] leading-6 text-slate-100 focus:outline-none"
                />
              </div>

              {showReference && (
                <div className="overflow-hidden rounded-md border border-[#D1D5DB]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#F7F8FA] px-4 py-2.5">
                    <span className="text-xs font-semibold text-[#111827]">
                      Referensi Solusi Java — pelajari struktur logikanya sebelum menyalin
                    </span>
                    <button
                      type="button"
                      onClick={handleUseReference}
                      className="rounded-md border border-[#0F2942] bg-white px-3 py-1 text-xs font-medium text-[#0F2942] hover:bg-[#0F2942] hover:text-white transition-colors cursor-pointer"
                    >
                      Salin ke Editor &amp; Uji
                    </button>
                  </div>
                  <pre className="overflow-x-auto bg-[#111827] p-4 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{challenge.solutionCode}</code>
                  </pre>
                </div>
              )}
            </div>

            {/* Right Panel: Hairline Rubric Ledger & Expected Output */}
            <div className="lg:col-span-4 space-y-6">
              <div className="border-t-2 border-[#0F2942] border-x border-b border-[#E5E7EB] bg-white">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F7F8FA] px-4 py-3">
                  <span className="text-xs font-semibold text-[#111827]">
                    Rubrik Pengecekan Otomatis
                  </span>
                  <span
                    className={`font-mono text-xs font-bold tabular-nums ${
                      challengeEval.passed ? 'text-[#15803D]' : 'text-[#0F2942]'
                    }`}
                  >
                    {challengeEval.passedCount}/{challengeEval.results.length} · {challengeEval.score}%
                  </span>
                </div>
                <ul className="divide-y divide-[#E5E7EB]">
                  {challengeEval.results.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 px-4 py-3 text-xs"
                    >
                      <span className="leading-snug text-[#1F2937]">{item.label}</span>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium ${
                          item.matched
                            ? 'text-[#15803D]'
                            : challengeChecked
                            ? 'text-[#B91C1C]'
                            : 'text-[#6B7280]'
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

              <div className="overflow-hidden rounded-md border border-[#E5E7EB]">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F7F8FA] px-4 py-2.5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#111827]">
                    <Terminal className="h-3.5 w-3.5 text-[#0F2942]" />
                    Simulasi Output Proyek
                  </div>
                  {challengeChecked && challengeEval.passed && (
                    <span className="font-mono text-xs font-semibold text-[#15803D]">
                      Terverifikasi
                    </span>
                  )}
                </div>
                <div className="overflow-x-auto bg-[#111827] p-4 font-mono text-xs leading-6 text-slate-200">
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
                      <span className="text-amber-300">Periksa Solusi</span> untuk memverifikasi kelulusan (+15 poin).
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
