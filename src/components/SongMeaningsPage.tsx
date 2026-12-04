import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import { OFFICIAL_ASSETS } from '../data/documentaryData';
import { getSongMeanings, Language, UI_COPY } from '../data/localization';
import { CodexChapterDivider } from './CodexOrnament';

interface SongMeaningsPageProps {
  lang: Language;
  onBackToCodex: () => void;
}

export const SongMeaningsPage: React.FC<SongMeaningsPageProps> = React.memo(
  ({ lang, onBackToCodex }) => {
  const [filterMode, setFilterMode] = useState<
    'all' | '2024' | '2025' | '2026' | 'DICEBLUE' | 'DICERED'
  >('all');
  const [zoomedPhoto, setZoomedPhoto] = useState<{
    src: string;
    alt: string;
    aspect?: '1/1' | '2/3' | '3/2' | '4/5' | '5/7';
  } | null>(null);

  const t = UI_COPY[lang].songMeaningsPage;
  const meanings = useMemo(() => getSongMeanings(lang), [lang]);

  const visibleMeanings = useMemo(() => {
    if (filterMode === 'all') return meanings;
    if (filterMode === 'DICEBLUE' || filterMode === 'DICERED') {
      return meanings.filter((item) => item.scope === filterMode);
    }
    return meanings.filter((item) => item.year === filterMode);
  }, [filterMode, meanings]);

  return (
    <section aria-label={t.sectionAria} className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onBackToCodex}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-2 min-h-[40px] sm:min-h-0 text-xs font-normal border border-[#1C1915] bg-[#FAF6EB] text-[#1C1915] hover:bg-[#1C1915] hover:text-[#F4EFE6] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.backToCodexBtn}</span>
            </button>
            <a
              href="https://prizefordice.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 sm:py-2 min-h-[40px] sm:min-h-0 text-xs font-normal border border-[#7A241A] bg-[#FAF6EB] text-[#7A241A] hover:bg-[#7A241A] hover:text-[#F4EFE6] transition-colors"
            >
              <span>{t.mainSiteBtn}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <span className="font-archive-mono text-[11px] text-[#685F51]">
            {t.appendixBanner}
          </span>
        </div>

        <div className="codex-double-frame bg-[#FAF6EB] p-4 sm:p-10 lg:p-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D5CDBB] text-xs text-[#5E574B]">
            <div className="flex items-center gap-3">
              <img
                src={OFFICIAL_ASSETS.siteLogoBlack}
                alt="PRIZE FOR DICE | DOCUMENTARY"
                decoding="async"
                className="h-10 sm:h-14 w-auto block"
              />
            </div>
            <span className="font-archive-mono tabular-nums">
              {t.folioSummarySuffix}
            </span>
          </div>

          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 codex-double-rule">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#7A241A]">
                {t.sectionTag}
              </p>
              <h1 className="mt-2 font-codex-display text-2xl sm:text-4xl font-medium text-[#1C1915] text-balance">
                {t.title}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#524C42] max-w-2xl leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t.filterAria}
              className="flex flex-wrap items-center gap-1 border border-[#B7AA92] bg-[#EFE8D8] p-1 shrink-0 self-start lg:self-auto max-w-full"
            >
              {[
                { id: 'all', label: t.tabs.all },
                { id: '2024', label: t.tabs.y2024 },
                { id: '2025', label: t.tabs.y2025 },
                { id: '2026', label: t.tabs.y2026 },
                { id: 'DICEBLUE', label: t.tabs.diceblue },
                { id: 'DICERED', label: t.tabs.dicered },
              ].map((tab) => {
                const active = filterMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() =>
                      setFilterMode(
                        tab.id as
                          | 'all'
                          | '2024'
                          | '2025'
                          | '2026'
                          | 'DICEBLUE'
                          | 'DICERED'
                      )
                    }
                    className={`px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 text-xs font-normal transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                      active
                        ? 'bg-[#1C1915] text-[#F4EFE6]'
                        : 'text-[#524C42] hover:text-[#1C1915]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2 divide-y divide-[#D5CDBB] border-b border-[#B7AA92]">
            {visibleMeanings.map((song) => {
              const isUrl = song.reference.startsWith('https://');
              return (
                <article
                  key={`${song.index}-${song.title}`}
                  className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-start"
                >
                  <div className="lg:col-span-4 space-y-2 lg:sticky lg:top-24">
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="font-archive-mono font-medium text-[#7A241A] tabular-nums">
                        {t.entryIndexPrefix} {song.index}
                      </span>
                      <span aria-hidden="true" className="text-[#9E9586]">
                        ·
                      </span>
                      <span className="font-archive-mono text-[#5E574B] tabular-nums">
                        {song.date}
                      </span>
                    </div>

                    <h2 className="font-codex-display text-lg sm:text-xl font-medium text-[#1C1915] break-words">
                      {song.title}
                    </h2>

                    <p className="font-archive-mono text-xs text-[#5E574B]">
                      {song.artistLabel} · {song.genreOrType}
                    </p>
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    {song.paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className={`text-[15px] leading-[1.88] text-[#24201B] ${
                          idx === 0
                            ? 'first-letter:font-codex-display first-letter:text-[1.45em] first-letter:font-medium first-letter:leading-none first-letter:text-[#7A241A]'
                            : ''
                        }`}
                      >
                        {para}
                      </p>
                    ))}

                    {(song.groupPhoto ||
                      (song.photos && song.photos.length > 0)) && (() => {
                      const aspectClass =
                        song.photoAspect === '4/5'
                          ? 'aspect-[4/5]'
                          : song.photoAspect === '5/7'
                            ? 'aspect-[5/7]'
                            : 'aspect-[2/3]';
                      const groupAspectClass =
                        song.groupPhoto?.aspect === '1/1'
                          ? 'aspect-square'
                          : song.groupPhoto?.aspect === '3/2'
                            ? 'aspect-[3/2]'
                            : song.groupPhoto?.aspect === '4/5'
                              ? 'aspect-[4/5]'
                              : song.groupPhoto?.aspect === '5/7'
                                ? 'aspect-[5/7]'
                                : song.groupPhoto?.aspect === '2/3'
                                  ? 'aspect-[2/3]'
                                  : aspectClass;
                      return (
                        <div className="pt-2 space-y-3">
                          {song.groupPhoto && (
                            <div
                              className={
                                song.groupPhoto.aspect === '3/2'
                                  ? 'max-w-[440px]'
                                  : 'max-w-[260px]'
                              }
                            >
                              <button
                                type="button"
                                onClick={() => setZoomedPhoto(song.groupPhoto!)}
                                aria-label={song.groupPhoto.alt}
                                className="w-full p-1 bg-[#EFE8D8] border border-[#B7AA92] hover:border-[#7A241A] transition-colors cursor-pointer block overflow-hidden"
                              >
                                <img
                                  src={song.groupPhoto.src}
                                  alt={song.groupPhoto.alt}
                                  loading="lazy"
                                  decoding="async"
                                  className={`w-full ${groupAspectClass} object-cover block`}
                                />
                              </button>
                            </div>
                          )}

                          {song.photos && song.photos.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
                              {song.photos.map((photo) => (
                                <button
                                  key={photo.src}
                                  type="button"
                                  onClick={() => setZoomedPhoto(photo)}
                                  aria-label={photo.alt}
                                  className="p-1 bg-[#EFE8D8] border border-[#B7AA92] hover:border-[#7A241A] transition-colors cursor-pointer block overflow-hidden"
                                >
                                  <img
                                    src={photo.src}
                                    alt={photo.alt}
                                    loading="lazy"
                                    decoding="async"
                                    className={`w-full ${aspectClass} object-cover block`}
                                  />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    <p className="pt-2 border-t border-[#E5DEC9] text-xs text-[#5E574B] break-all">
                      <span className="font-medium text-[#3E3931]">
                        {t.referencePrefix}{' '}
                      </span>
                      {isUrl ? (
                        <a
                          href={song.reference}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#7A241A] hover:underline underline-offset-4"
                        >
                          {song.reference}
                        </a>
                      ) : (
                        <span>{song.reference}</span>
                      )}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8">
            <CodexChapterDivider label={t.endDividerLabel} />
          </div>

          <div className="mt-6 flex justify-start">
            <button
              type="button"
              onClick={onBackToCodex}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-xs font-normal bg-[#1C1915] text-[#F4EFE6] hover:bg-[#7A241A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.backToCodexBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {zoomedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedPhoto.alt}
          onClick={() => setZoomedPhoto(null)}
          className="fixed inset-0 z-50 bg-[#141210]/90 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full bg-[#FAF6EB] border border-[#B7AA92] p-2 ${
              zoomedPhoto.aspect === '3/2' ? 'max-w-3xl' : 'max-w-md'
            }`}
          >
            <button
              type="button"
              onClick={() => setZoomedPhoto(null)}
              aria-label={t.closeImageAria}
              className="absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center bg-[#1C1915]/90 text-[#F4EFE6] hover:bg-[#7A241A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <img
              src={zoomedPhoto.src}
              alt={zoomedPhoto.alt}
              decoding="async"
              className="w-full max-h-[82vh] object-contain block"
            />
          </div>
        </div>
      )}
    </section>
  );
});
