import { useEffect, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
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

  const correctCount = questions.reduce(
    (acc, q) => (selected[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const currentScore = Math.round((correctCount / questions.length) * 100);
  const grade = getGradeInfo(currentScore, labId);

  const handleSubmit = () => {
    if (answeredCount < questions.length) {
      setValidationError(
        `Masih ada ${questions.length - answeredCount} soal yang belum dijawab. Lengkapi semua soal sebelum mengumpulkan.`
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
    <div className="space-y-6">
      {/* Score Summary Banner after submission */}
      {submitted && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div
              className={`w-16 h-14 rounded-xl flex items-center justify-center font-display text-xl font-extrabold shrink-0 ${
                grade.tone === 'excellent'
                  ? 'bg-[#1E3A5F] text-[#F59E0B]'
                  : grade.tone === 'good'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : grade.tone === 'fair'
                      ? 'bg-amber-50 text-amber-800 border border-amber-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {grade.letter}
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                <Award className="w-3.5 h-3.5 text-[#D97706]" />
                Hasil Evaluasi {moduleTitle} · {LAB_META[labId].scaleTitle}
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mt-0.5 tabular-nums">
                Skor {currentScore}/100 — {grade.label}
              </h3>
              <p className="text-sm text-[#475569] mt-0.5 tabular-nums">
                Benar {correctCount} dari {questions.length} soal · Skor tertinggi tersimpan:{' '}
                <strong className="font-mono text-[#0F172A]">{Math.max(savedProgress.bestScore, currentScore)}</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRetake}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white text-sm font-medium text-[#1E3A5F] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Ulangi Kuis
          </button>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const userChoice = selected[q.id];
          const isCorrect = submitted && userChoice === q.correctIndex;

          return (
            <div
              key={q.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#475569] tabular-nums">
                    Pertanyaan {qIdx + 1} dari {questions.length}
                  </div>
                  <h4 className="text-base font-bold text-[#0F172A] leading-snug">{q.question}</h4>
                </div>
                {submitted && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      isCorrect ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Benar
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" /> Keliru
                      </>
                    )}
                  </span>
                )}
              </div>

              {q.codeSnippet && (
                <pre className="bg-[#0F172A] text-slate-100 rounded-lg p-3.5 font-mono text-xs overflow-x-auto">
                  {q.codeSnippet}
                </pre>
              )}

              <div className="grid grid-cols-1 gap-2.5">
                {q.options.map((option, optIdx) => {
                  const isPicked = userChoice === optIdx;
                  const isRightOpt = optIdx === q.correctIndex;

                  let style =
                    'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-white hover:border-[#94A3B8]';
                  if (submitted) {
                    if (isRightOpt) {
                      style = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium';
                    } else if (isPicked && !isRightOpt) {
                      style = 'border-red-400 bg-red-50/70 text-red-950';
                    } else {
                      style = 'border-[#E2E8F0] bg-white text-[#64748B]';
                    }
                  } else if (isPicked) {
                    style = 'border-[#1E3A5F] bg-blue-50/60 text-[#0F172A] font-medium';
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
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${style} ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span className="font-mono text-xs font-bold mt-0.5 text-[#1E3A5F] shrink-0">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span className="flex-1">{option}</span>
                      {submitted && isRightOpt && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      {submitted && isPicked && !isRightOpt && (
                        <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-sm text-[#334155]">
                  <span className="font-semibold text-[#1E3A5F]">Pembahasan: </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submission Footer */}
      {!submitted && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-medium text-[#0F172A] tabular-nums">
              Progres Pengerjaan: <strong>{answeredCount}</strong> dari{' '}
              <strong>{questions.length}</strong> soal terjawab
            </div>
            {validationError && (
              <div className="text-xs font-medium text-red-700">{validationError}</div>
            )}
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-lg bg-[#1E3A5F] hover:bg-[#162C49] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            Kumpulkan Jawaban
          </button>
        </div>
      )}
    </div>
  );
}
