import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import { OFFICIAL_ASSETS, SONG_MEANINGS } from '../data/documentaryData';
import { CodexChapterDivider } from './CodexOrnament';

interface SongMeaningsPageProps {
  onBackToCodex: () => void;
}

export const SongMeaningsPage: React.FC<SongMeaningsPageProps> = ({
  onBackToCodex,
}) => {
  const [filterMode, setFilterMode] = useState<
    'all' | '2024' | '2025' | '2026' | 'DICEBLUE' | 'DICERED'
  >('all');
  const [zoomedPhoto, setZoomedPhoto] = useState<{
    src: string;
    alt: string;
    aspect?: '1/1' | '2/3' | '3/2' | '4/5' | '5/7';
  } | null>(null);

  const visibleMeanings = useMemo(() => {
    if (filterMode === 'all') return SONG_MEANINGS;
    if (filterMode === 'DICEBLUE' || filterMode === 'DICERED') {
      return SONG_MEANINGS.filter((item) => item.scope === filterMode);
    }
    return SONG_MEANINGS.filter((item) => item.year === filterMode);
  }, [filterMode]);

  return (
    <section
      aria-label="หน้าความหมายเพลงทั้งหมด"
      className="py-12 lg:py-16"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToCodex}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-normal border border-[#1C1915] bg-[#FAF6EB] text-[#1C1915] hover:bg-[#1C1915] hover:text-[#F4EFE6] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>กลับหน้าหลักคัมภีร์สารคดี</span>
            </button>
            <a
              href="https://prizefordice.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-normal border border-[#7A241A] bg-[#FAF6EB] text-[#7A241A] hover:bg-[#7A241A] hover:text-[#F4EFE6] transition-colors"
            >
              <span>กลับสู่เว็บไซต์หลัก</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <span className="font-archive-mono text-[11px] text-[#685F51]">
            ภาคผนวก · บันทึกแนวคิดและภาพประกอบบทเพลง
          </span>
        </div>

        <div className="codex-double-frame bg-[#FAF6EB] p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D5CDBB] text-xs text-[#5E574B]">
            <div className="flex items-center gap-3">
              <img
                src={OFFICIAL_ASSETS.siteLogoBlack}
                alt="PRIZE FOR DICE | DOCUMENTARY"
                className="h-11 sm:h-14 w-auto block"
              />
            </div>
            <span className="font-archive-mono tabular-nums">
              ภาคผนวกคัมภีร์ · พ.ศ. 2567–2569 ({SONG_MEANINGS.length} เพลง)
            </span>
          </div>

          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 codex-double-rule">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#7A241A]">
                ภาคผนวก · ความหมายเพลงและคลังภาพ
              </p>
              <h1 className="mt-2 font-codex-display text-3xl sm:text-4xl font-medium text-[#1C1915] text-balance">
                ความหมายเพลงทั้งหมด
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#524C42] max-w-2xl leading-relaxed">
                รวบรวมข้อมูลแนวคิด เบื้องหลังการทำงาน และความหมายของแต่ละเพลงจากวง
                DICE, DICEBLUE และ DICERED ตั้งแต่ปี 2567 ถึง 2569
              </p>
            </div>

            <div
              role="tablist"
              aria-label="กรองความหมายเพลงตามปีและยูนิต"
              className="flex flex-wrap items-center gap-1 border border-[#B7AA92] bg-[#EFE8D8] p-1 shrink-0 self-start lg:self-auto"
            >
              {[
                { id: 'all', label: 'ทั้งหมด (17)' },
                { id: '2024', label: '2567 (5)' },
                { id: '2025', label: '2568 (4)' },
                { id: '2026', label: '2569 (8)' },
                { id: 'DICEBLUE', label: 'DICEBLUE (2)' },
                { id: 'DICERED', label: 'DICERED (2)' },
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

          <div className="mt-2 divide-y divide-[#D5CDBB] border-b border-[#B7AA92]">
            {visibleMeanings.map((song) => {
              const isUrl = song.reference.startsWith('https://');
              return (
                <article
                  key={`${song.index}-${song.title}`}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
                >
                  <div className="lg:col-span-4 space-y-2 lg:sticky lg:top-24">
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="font-archive-mono font-medium text-[#7A241A] tabular-nums">
                        ลำดับที่ {song.index}
                      </span>
                      <span aria-hidden="true" className="text-[#9E9586]">
                        ·
                      </span>
                      <span className="font-archive-mono text-[#5E574B] tabular-nums">
                        {song.date}
                      </span>
                    </div>

                    <h2 className="font-codex-display text-xl font-medium text-[#1C1915]">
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
                                  className={`w-full ${groupAspectClass} object-cover block`}
                                />
                              </button>
                            </div>
                          )}

                          {song.photos && song.photos.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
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
                        อ้างอิง :{' '}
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
            <CodexChapterDivider label="จบบันทึกภาคผนวกความหมายเพลง" />
          </div>

          <div className="mt-6 flex justify-start">
            <button
              type="button"
              onClick={onBackToCodex}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-normal bg-[#1C1915] text-[#F4EFE6] hover:bg-[#7A241A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>กลับหน้าหลักคัมภีร์สารคดี</span>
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
              aria-label="ปิดภาพ"
              className="absolute top-3 right-3 z-10 p-1.5 bg-[#1C1915]/85 text-[#F4EFE6] hover:bg-[#7A241A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <img
              src={zoomedPhoto.src}
              alt={zoomedPhoto.alt}
              className="w-full max-h-[82vh] object-contain block"
            />
          </div>
        </div>
      )}
    </section>
  );
};
