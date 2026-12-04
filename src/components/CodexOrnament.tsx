import React from 'react';
import { DieFace } from '../data/documentaryData';
import { DiePipIcon } from './DiePipIcon';

interface CodexChapterDividerProps {
  label?: string;
  face?: DieFace;
}

export const CodexChapterDivider: React.FC<CodexChapterDividerProps> =
  React.memo(({ label, face }) => {
  return (
    <div
      className="flex items-center justify-center gap-4 py-2 select-none"
      aria-hidden="true"
    >
      <div className="flex-1 flex flex-col gap-[3px]">
        <span className="block h-px bg-[#B7AA92]" />
        <span className="block h-px bg-[#D9D0BC]" />
      </div>

      <div className="inline-flex items-center gap-2.5 px-3 py-1 border border-[#C2B59D] bg-[#FAF6EB]">
        <span className="w-1.5 h-1.5 rotate-45 bg-[#7A241A]" />
        {face ? (
          <DiePipIcon face={face} size={14} variant="cinnabar" />
        ) : (
          <span className="w-2 h-2 rotate-45 border border-[#7A241A]" />
        )}
        {label && (
          <span className="font-archive-mono text-[11px] tracking-wider text-[#5E5446]">
            {label}
          </span>
        )}
        <span className="w-1.5 h-1.5 rotate-45 bg-[#7A241A]" />
      </div>

      <div className="flex-1 flex flex-col gap-[3px]">
        <span className="block h-px bg-[#B7AA92]" />
        <span className="block h-px bg-[#D9D0BC]" />
      </div>
    </div>
  );
});

interface CodexFolioHeaderProps {
  folioCode: string;
  sectionTag: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const CodexFolioHeader: React.FC<CodexFolioHeaderProps> = React.memo(
  ({ folioCode, sectionTag, title, subtitle, action }) => {
  return (
    <div className="pb-5 codex-double-rule">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#D8CEB9] text-xs">
        <span className="font-medium tracking-wide text-[#7A241A]">
          {sectionTag}
        </span>
        <span className="font-archive-mono text-[11px] text-[#685F51]">
          {folioCode}
        </span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h2 className="font-codex-display text-2xl sm:text-3xl font-medium text-[#1C1915] text-balance">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm text-[#524C42] max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {action}
      </div>
    </div>
  );
});
