import React, { useMemo, useState } from 'react';
import {
  ALBUMS_CATALOG,
  ALL_DICE_CONCERTS,
  BUSDICE_COLLAB_SESSION,
  DICE_MEMBERS,
  SINGLES_CATALOG,
} from '../data/documentaryData';
import { CodexFolioHeader } from './CodexOrnament';

export const MembersLedgerSection: React.FC = () => {
  const [unitFilter, setUnitFilter] = useState<
    'all' | 'DICEBLUE' | 'DICERED' | 'leader'
  >('all');

  const visibleMembers = useMemo(() => {
    if (unitFilter === 'all') return DICE_MEMBERS;
    if (unitFilter === 'leader') {
      return DICE_MEMBERS.filter((m) => Boolean(m.leadershipRole));
    }
    return DICE_MEMBERS.filter((m) => m.unit === unitFilter);
  }, [unitFilter]);

  return (
    <section
      id="members"
      aria-label="หมวดที่ 3 รายชื่อสมาชิก 10 คน"
      className="scroll-mt-20 bg-[#E8DFCD]/65 border-y border-[#B7AA92] py-16 lg:py-20"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <CodexFolioHeader
          folioCode="หน้าคัมภีร์ที่ ๓ · ทะเบียนสมาชิก"
          sectionTag="หมวดที่ 3 · รายชื่อสมาชิก"
          title="ทำเนียบสมาชิกวง DICE ทั้ง 10 คน"
          action={
            <div
              role="tablist"
              aria-label="กรองรายชื่อสมาชิก"
              className="flex flex-wrap items-center gap-1 border border-[#B7AA92] bg-[#FAF6EB] p-1 shrink-0 self-start lg:self-auto"
            >
              {[
                { id: 'all', label: 'ทั้งหมด (10)' },
                { id: 'DICEBLUE', label: 'DICEBLUE (5)' },
                { id: 'DICERED', label: 'DICERED (5)' },
                { id: 'leader', label: 'ลีดเดอร์ (2)' },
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
                    className={`px-3 py-1.5 text-xs font-normal transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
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
          }
        />

        <div className="mt-8 codex-folio-leaf px-6 sm:px-8 divide-y divide-[#D8CEB9]">
          {visibleMembers.map((member) => (
            <div
              key={member.index}
              className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-baseline"
            >
              <div className="lg:col-span-3 flex items-baseline gap-3">
                <span className="font-archive-mono text-sm font-medium text-[#7A241A] w-7 shrink-0 tabular-nums">
                  {member.index}
                </span>
                <div>
                  <h3 className="font-codex-display text-lg font-medium text-[#1C1915]">
                    {member.nickname} ({member.nicknameTh})
                  </h3>
                  <p className="text-xs text-[#5E574B] mt-0.5">
                    DICE ({member.unit})
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm font-normal text-[#1C1915]">
                  {member.fullNameTh}
                </p>
                <p className="font-archive-mono text-xs text-[#5E574B] mt-0.5">
                  {member.fullNameEn} · {member.birthdate}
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
    </section>
  );
};

interface SinglesCatalogSectionProps {
  onOpenSongMeanings?: () => void;
}

export const SinglesCatalogSection: React.FC<SinglesCatalogSectionProps> = ({
  onOpenSongMeanings,
}) => {
  const [filterMode, setFilterMode] = useState<
    'all' | '2024' | '2025' | '2026' | 'DICEBLUE' | 'DICERED'
  >('all');

  const visibleTracks = useMemo(() => {
    if (filterMode === 'all') return SINGLES_CATALOG;
    if (filterMode === 'DICEBLUE' || filterMode === 'DICERED') {
      return SINGLES_CATALOG.filter((t) => t.scope === filterMode);
    }
    return SINGLES_CATALOG.filter((t) => t.year === filterMode);
  }, [filterMode]);

  return (
    <section
      id="singles"
      aria-label="หมวดที่ 4 ผลงานเพลงซิงเกิล"
      className="scroll-mt-20 py-16 lg:py-20"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <CodexFolioHeader
          folioCode="หน้าคัมภีร์ที่ ๔ · บันทึกผลงานเพลง"
          sectionTag="หมวดที่ 4 · ผลงานเพลง (ซิงเกิล)"
          title="รายการซิงเกิลทั้งหมด (พ.ศ. 2567–2569)"
          action={
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0 self-start lg:self-auto">
              {onOpenSongMeanings && (
                <button
                  type="button"
                  onClick={onOpenSongMeanings}
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs border border-[#7A241A] bg-[#FAF6EB] text-[#7A241A] hover:bg-[#7A241A] hover:text-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>เปิดภาคผนวกความหมายเพลง</span>
                </button>
              )}

              <div
                role="tablist"
                aria-label="กรองซิงเกิลตามปีและยูนิต"
                className="flex flex-wrap items-center gap-1 border border-[#B7AA92] bg-[#FAF6EB] p-1"
              >
                {[
                  { id: 'all', label: 'ทั้งหมด' },
                  { id: '2024', label: '2567' },
                  { id: '2025', label: '2568' },
                  { id: '2026', label: '2569' },
                  { id: 'DICEBLUE', label: 'DICEBLUE' },
                  { id: 'DICERED', label: 'DICERED' },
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
                      className={`px-3 py-1.5 text-xs font-normal transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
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

        <div className="mt-8 codex-folio-leaf px-6 sm:px-8 divide-y divide-[#D8CEB9]">
          {visibleTracks.map((item) => (
            <div
              key={`${item.date}-${item.title}`}
              className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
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
};

export const AlbumsSection: React.FC = () => {
  return (
    <section
      id="albums"
      aria-label="หมวดที่ 5 อัลบั้ม"
      className="scroll-mt-20 bg-[#E8DFCD]/65 border-y border-[#B7AA92] py-16 lg:py-20"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <CodexFolioHeader
          folioCode="หน้าคัมภีร์ที่ ๕ · บันทึกอัลบั้ม"
          sectionTag="หมวดที่ 5 · อัลบั้ม"
          title="สตูดิโออัลบั้มของวง DICE"
        />

        <div className="mt-10 space-y-12">
          {ALBUMS_CATALOG.map((album) => (
            <div
              key={album.id}
              className="codex-double-frame bg-[#FAF6EB] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start p-6 sm:p-10"
            >
              <div className="lg:col-span-5">
                <div className="p-2.5 bg-[#EFE8D8] border border-[#B7AA92]">
                  <img
                    src={album.coverSrc}
                    alt={album.coverAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain block"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="font-archive-mono text-xs text-[#7A241A]">
                    {album.type} · เผยแพร่ {album.releaseDate}
                  </p>
                  <h3 className="mt-2 font-codex-display text-3xl font-medium text-[#1C1915]">
                    {album.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#3E3931]">
                    {album.description}
                  </p>

                  <div className="mt-8 pt-6 border-t border-[#D5CDBB]">
                    <p className="text-xs font-medium text-[#5E574B] mb-4">
                      สารบัญบทเพลงในยุคอัลบั้มชุดแรก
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
};

export const ConcertsAndStagesSection: React.FC = () => {
  const splitIndex = Math.ceil(ALL_DICE_CONCERTS.length / 2);
  const concertColumns = [
    ALL_DICE_CONCERTS.slice(0, splitIndex),
    ALL_DICE_CONCERTS.slice(splitIndex),
  ];

  return (
    <section
      id="concerts"
      aria-label="หมวดที่ 6 รวมคอนเสิร์ตทั้งหมดของ DICE"
      className="scroll-mt-20 py-16 lg:py-20"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <CodexFolioHeader
          folioCode="หน้าคัมภีร์ที่ ๖ · จารึกเวทีแสดงสด"
          sectionTag="หมวดที่ 6 · คอนเสิร์ตและเวทีแสดงสด"
          title="รวมคอนเสิร์ตทั้งหมดของ DICE"
        />

        {/* รวมคอนเสิร์ตทั้งหมดของ DICE (เรียงซ้ายลงมาแล้วไปขวา) */}
        <div className="mt-10 codex-folio-leaf p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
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
                      <h3 className="mt-2 font-codex-display text-lg font-medium text-[#1C1915]">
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

        {/* การคอลแลปพิเศษจาก SONRAY MUSIC : BUSDICE LIVE SESSION */}
        <div className="mt-10 codex-folio-leaf p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#D5CDBB]">
            <div>
              <p className="font-archive-mono text-xs text-[#7A241A]">
                {BUSDICE_COLLAB_SESSION.releasePeriod} ·{' '}
                {BUSDICE_COLLAB_SESSION.channel}
              </p>
              <h3 className="mt-1.5 font-codex-display text-xl sm:text-2xl font-medium text-[#1C1915]">
                {BUSDICE_COLLAB_SESSION.title}
              </h3>
            </div>
            <span className="text-xs text-[#5E574B] shrink-0">
              {BUSDICE_COLLAB_SESSION.subtitle}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#3E3931]">
            {BUSDICE_COLLAB_SESSION.description}
          </p>

          <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 md:grid-flow-col md:grid-rows-2 gap-x-8 divide-y divide-[#D5CDBB] border-t border-b border-[#D5CDBB]">
            {BUSDICE_COLLAB_SESSION.tracks.map((track, idx) => (
              <li
                key={track.title}
                className="py-3.5 flex items-baseline justify-between gap-4"
              >
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-archive-mono text-xs text-[#7A241A] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-codex-display text-base font-medium text-[#1C1915]">
                      {track.title}
                    </p>
                    <p className="text-xs text-[#5E574B] mt-0.5">
                      ต้นฉบับ: {track.originalArtist}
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
};
