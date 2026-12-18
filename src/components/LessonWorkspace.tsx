import { ReactNode } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Lightbulb,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { LessonSection, ModuleDefinition } from '../types';

interface LessonWorkspaceProps {
  module: ModuleDefinition;
  lessonRead: boolean;
  simulatorExplored: boolean;
  onMarkLessonRead: () => void;
  onContinueToPractice: () => void;
  simulatorNode: ReactNode;
}

function LessonSectionCard({ section }: { section: LessonSection }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h3 className="text-lg font-bold tracking-tight text-[#1E3A5F]">
        {section.title}
      </h3>

      <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">
        {section.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {section.analogy && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/80 p-4">
          <div className="flex items-start gap-3">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
            <div className="text-sm leading-relaxed text-amber-950">
              <span className="font-semibold text-amber-900">Analogi Nyata: </span>
              {section.analogy}
            </div>
          </div>
        </div>
      )}

      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm text-slate-700">
          {section.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]" />
              <span className="leading-relaxed">{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {section.codeExample && (
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/70 px-4 py-2 text-xs font-medium text-slate-300">
            <span>{section.codeExample.title}</span>
            <span className="font-mono text-[11px] text-slate-400">Java</span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
            <code>{section.codeExample.code}</code>
          </pre>
          {section.codeExample.caption && (
            <div className="border-t border-slate-800 bg-slate-950/60 px-4 py-2 text-xs text-slate-400">
              {section.codeExample.caption}
            </div>
          )}
        </div>
      )}

      {section.table && (
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          {section.table.caption && (
            <div className="border-b border-slate-200 bg-slate-50/80 px-3.5 py-2 text-xs font-semibold text-slate-700">
              {section.table.caption}
            </div>
          )}
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
              <tr>
                {section.table.headers.map((head, hIdx) => (
                  <th key={hIdx} className="px-3.5 py-2.5 font-semibold">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
              {section.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/70">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3.5 py-2.5 align-top ${
                        cIdx === 0 ? 'font-semibold text-slate-900' : ''
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.prosCons && (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-800">
              <ThumbsUp className="h-3.5 w-3.5" />
              Kelebihan
            </div>
            <ul className="mt-2.5 space-y-1.5 text-sm text-emerald-950">
              {section.prosCons.pros.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-rose-800">
              <ThumbsDown className="h-3.5 w-3.5" />
              Kekurangan &amp; Batasan
            </div>
            <ul className="mt-2.5 space-y-1.5 text-sm text-rose-950">
              {section.prosCons.cons.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

export default function LessonWorkspace({
  module,
  lessonRead,
  simulatorExplored,
  onMarkLessonRead,
  onContinueToPractice,
  simulatorNode,
}: LessonWorkspaceProps) {
  return (
    <div className="space-y-6">
      {/* Learning Objective Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
              <BookOpen className="h-4 w-4 text-[#1D4ED8]" />
              <span>Tahap 1 · Pembelajaran Materi &amp; Eksperimen Langsung</span>
              <span className="text-slate-300">·</span>
              <span className="text-[#1E3A5F]">{module.keywords.join(' · ')}</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {module.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {module.learningGoal}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 ${
                lessonRead
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {lessonRead ? 'Materi Selesai Dibaca' : 'Materi Belum Ditandai'}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 ${
                simulatorExplored
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-amber-200 bg-amber-50 text-amber-800'
              }`}
            >
              <FlaskConical className="h-3.5 w-3.5" />
              {simulatorExplored ? 'Simulasi Sudah Dicoba' : 'Coba Simulasi di Tengah Materi'}
            </span>
          </div>
        </div>
      </div>

      {/* Part 1: Lesson Intro */}
      <div className="space-y-5">
        {module.lessonIntro.map((section, idx) => (
          <LessonSectionCard key={`intro-${idx}`} section={section} />
        ))}
      </div>

      {/* Mid-Lesson Interactive Simulation */}
      <section className="rounded-2xl border-2 border-[#1D4ED8]/25 bg-gradient-to-b from-blue-50/50 to-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-col gap-3 border-b border-slate-200 pb-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#1D4ED8]">
              <FlaskConical className="h-4 w-4" />
              <span>Simulasi Interaktif di Tengah Materi</span>
            </div>
            <h3 className="text-lg font-bold text-[#1E3A5F] sm:text-xl">
              {module.simulatorGuide.title}
            </h3>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              {module.simulatorGuide.description}
            </p>
          </div>
          {simulatorExplored && (
            <div className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Eksplorasi Tercatat (+15 poin)
            </div>
          )}
        </div>

        {/* Guided Tasks Checklist */}
        <div className="mb-5 rounded-xl border border-blue-200/70 bg-white p-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#1E3A5F]">
            <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
            <span>Panduan Eksperimen (coba langkah berikut agar langsung paham):</span>
          </div>
          <ol className="space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
            {module.simulatorGuide.tasks.map((task, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 font-mono text-[11px] font-bold text-[#1D4ED8] tabular-nums">
                  {idx + 1}
                </span>
                <span>{task}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Embedded Interactive Simulator */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          {simulatorNode}
        </div>
      </section>

      {/* Part 2: Lesson Deep Dive */}
      <div className="space-y-5">
        {module.lessonDeepDive.map((section, idx) => (
          <LessonSectionCard key={`deep-${idx}`} section={section} />
        ))}
      </div>

      {/* Bottom Completion & CTA Bar */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-[#1E3A5F] p-5 text-white sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-amber-300">
            Langkah Selanjutnya · Praktik Pemrograman
          </div>
          <h3 className="text-lg font-bold">
            Siap menguji pemahaman dengan Codelab &amp; Tantangan Coding?
          </h3>
          <p className="text-sm text-blue-100">
            Tandai materi selesai (+10 poin), lalu kerjakan latihan melengkapi kode Java dan tantangan proyek praktikum.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {!lessonRead && (
            <button
              type="button"
              onClick={onMarkLessonRead}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-white/20"
            >
              <CheckCircle2 className="h-4 w-4" />
              Tandai Materi Dipahami
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (!lessonRead) onMarkLessonRead();
              onContinueToPractice();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D97706] px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap shadow-sm hover:bg-amber-600"
          >
            Lanjut ke Codelab &amp; Tantangan
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
