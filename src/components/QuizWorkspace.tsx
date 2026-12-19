import { useEffect, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import type { LabId, QuizProgress, QuizQuestion } from '../types';
import { getGradeInfo, LAB_META } from '../utils/grading';

interface QuizWorkspaceProps {
  labId: LabId;
  moduleTitle: string;
  questions: QuizQuestion[];
  savedProgress: QuizProgress;
  onSubmitQuiz: (score: number, answers: Record<string, number>) => void;
}

export function QuizWorkspace({
  labId,
  moduleTitle,
  questions,
  savedProgress,
  onSubmitQuiz,
}: QuizWorkspaceProps) {
  const [selected, setSelected] = useState<Record<string, number>>(savedProgress.lastAnswers || {});
  const [submitted, setSubmitted] = useState<boolean>(savedProgress.completed);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setSelected(savedProgress.lastAnswers || {});
    setSubmitted(savedProgress.completed);
    setValidationError(null);
  }, [questions, savedProgress.completed]);

  const answeredCount = questions.filter((q) => typeof selected[q.id] === 'number').length;

  const correctCount = questions.reduce<number>(
    (acc, q) => (selected[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const currentScore = Math.round((correctCount / questions.length) * 100);
  const grade = getGradeInfo(currentScore, labId);

  const handleSubmit = () => {
    if (answeredCount < questions.length) {
      setValidationError(
        `Masih ada ${questions.length - answeredCount} soal yang belum dijawab. Lengkapi seluruh soal sebelum mengumpulkan.`
      );
      return;
    }
    setValidationError(null);
    setSubmitted(true);
    onSubmitQuiz(currentScore, selected);
  };

  const handleRetake = () => {
    setSelected({});
    setSubmitted(false);
    setValidationError(null);
  };

  return (
    <div className="max-w-4xl space-y-7">
      <div className="app-card-shadow rounded-2xl border border-app-border bg-app-surface p-5 sm:p-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-app-accent">
            Evaluasi Pemahaman · Bobot 40%
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-app-ink">
            {moduleTitle}
          </h3>
          <p className="mt-1 text-sm text-app-body">
            {questions.length} soal analisis · {LAB_META[labId].scaleTitle}
          </p>
        </div>
        {!submitted && (
          <div className="rounded-lg bg-app-elevated px-3 py-1.5 font-mono text-xs text-app-brand tabular-nums">
            Terjawab {answeredCount}/{questions.length}
          </div>
        )}
      </div>

      {submitted && (
        <div className="app-card-shadow rounded-2xl border border-app-brand/50 bg-app-surface px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-baseline gap-6">
            <div className="font-serif text-4xl font-bold tracking-tight text-app-brand tabular-nums">
              {grade.letter}
            </div>
            <div className="space-y-1">
              <div className="font-serif text-lg font-semibold text-app-ink tabular-nums">
                Skor {currentScore}/100 — {grade.label}
              </div>
              <div className="font-mono text-xs text-app-body tabular-nums">
                Benar {correctCount} dari {questions.length} soal · Skor tertinggi tersimpan:{' '}
                <span className="font-semibold text-app-accent">
                  {Math.max(savedProgress.bestScore, currentScore)}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRetake}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-app-border-strong bg-app-elevated px-4 py-2 text-xs font-semibold text-app-ink hover:border-app-brand whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Ulangi Kuis
          </button>
        </div>
      )}

      <ol className="space-y-5">
        {questions.map((q, qIdx) => {
          const userChoice = selected[q.id];
          const isCorrect = submitted && userChoice === q.correctIndex;

          return (
            <li
              key={q.id}
              className="app-card-shadow rounded-2xl border border-app-border bg-app-surface p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="font-mono text-xs font-semibold text-app-accent tabular-nums">
                    Soal {String(qIdx + 1).padStart(2, '0')} /{' '}
                    {String(questions.length).padStart(2, '0')}
                  </div>
                  <h4 className="text-base font-semibold leading-snug text-app-ink">
                    {q.question}
                  </h4>
                </div>
                {submitted && (
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${
                      isCorrect
                        ? 'bg-app-success-soft text-app-success'
                        : 'bg-app-danger-soft text-app-danger'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Benar
                      </>
                    ) : (
                      <>
                        <X className="h-3.5 w-3.5" /> Keliru
                      </>
                    )}
                  </span>
                )}
              </div>

              {q.codeSnippet && (
                <pre className="overflow-x-auto rounded-xl border border-[#1E293B] bg-[#070B14] p-4 font-mono text-xs leading-relaxed text-slate-100">
                  {q.codeSnippet}
                </pre>
              )}

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((option, optIdx) => {
                  const isPicked = userChoice === optIdx;
                  const isRightOpt = optIdx === q.correctIndex;

                  let style =
                    'border-app-border bg-app-elevated/50 text-app-body hover:border-app-border-strong hover:bg-app-hover';
                  if (submitted) {
                    if (isRightOpt) {
                      style =
                        'border-app-success-border bg-app-success-soft text-app-ink font-medium';
                    } else if (isPicked && !isRightOpt) {
                      style = 'border-app-danger-border bg-app-danger-soft text-app-danger';
                    } else {
                      style = 'border-app-border bg-app-surface text-app-muted';
                    }
                  } else if (isPicked) {
                    style = 'border-app-brand bg-app-elevated text-app-ink font-medium ring-1 ring-app-brand/30';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => {
                        setSelected((prev) => ({ ...prev, [q.id]: optIdx }));
                        setValidationError(null);
                      }}
                      className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${style} ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-app-brand">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span className="flex-1 leading-relaxed">{option}</span>
                      {submitted && isRightOpt && (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-app-success" />
                      )}
                      {submitted && isPicked && !isRightOpt && (
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-app-danger" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="rounded-xl border border-app-border bg-app-elevated/80 px-4 py-3 text-sm leading-relaxed text-app-body">
                  <span className="font-semibold text-app-brand">Pembahasan: </span>
                  {q.explanation}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {!submitted && (
        <div className="app-card-shadow rounded-2xl border border-app-border-strong bg-app-surface p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm text-app-ink tabular-nums">
              Progres pengerjaan: <strong className="font-semibold">{answeredCount}</strong> dari{' '}
              <strong className="font-semibold">{questions.length}</strong> soal terjawab
            </div>
            {validationError && (
              <div className="text-xs font-medium text-app-danger">{validationError}</div>
            )}
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-lg bg-app-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-app-primary-hover transition-colors whitespace-nowrap cursor-pointer"
          >
            Kumpulkan Jawaban
          </button>
        </div>
      )}
    </div>
  );
}
