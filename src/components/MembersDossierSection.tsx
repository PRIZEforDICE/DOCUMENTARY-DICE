import React, { useMemo, useState } from 'react';
import {
  getAlbumsCatalog,
  getAllDiceConcerts,
  getBusdiceCollabSession,
  getDiceMembers,
  getSinglesCatalog,
  Language,
  UI_COPY,
} from '../data/localization';
import { CodexFolioHeader } from './CodexOrnament';

interface SectionLangProps {
  lang: Language;
}

export const MembersRosterBoard: React.FC<SectionLangProps> = React.memo(
  ({ lang }) => {
  const [unitFilter, setUnitFilter] = useState<
    'all' | 'DICEBLUE' | 'DICERED' | 'leader'
  >('all');

  const t = UI_COPY[lang].members;
  const members = useMemo(() => getDiceMembers(lang), [lang]);

  const visibleMembers = useMemo(() => {
    if (unitFilter === 'all') return members;
    if (unitFilter === 'leader') {
      return members.filter((m) => Boolean(m.leadershipRole));
    }
    return members.filter((m) => m.unit === unitFilter);
  }, [unitFilter, members]);

  return (
    <div id="members" className="scroll-mt-24">
      <div
        role="tablist"
        aria-label={t.filterAria}
        className="flex flex-wrap items-center gap-1 border border-[#B7AA92] bg-[#EFE8D8]/70 p-1 w-fit max-w-full"
      >
        {[
          { id: 'all', label: t.tabs.all },
          { id: 'DICEBLUE', label: t.tabs.diceblue },
          { id: 'DICERED', label: t.tabs.dicered },
          { id: 'leader', label: t.tabs.leader },
        ].map((tab) => {
          const active = unitFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() =>
                setUnitFilter(
                  tab.id as 'all' | 'DICEBLUE' | 'DICERED' | 'leader'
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

      <div className="mt-4 sm:mt-5 border border-[#CFC4AE] bg-[#FAF6EB] px-4 sm:px-6 divide-y divide-[#D8CEB9]">
        {visibleMembers.map((member) => (
          <div
            key={member.index}
            className="py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-12 gap-2.5 lg:gap-5 items-baseline"
          >
            <div className="lg:col-span-3 flex items-baseline gap-3">
              <span className="font-archive-mono text-sm font-medium text-[#7A241A] w-7 shrink-0 tabular-nums">
                {member.index}
              </span>
              <div>
                <h4 className="font-codex-display text-base sm:text-lg font-medium text-[#1C1915]">
                  {member.nickname}{' '}
                  {lang === 'th' ? `(${member.nicknameTh})` : ''}
                </h4>
                <p className="text-xs text-[#5E574B] mt-0.5">
                  DICE ({member.unit})
                </p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-sm font-normal text-[#1C1915]">
                {lang === 'th' ? member.fullNameTh : member.fullNameEn}
              </p>
              <p className="font-archive-mono text-xs text-[#5E574B] mt-0.5">
                {lang === 'th'
                  ? `${member.fullNameEn} · ${member.birthdate}`
                  : `${member.birthdate}`}
              </p>
            </div>

            <div className="lg:col-span-5">
              {member.leadershipRole && (
                <p className="text-xs font-medium text-[#7A241A] mb-1">
                  {member.leadershipRole}
                </p>
              )}
              <p className="text-sm leading-relaxed text-[#3E3931]">
                {member.note}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export const MembersLedgerSection: React.FC<SectionLangProps> = React.memo(
  ({ lang }) => {
  const t = UI_COPY[lang].members;

  return (
    <section
      id="members-section"
      aria-label={t.sectionAria}
      className="scroll-mt-20 bg-[#E8DFCD]/65 border-y border-[#B7AA92] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <CodexFolioHeader
          folioCode={t.folioCode}
          sectionTag={t.sectionTag}
          title={t.title}
        />
        <div className="mt-6 sm:mt-8">
          <MembersRosterBoard lang={lang} />
        </div>
      </div>
    </section>
  );
});

interface SinglesCatalogSectionProps {
  lang: Language;
  onOpenSongMeanings?: () => void;
}

export const SinglesCatalogSection: React.FC<SinglesCatalogSectionProps> =
  React.memo(({ lang, onOpenSongMeanings }) => {
  const [filterMode, setFilterMode] = useState<
    'all' | '2024' | '2025' | '2026' | 'DICEBLUE' | 'DICERED'
  >('all');

  const t = UI_COPY[lang].singles;
  const singles = useMemo(() => getSinglesCatalog(lang), [lang]);

  const visibleTracks = useMemo(() => {
    if (filterMode === 'all') return singles;
    if (filterMode === 'DICEBLUE' || filterMode === 'DICERED') {
      return singles.filter((tr) => tr.scope === filterMode);
    }
    return singles.filter((tr) => tr.year === filterMode);
  }, [filterMode, singles]);

  return (
    <section
      id="singles"
      aria-label={t.sectionAria}
      className="scroll-mt-20 codex-lazy-section py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <CodexFolioHeader
          folioCode={t.folioCode}
          sectionTag={t.sectionTag}
          title={t.title}
          action={
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0 self-start lg:self-auto w-full sm:w-auto">
              {onOpenSongMeanings && (
                <button
                  type="button"
                  onClick={onOpenSongMeanings}
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 sm:py-2 min-h-[40px] sm:min-h-0 text-xs border border-[#7A241A] bg-[#FAF6EB] text-[#7A241A] hover:bg-[#7A241A] hover:text-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap w-full sm:w-auto"
                >
                  <span>{t.openMeaningsBtn}</span>
                </button>
              )}

              <div
                role="tablist"
                aria-label={t.filterAria}
                className="flex flex-wrap items-center gap-1 border border-[#B7AA92] bg-[#FAF6EB] p-1 max-w-full"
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
          }
        />

        <div className="mt-6 sm:mt-8 codex-folio-leaf px-4 sm:px-8 divide-y divide-[#D8CEB9]">
          {visibleTracks.map((item) => (
            <div
              key={`${item.year}-${item.title}`}
              className="py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 items-baseline"
            >
              <div className="md:col-span-2 font-archive-mono text-xs text-[#7A241A] tabular-nums">
                {item.date}
              </div>
              <div className="md:col-span-4 font-codex-display text-base font-medium text-[#1C1915]">
                {item.title}
              </div>
              <div className="md:col-span-2 font-archive-mono text-xs text-[#5E574B]">
                {item.type}
              </div>
              <div className="md:col-span-4 text-sm text-[#3E3931] leading-relaxed">
                {item.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export const AlbumsSection: React.FC<SectionLangProps> = React.memo(
  ({ lang }) => {
    const t = UI_COPY[lang].albums;
    const albums = useMemo(() => getAlbumsCatalog(lang), [lang]);

    return (
      <section
        id="albums"
        aria-label={t.sectionAria}
        className="scroll-mt-20 codex-lazy-section bg-[#E8DFCD]/65 border-y border-[#B7AA92] py-12 sm:py-16 lg:py-20"
      >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <CodexFolioHeader
          folioCode={t.folioCode}
          sectionTag={t.sectionTag}
          title={t.title}
        />

        <div className="mt-8 sm:mt-10 space-y-10 sm:space-y-12">
          {albums.map((album) => (
            <div
              key={album.id}
              className="codex-double-frame bg-[#FAF6EB] grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start p-4 sm:p-10"
            >
              <div className="lg:col-span-5">
                <div className="p-2 sm:p-2.5 bg-[#EFE8D8] border border-[#B7AA92]">
                  <img
                    src={album.coverSrc}
                    alt={album.coverAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain block"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="font-archive-mono text-xs text-[#7A241A]">
                    {album.type} · {t.releasedPrefix} {album.releaseDate}
                  </p>
                  <h3 className="mt-2 font-codex-display text-2xl sm:text-3xl font-medium text-[#1C1915]">
                    {album.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#3E3931]">
                    {album.description}
                  </p>

                  <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#D5CDBB]">
                    <p className="text-xs font-medium text-[#5E574B] mb-4">
                      {t.tracklistHeading}
                    </p>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 sm:grid-flow-col sm:grid-rows-5 gap-y-2.5 gap-x-6 text-sm text-[#1C1915]">
                      {album.tracksSummary.map((track, idx) => (
                        <li
                          key={track}
                          className="flex items-baseline gap-2.5 border-b border-[#E5DEC9] pb-2"
                        >
                          <span className="font-archive-mono text-xs text-[#7A241A] tabular-nums w-5 shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{track}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export const ConcertsAndStagesSection: React.FC<SectionLangProps> = React.memo(
  ({ lang }) => {
    const t = UI_COPY[lang].concerts;
    const concerts = useMemo(() => getAllDiceConcerts(lang), [lang]);
    const collab = useMemo(() => getBusdiceCollabSession(lang), [lang]);

    const splitIndex = Math.ceil(concerts.length / 2);
    const concertColumns = [
      concerts.slice(0, splitIndex),
      concerts.slice(splitIndex),
    ];

    return (
      <section
        id="concerts"
        aria-label={t.sectionAria}
        className="scroll-mt-20 codex-lazy-section py-12 sm:py-16 lg:py-20"
      >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <CodexFolioHeader
          folioCode={t.folioCode}
          sectionTag={t.sectionTag}
          title={t.title}
        />

        <div className="mt-8 sm:mt-10 codex-folio-leaf p-4 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {concertColumns.map((col, colIdx) => (
              <div
                key={colIdx}
                className="divide-y divide-[#D5CDBB] border-b border-[#D5CDBB] lg:border-b-0"
              >
                {col.map((ev, itemIdx) => {
                  const orderNumber = colIdx * splitIndex + itemIdx + 1;
                  return (
                    <div key={ev.id} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#5E574B]">
                        <span className="font-archive-mono text-[#7A241A] tabular-nums">
                          {orderNumber < 10 ? `0${orderNumber}` : orderNumber} ·{' '}
                          {ev.date}
                        </span>
                        <span>{ev.venue}</span>
                      </div>
                      <h3 className="mt-2 font-codex-display text-base sm:text-lg font-medium text-[#1C1915]">
                        {ev.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#5E574B]">
                        {ev.type}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#3E3931]">
                        {ev.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Special Collaboration: BUSDICE LIVE SESSION */}
        <div className="mt-8 sm:mt-10 codex-folio-leaf p-4 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#D5CDBB]">
            <div>
              <p className="font-archive-mono text-xs text-[#7A241A]">
                {collab.releasePeriod} · {collab.channel}
              </p>
              <h3 className="mt-1.5 font-codex-display text-lg sm:text-2xl font-medium text-[#1C1915]">
                {collab.title}
              </h3>
            </div>
            <span className="text-xs text-[#5E574B] shrink-0">
              {collab.subtitle}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#3E3931]">
            {collab.description}
          </p>

          <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 md:grid-flow-col md:grid-rows-2 gap-x-8 divide-y divide-[#D5CDBB] border-t border-b border-[#D5CDBB]">
            {collab.tracks.map((track, idx) => (
              <li
                key={track.title}
                className="py-3.5 flex items-baseline justify-between gap-3 sm:gap-4"
              >
                <div className="flex items-baseline gap-2.5 sm:gap-3 min-w-0">
                  <span className="font-archive-mono text-xs text-[#7A241A] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-codex-display text-sm sm:text-base font-medium text-[#1C1915] break-words">
                      {track.title}
                    </p>
                    <p className="text-xs text-[#5E574B] mt-0.5">
                      {t.originalArtistPrefix} {track.originalArtist}
                    </p>
                  </div>
                </div>
                <span className="font-archive-mono text-xs text-[#5E574B] tabular-nums shrink-0">
                  {track.date}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
});
