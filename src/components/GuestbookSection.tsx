import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { Language, UI_COPY } from '../data/localization';
import { CodexFolioHeader } from './CodexOrnament';

interface ReflectionNote {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

const INITIAL_REFLECTIONS: ReflectionNote[] = [];
const STORAGE_KEY = 'dice-codex-prize-notes-v4';

interface GuestbookSectionProps {
  lang: Language;
}

export const GuestbookSection: React.FC<GuestbookSectionProps> = React.memo(
  ({ lang }) => {
    const [reflections, setReflections] = useState<ReflectionNote[]>(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as ReflectionNote[];
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        // Ignore storage errors
      }
      return INITIAL_REFLECTIONS;
    });
    const [authorInput, setAuthorInput] = useState('');
    const [messageInput, setMessageInput] = useState('');
    const [formSavedNotice, setFormSavedNotice] = useState(false);

    const t = UI_COPY[lang].guestbook;

    useEffect(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reflections));
      } catch {
        // Ignore storage errors
      }
    }, [reflections]);

    const handleSubmitReflection = (e: React.FormEvent) => {
      e.preventDefault();
      const trimmedMessage = messageInput.trim();
      if (!trimmedMessage) return;

      const newNote: ReflectionNote = {
        id: `note-${Date.now()}`,
        author: authorInput.trim() || t.defaultAuthor,
        message: trimmedMessage,
        createdAt: t.newEntryTime,
      };

      setReflections((prev) => [newNote, ...prev]);
      setAuthorInput('');
      setMessageInput('');
      setFormSavedNotice(true);
      window.setTimeout(() => setFormSavedNotice(false), 3000);
    };

    return (
      <section
        id="guestbook"
        aria-label={t.sectionAria}
        className="scroll-mt-20 codex-lazy-section max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20"
      >
        <CodexFolioHeader
          folioCode={t.folioCode}
          sectionTag={t.sectionTag}
          title={t.title}
        />

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmitReflection}
              className="codex-folio-leaf p-5 sm:p-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="reflection-author"
                  className="block text-xs font-medium text-[#3E3931] mb-1.5"
                >
                  {t.authorLabel}
                </label>
                <input
                  id="reflection-author"
                  type="text"
                  value={authorInput}
                  onChange={(e) => setAuthorInput(e.target.value)}
                  placeholder={t.authorPlaceholder}
                  maxLength={60}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#EFE8D8]/70 border border-[#B7AA92] focus:outline-none focus:border-[#7A241A]"
                />
              </div>

              <div>
                <label
                  htmlFor="reflection-message"
                  className="block text-xs font-medium text-[#3E3931] mb-1.5"
                >
                  {t.messageLabel}
                </label>
                <textarea
                  id="reflection-message"
                  rows={4}
                  required
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  maxLength={320}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#EFE8D8]/70 border border-[#B7AA92] focus:outline-none focus:border-[#7A241A] resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-2.5 min-h-[44px] text-sm font-normal bg-[#1C1915] text-[#F4EFE6] hover:bg-[#7A241A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.submitBtn}
                </button>

                {formSavedNotice && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A241A]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{t.savedNotice}</span>
                  </span>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-7 codex-folio-leaf p-5 sm:p-8">
            <div className="flex items-center justify-between pb-3 border-b border-[#C9C0AE]">
              <span className="text-xs font-medium text-[#3E3931]">
                {t.entriesHeadingPrefix} ({reflections.length})
              </span>
              <span className="font-archive-mono text-[11px] text-[#736C60]">
                {t.newestTop}
              </span>
            </div>

            {reflections.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#685F51]">
                {t.emptyState}
              </p>
            ) : (
              <div className="divide-y divide-[#D8CEB9]">
                {reflections.map((note) => (
                  <div key={note.id} className="py-5 last:pb-0">
                    <div className="flex items-center gap-2 text-xs text-[#5E574B]">
                      <span className="font-medium text-[#1C1915]">
                        {note.author}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{note.createdAt}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#24201B]">
                      {note.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }
);
