import { ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { LessonSection, ModuleDefinition } from '../types';

interface LessonWorkspaceProps {
  module: ModuleDefinition;
  lessonRead: boolean;
  simulatorExplored: boolean;
  onMarkLessonRead: () => void;
  onContinueToPractice: () => void;
  simulatorNode: ReactNode;
}

function LessonArticleSection({
  section,
  chapterNum,
}: {
  section: LessonSection;
  chapterNum: string;
}) {
  return (
    <article className="max-w-3xl space-y-5 border-t border-[#E5E7EB] pt-8 first:border-t-0 first:pt-0">
      <div className="space-y-1">
        <div className="font-mono text-xs font-medium text-[#B45309]">{chapterNum}</div>
        <h2 className="font-display text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
          {section.title}
        </h2>
      </div>

      <div className="space-y-4 text-[15px] leading-[1.75] text-[#374151]">
        {section.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {section.analogy && (
        <div className="rounded-md border border-[#E5E7EB] bg-[#F7F8FA] px-5 py-4 text-sm leading-7 text-[#374151]">
          <span className="font-semibold text-[#0F2942]">Analogi — </span>
          {section.analogy}
        </div>
      )}

      {section.bullets && section.bullets.length > 0 && (
        <ul className="space-y-2.5 pl-1 text-[15px] leading-7 text-[#374151]">
          {section.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#0F2942]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {section.codeExample && (
        <div className="overflow-hidden rounded-md border border-[#1F2937] bg-[#111827]">
          <div className="flex items-center justify-between border-b border-[#1F2937] bg-[#0B1220] px-4 py-2 text-xs text-[#9CA3AF]">
            <span className="font-medium text-[#E5E7EB]">{section.codeExample.title}</span>
            <span className="font-mono text-[11px]">Java</span>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-[#F3F4F6]">
            <code>{section.codeExample.code}</code>
          </pre>
          {section.codeExample.caption && (
            <div className="border-t border-[#1F2937] bg-[#0B1220] px-4 py-2 text-xs text-[#9CA3AF]">
              {section.codeExample.caption}
            </div>
          )}
        </div>
      )}

      {section.table && (
        <div className="space-y-2 pt-1">
          {section.table.caption && (
            <div className="text-xs font-medium text-[#6B7280]">{section.table.caption}</div>
          )}
          <div className="overflow-x-auto border-t-2 border-b-2 border-[#111827]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-[#D1D5DB] bg-[#F7F8FA] text-[#111827]">
                <tr>
                  {section.table.headers.map((head, hIdx) => (
                    <th key={hIdx} className="px-3.5 py-2.5 font-semibold">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] bg-white text-[#374151]">
                {section.table.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 align-top leading-relaxed ${
                          cIdx === 0 ? 'font-semibold text-[#111827]' : ''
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
        <div className="grid gap-8 border-t border-b border-[#E5E7EB] py-5 md:grid-cols-2">
          <div>
            <div className="text-xs font-semibold text-[#047857]">Kelebihan</div>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#374151]">
              {section.prosCons.pros.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#047857] mt-0.5">+</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold text-[#991B1B]">Batasan &amp; Pertimbangan</div>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#374151]">
              {section.prosCons.cons.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#991B1B] mt-0.5">−</span>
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

export default function LessonWorkspace({
  module,
  lessonRead,
  simulatorExplored,
  onMarkLessonRead,
  onContinueToPractice,
  simulatorNode,
}: LessonWorkspaceProps) {
  return (
    <div className="space-y-12">
      {/* Learning Objective Summary Strip (Unboxed Editorial Lead) */}
      <div className="max-w-3xl space-y-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7280]">
          <span>Kata kunci: {module.keywords.join(', ')}</span>
          <span aria-hidden="true">·</span>
          <span className={lessonRead ? 'text-[#047857] font-medium' : ''}>
            Materi {lessonRead ? 'telah ditandai selesai' : 'sedang dipelajari'}
          </span>
          <span aria-hidden="true">·</span>
          <span className={simulatorExplored ? 'text-[#047857] font-medium' : ''}>
            Simulasi {simulatorExplored ? 'sudah dicoba (+15 poin)' : 'belum dicoba'}
          </span>
        </div>
        <p className="text-base leading-7 text-[#111827] font-medium">
          {module.learningGoal}
        </p>
      </div>

      {/* Part 1: Lesson Intro (Textbook Flow) */}
      <div className="space-y-10">
        {module.lessonIntro.map((section, idx) => (
          <LessonArticleSection
            key={`intro-${idx}`}
            section={section}
            chapterNum={`${module.id}.${idx + 1}`}
          />
        ))}
      </div>

      {/* Mid-Lesson Embedded Interactive Lab Bench (Clean Full-Width Band) */}
      <section className="border-y border-[#CBD5E1] bg-[#F7F8FA] px-5 py-8 sm:px-8 sm:py-10 -mx-5 sm:mx-0 sm:rounded-md">
        <div className="space-y-6">
          <div className="flex flex-col gap-3 border-b border-[#E5E7EB] pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-1.5">
              <div className="font-mono text-xs font-medium text-[#B45309]">
                Eksperimen di Tengah Materi · Modul 0{module.id}
              </div>
              <h2 className="font-display text-xl font-semibold text-[#111827] sm:text-2xl">
                {module.simulatorGuide.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#4B5563]">
                {module.simulatorGuide.description}
              </p>
            </div>
            {simulatorExplored && (
              <div className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#047857]">
                <Check className="h-4 w-4" />
                <span>Eksplorasi tercatat (+15 poin)</span>
              </div>
            )}
          </div>

          {/* Concise Numbered Experiment Tasks */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 border-b border-[#E5E7EB] pb-6">
            {module.simulatorGuide.tasks.map((task, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#374151]">
                <span className="font-mono font-semibold text-[#0F2942] tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <span>{task}</span>
              </div>
            ))}
          </div>

          {/* Interactive Simulator Canvas */}
          <div className="rounded-md border border-[#E5E7EB] bg-white p-4 sm:p-6">
            {simulatorNode}
          </div>
        </div>
      </section>

      {/* Part 2: Lesson Deep Dive */}
      <div className="space-y-10">
        {module.lessonDeepDive.map((section, idx) => (
          <LessonArticleSection
            key={`deep-${idx}`}
            section={section}
            chapterNum={`${module.id}.${module.lessonIntro.length + idx + 1}`}
          />
        ))}
      </div>

      {/* Quiet Editorial Progression Strip */}
      <div className="max-w-3xl border-t-2 border-[#0F2942] pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="text-sm font-semibold text-[#111827]">
            Lanjutkan ke Tahap Praktik Pemrograman
          </div>
          <p className="text-xs leading-relaxed text-[#4B5563]">
            Tandai materi selesai (+10 poin), lalu kerjakan Codelab melengkapi kode Java dan tantangan proyek.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!lessonRead && (
            <button
              type="button"
              onClick={onMarkLessonRead}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-medium text-[#111827] whitespace-nowrap hover:border-[#9CA3AF] cursor-pointer"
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
            className="inline-flex items-center gap-1.5 rounded-md bg-[#0F2942] px-4 py-2 text-xs font-medium text-white whitespace-nowrap hover:bg-[#193B5C] transition-colors cursor-pointer"
          >
            Buka Codelab &amp; Tantangan
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
