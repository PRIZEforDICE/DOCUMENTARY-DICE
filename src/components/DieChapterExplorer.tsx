import React, { useMemo } from 'react';
import { DieFace, DocumentaryChapter } from '../data/documentaryData';
import {
  getDocumentaryChapters,
  Language,
  UI_COPY,
} from '../data/localization';
import { DiePipIcon } from './DiePipIcon';

interface CodexChapterIndexProps {
  lang: Language;
  activeFace: DieFace;
  onSelectChapter: (chapter: DocumentaryChapter) => void;
}

export const CodexChapterIndex: React.FC<CodexChapterIndexProps> = React.memo(
  ({ lang, activeFace, onSelectChapter }) => {
    const t = UI_COPY[lang].chapterIndex;
    const chapters = useMemo(() => getDocumentaryChapters(lang), [lang]);

  return (
    <nav
      aria-label={t.navAria}
      className="bg-[#E8DFCD] border-y border-[#B7AA92]"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 codex-double-rule">
          <p className="text-xs font-medium tracking-wider text-[#7A241A]">
            {t.heading}
          </p>
          <p className="font-archive-mono text-[11px] text-[#5E5446]">
            {t.instruction}
          </p>
        </div>

        <ol className="mt-5 divide-y divide-[#CFC4AE] grid grid-cols-1 md:grid-cols-2 md:grid-flow-col md:grid-rows-3 md:gap-x-10">
          {chapters.map((chapter) => {
            const isActive = activeFace === chapter.face;
            return (
              <li key={chapter.id} className="py-3.5">
                <button
                  type="button"
                  onClick={() => onSelectChapter(chapter)}
                  className="w-full text-left flex items-start gap-3 sm:gap-3.5 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A241A]"
                >
                  <div className="pt-0.5 shrink-0">
                    <DiePipIcon
                      face={chapter.face}
                      size={20}
                      variant={isActive ? 'cinnabar' : 'ink'}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-xs font-medium shrink-0 ${
                          isActive ? 'text-[#7A241A]' : 'text-[#5E5446]'
                        }`}
                      >
                        {t.chapterPrefix} {chapter.thaiNumeral}
                      </span>
                      <span className="codex-toc-leader" aria-hidden="true" />
                      <span className="font-archive-mono text-[11px] text-[#6E6455] shrink-0">
                        {chapter.location}
                      </span>
                    </div>
                    <p
                      className={`mt-1 font-codex-display text-sm sm:text-base font-medium leading-snug group-hover:text-[#7A241A] group-hover:underline underline-offset-4 ${
                        isActive ? 'text-[#7A241A]' : 'text-[#1C1915]'
                      }`}
                    >
                      {chapter.title}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
});
