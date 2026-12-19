import { type ReactNode, useState } from 'react';
import { ArrowRight, BookOpen, Check, Copy } from 'lucide-react';
import type { LessonCodeExample, LessonSection, ModuleDefinition } from '../types';

interface LessonWorkspaceProps {
  module: ModuleDefinition;
  lessonRead: boolean;
  simulatorExplored: boolean;
  onMarkLessonRead: () => void;
  onContinueToPractice: () => void;
  simulatorNode: ReactNode;
}

function CodeBlockCard({ block }: { block: LessonCodeExample }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#070B14]">
      <div className="flex items-center justify-between gap-3 border-b border-[#1E293B] bg-[#0F172A] px-4 py-2.5 text-xs text-slate-300">
        <span className="font-medium text-slate-100">{block.title}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded border border-slate-700 px-2 py-0.5 font-mono text-[11px] text-slate-300 hover:bg-slate-800 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              Tersalin
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Salin Java
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-slate-100">
        <code>{block.code}</code>
      </pre>
      {block.caption && (
        <div className="border-t border-[#1E293B] bg-[#0F172A] px-4 py-2 text-xs leading-relaxed text-slate-400">
          {block.caption}
        </div>
      )}
    </div>
  );
}

function LessonArticleSection({
  section,
  chapterNum,
}: {
  section: LessonSection;
  chapterNum: string;
}) {
  const codeBlocks: LessonCodeExample[] = [
    ...(section.codeExample ? [section.codeExample] : []),
    ...(section.codeExamples ?? []),
  ];

  return (
    <article className="app-card-shadow rounded-2xl border border-app-border bg-app-surface p-6 sm:p-7 space-y-5">
      <div className="space-y-1 border-b border-app-border pb-3.5">
        <div className="font-mono text-xs font-semibold text-app-accent">Bab {chapterNum}</div>
        <h2 className="font-serif text-xl font-semibold tracking-tight text-app-ink sm:text-2xl">
          {section.title}
        </h2>
      </div>

      <div className="space-y-4 text-[15px] leading-[1.8] text-app-body">
        {section.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {section.analogy && (
        <div className="rounded-xl border-l-4 border-app-accent bg-app-accent-soft px-5 py-4 text-sm leading-7 text-app-body">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-app-accent">
            Analogi Dunia Nyata —{' '}
          </span>
          {section.analogy}
        </div>
      )}

      {section.callout && (
        <div className="rounded-xl border-l-4 border-app-brand bg-app-elevated/85 px-5 py-4 text-sm leading-7 text-app-body">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-app-brand">
            {section.callout.title}
          </div>
          <p className="mt-1">{section.callout.body}</p>
        </div>
      )}

      {section.bullets && section.bullets.length > 0 && (
        <ul className="space-y-2.5 rounded-xl border border-app-border bg-app-elevated/55 p-4 text-[14px] leading-7 text-app-body">
          {section.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-app-brand" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {codeBlocks.length > 0 && (
        <div className="space-y-4">
          {codeBlocks.map((block, idx) => (
            <CodeBlockCard key={idx} block={block} />
          ))}
        </div>
      )}

      {section.table && (
        <div className="overflow-hidden rounded-xl border border-app-border">
          {section.table.caption && (
            <div className="border-b border-app-border bg-app-elevated px-4 py-2.5 font-mono text-xs font-semibold text-app-brand">
              {section.table.caption}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-app-border-strong bg-app-elevated/80 font-mono text-app-ink">
                <tr>
                  {section.table.headers.map((head, hIdx) => (
                    <th key={hIdx} className="px-3.5 py-2.5 font-semibold">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-app-border bg-app-surface text-app-body">
                {section.table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-app-elevated/60">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 align-top leading-relaxed ${
                          cIdx === 0 ? 'font-mono font-semibold text-app-brand' : ''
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
        </div>
      )}

      {section.prosCons && (
        <div className="grid gap-4 pt-1 md:grid-cols-2">
          <div className="rounded-xl border border-app-success-border bg-app-success-soft p-4">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-app-success">
              Kelebihan
            </div>
            <ul className="mt-2.5 space-y-2 text-xs sm:text-sm leading-relaxed text-app-body">
              {section.prosCons.pros.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-app-success mt-0.5">+</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-app-danger-border bg-app-danger-soft p-4">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-app-danger">
              Batasan &amp; Pertimbangan
            </div>
            <ul className="mt-2.5 space-y-2 text-xs sm:text-sm leading-relaxed text-app-body">
              {section.prosCons.cons.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-app-danger mt-0.5">−</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}

export function LessonWorkspace({
  module,
  lessonRead,
  simulatorExplored,
  onMarkLessonRead,
  onContinueToPractice,
  simulatorNode,
}: LessonWorkspaceProps) {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-app-border bg-app-surface p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-app-accent">
            <BookOpen className="h-3.5 w-3.5" />
            Tujuan Pembelajaran &amp; Peta Konsep Inti
          </span>
          <div className="flex flex-wrap items-center gap-3 font-mono">
            <span className={lessonRead ? 'text-app-success font-semibold' : 'text-app-muted'}>
              Materi: {lessonRead ? 'Selesai (+10)' : 'Sedang dibaca'}
            </span>
            <span className="text-app-border-strong">·</span>
            <span
              className={simulatorExplored ? 'text-app-success font-semibold' : 'text-app-muted'}
            >
              Simulasi: {simulatorExplored ? 'Tereksplorasi (+15)' : 'Belum dicoba'}
            </span>
          </div>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-app-ink font-medium">
          {module.learningGoal}
        </p>

        {module.concepts.length > 0 && (
          <div className="grid grid-cols-1 gap-3 pt-1 md:grid-cols-3">
            {module.concepts.map((concept, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-app-border bg-app-elevated/70 p-4 space-y-1.5"
              >
                <div className="font-mono text-[11px] font-semibold text-app-brand">
                  0{idx + 1} · {concept.title}
                </div>
                <p className="text-xs leading-relaxed text-app-body">{concept.summary}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="space-y-6">
        {module.lessonIntro.map((section, idx) => (
          <LessonArticleSection
            key={`intro-${section.id}`}
            section={section}
            chapterNum={`${module.id}.${idx + 1}`}
          />
        ))}
      </div>

      <section className="app-card-shadow rounded-2xl border border-app-brand/45 bg-app-surface p-5 sm:p-7">
        <div className="space-y-6">
          <div className="flex flex-col gap-3 border-b border-app-border pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-1.5">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-app-accent">
                Laboratorium Visual Interaktif · Modul 0{module.id}
              </div>
              <h2 className="font-serif text-xl font-semibold text-app-ink sm:text-2xl">
                {module.simulatorGuide.title}
              </h2>
              <p className="text-sm leading-relaxed text-app-body">
                {module.simulatorGuide.description}
              </p>
            </div>
            {simulatorExplored && (
              <div className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-app-success-border bg-app-success-soft px-3 py-1.5 font-mono text-xs font-semibold text-app-success">
                <Check className="h-3.5 w-3.5" />
                <span>Eksplorasi Tercatat (+15 Poin)</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {module.simulatorGuide.tasks.map((task, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 rounded-xl border border-app-border bg-app-elevated/65 p-3 text-xs leading-relaxed text-app-body"
              >
                <span className="font-mono font-semibold text-app-accent tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <span>{task}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-app-border bg-app-elevated/45 p-4 sm:p-6">
            {simulatorNode}
          </div>
        </div>
      </section>

      <div className="space-y-6">
        {module.lessonDeepDive.map((section, idx) => (
          <LessonArticleSection
            key={`deep-${section.id}`}
            section={section}
            chapterNum={`${module.id}.${module.lessonIntro.length + idx + 1}`}
          />
        ))}
      </div>

      <div className="app-card-shadow rounded-2xl border border-app-border-strong bg-app-surface p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="text-sm font-semibold text-app-ink">
            Lanjutkan ke Codelab &amp; Tantangan Demo Praktikum
          </div>
          <p className="text-xs leading-relaxed text-app-muted">
            Tandai materi selesai (+10 poin), lalu lengkapi kode Java pada Codelab dan kerjakan
            studi kasus proyek praktikum.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!lessonRead && (
            <button
              type="button"
              onClick={onMarkLessonRead}
              className="inline-flex items-center gap-1.5 rounded-lg border border-app-border-strong bg-app-elevated px-3.5 py-2 text-xs font-medium text-app-ink whitespace-nowrap hover:border-app-brand cursor-pointer"
            >
              <Check className="h-3.5 w-3.5" />
              Tandai Selesai
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (!lessonRead) onMarkLessonRead();
              onContinueToPractice();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-app-primary px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-app-primary-hover transition-colors cursor-pointer"
          >
            Buka Codelab &amp; Demo
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default LessonWorkspace;
