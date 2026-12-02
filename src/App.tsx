import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import {
  DieFace,
  DOCUMENTARY_CHAPTERS,
  DOCUMENTARY_PHOTOS,
  DocumentaryChapter,
  DocumentaryPhoto,
  OFFICIAL_ASSETS,
} from './data/documentaryData';
import { CodexChapterDivider, CodexFolioHeader } from './components/CodexOrnament';
import { DiePipIcon } from './components/DiePipIcon';
import { DocumentaryImage } from './components/DocumentaryImage';
import { CodexChapterIndex } from './components/DieChapterExplorer';
import {
  AlbumsSection,
  ConcertsAndStagesSection,
  MembersLedgerSection,
  SinglesCatalogSection,
} from './components/MembersDossierSection';
import { LightboxModal } from './components/LightboxModal';
import { SongMeaningsPage } from './components/SongMeaningsPage';

interface ReflectionNote {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

const INITIAL_REFLECTIONS: ReflectionNote[] = [];

const STORAGE_KEY = 'dice-codex-prize-notes-v4';

export default function App() {
  const [activePage, setActivePage] = useState<'codex' | 'song-meanings'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#song-meanings'
      ? 'song-meanings'
      : 'codex'
  );
  const [activeFace, setActiveFace] = useState<DieFace>(1);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [photoFilter, setPhotoFilter] = useState<
    'all' | 'official' | 'identity' | 'concert'
  >('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<DocumentaryPhoto | null>(
    null
  );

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

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reflections));
    } catch {
      // Ignore storage errors
    }
  }, [reflections]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      let current: DieFace = 1;
      for (const ch of DOCUMENTARY_CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            current = ch.face;
          }
        }
      }
      setActiveFace(current);
    };

    const handleHashChange = () => {
      if (window.location.hash === '#song-meanings') {
        setActivePage('song-meanings');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setActivePage('codex');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleHashChange);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openSongMeaningsPage = () => {
    setActivePage('song-meanings');
    if (window.location.hash !== '#song-meanings') {
      window.history.pushState(null, '', '#song-meanings');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCodexSection = (sectionId?: string) => {
    if (activePage !== 'codex') {
      setActivePage('codex');
      if (sectionId) {
        window.history.pushState(null, '', `#${sectionId}`);
        window.setTimeout(() => scrollToSection(sectionId), 50);
      } else {
        window.history.pushState(null, '', '#prologue');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (sectionId) {
      scrollToSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectChapter = (chapter: DocumentaryChapter) => {
    setActiveFace(chapter.face);
    openCodexSection(chapter.id);
  };

  const handleJumpToFace = (face: DieFace) => {
    const found = DOCUMENTARY_CHAPTERS.find((c) => c.face === face);
    if (found) handleSelectChapter(found);
  };

  const filteredPhotos = useMemo(() => {
    if (photoFilter === 'all') return DOCUMENTARY_PHOTOS;
    return DOCUMENTARY_PHOTOS.filter((p) => p.category === photoFilter);
  }, [photoFilter]);

  const handleLightboxNav = (direction: 'prev' | 'next') => {
    if (!lightboxPhoto) return;
    const index = DOCUMENTARY_PHOTOS.findIndex((p) => p.id === lightboxPhoto.id);
    if (index === -1) return;
    const nextIdx =
      direction === 'next'
        ? (index + 1) % DOCUMENTARY_PHOTOS.length
        : (index - 1 + DOCUMENTARY_PHOTOS.length) % DOCUMENTARY_PHOTOS.length;
    setLightboxPhoto(DOCUMENTARY_PHOTOS[nextIdx]);
  };

  const handleSubmitReflection = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = messageInput.trim();
    if (!trimmedMessage) return;

    const newNote: ReflectionNote = {
      id: `note-${Date.now()}`,
      author: authorInput.trim() || 'ผู้เข้าชม',
      message: trimmedMessage,
      createdAt: 'บันทึกใหม่',
    };

    setReflections((prev) => [newNote, ...prev]);
    setAuthorInput('');
    setMessageInput('');
    setFormSavedNotice(true);
    window.setTimeout(() => setFormSavedNotice(false), 3000);
  };

  const heroGroupPhoto = DOCUMENTARY_PHOTOS[0];

  return (
    <div className="min-h-screen flex flex-col codex-parchment-bg text-[#1C1915]">
      {/* TOP BAR */}
      <header className="sticky top-0 z-40 bg-[#EFE8D8]/95 backdrop-blur-sm border-b border-[#B7AA92]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[68px] sm:h-20 flex items-center justify-between gap-2 sm:gap-6">
          {/* Zone 1: Brand Mark */}
          <a
            href="#prologue"
            onClick={(e) => {
              e.preventDefault();
              openCodexSection('prologue');
            }}
            className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A241A]"
            aria-label="PRIZE FOR DICE | DOCUMENTARY — กลับหน้าปฐมบท"
          >
            <img
              src={OFFICIAL_ASSETS.siteLogoBlack}
              alt="PRIZE FOR DICE | DOCUMENTARY"
              className="h-7 sm:h-11 lg:h-12 w-auto block"
            />
          </a>

          {/* Zone 2: Concise Navigation Links */}
          <nav
            aria-label="หมวดหมู่หลัก"
            className="hidden lg:flex items-center gap-5 text-sm font-normal text-[#524C42]"
          >
            <a
              href="#prologue"
              onClick={(e) => {
                e.preventDefault();
                openCodexSection('prologue');
              }}
              className="hover:text-[#7A241A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              ปฐมบท
            </a>
            <a
              href="#chronicle"
              onClick={(e) => {
                e.preventDefault();
                openCodexSection('chronicle');
              }}
              className="hover:text-[#7A241A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              เนื้อหา 6 บท
            </a>
            <a
              href="#members"
              onClick={(e) => {
                e.preventDefault();
                openCodexSection('members');
              }}
              className="hover:text-[#7A241A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              สมาชิก
            </a>
            <a
              href="#singles"
              onClick={(e) => {
                e.preventDefault();
                openCodexSection('singles');
              }}
              className="hover:text-[#7A241A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              เพลงและอัลบั้ม
            </a>
            <a
              href="#concerts"
              onClick={(e) => {
                e.preventDefault();
                openCodexSection('concerts');
              }}
              className="hover:text-[#7A241A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              คอนเสิร์ตและสมุดภาพ
            </a>
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href="https://prizefordice.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-normal border border-[#1C1915] bg-[#FAF6EB] text-[#1C1915] hover:bg-[#1C1915] hover:text-[#F4EFE6] transition-colors whitespace-nowrap shrink-0"
            >
              <span>กลับสู่เว็บไซต์หลัก</span>
              <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={openSongMeaningsPage}
              className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-normal border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'song-meanings'
                  ? 'bg-[#7A241A] border-[#7A241A] text-[#F4EFE6]'
                  : 'border-[#7A241A] bg-[#FAF6EB] text-[#7A241A] hover:bg-[#7A241A] hover:text-[#F4EFE6]'
              }`}
            >
              ความหมายเพลงทั้งหมด
            </button>
          </div>
        </div>

        <div
          className="h-[2px] w-full bg-[#D8CEB9] relative"
          aria-hidden="true"
        >
          <div
            className="h-full bg-[#7A241A] transition-transform duration-150 origin-left"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      <main className="flex-1">
        {activePage === 'song-meanings' ? (
          <SongMeaningsPage
            onBackToCodex={() => openCodexSection('prologue')}
          />
        ) : (
          <>
            {/* DIVISION 1: CODEX COVER FOLIO & PROLOGUE */}
            <section id="prologue" className="scroll-mt-20 py-10 lg:py-16">
              <div className="max-w-[1160px] mx-auto px-6">
                <div className="codex-double-frame bg-[#FAF6EB] p-6 sm:p-10 lg:p-14">
                  {/* Codex Masthead Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 codex-double-rule">
                    <div className="flex items-center gap-3">
                      <DiePipIcon face={1} size={18} variant="cinnabar" />
                      <span className="text-xs font-medium tracking-wide text-[#7A241A]">
                        หมวดที่ 1 · หน้าปกคัมภีร์และปฐมบท
                      </span>
                    </div>
                    <span className="font-archive-mono text-[11px] text-[#5E5446]">
                      หน้าคัมภีร์ที่ ๑ · SONRAY MUSIC · พ.ศ. 2567–2569
                    </span>
                  </div>

                  {/* Codex Frontispiece Emblem */}
                  <div className="mt-8 pb-8 border-b border-[#D8CEB9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <img
                      src={OFFICIAL_ASSETS.siteLogoBlack}
                      alt="PRIZE FOR DICE | DOCUMENTARY"
                      className="h-14 sm:h-20 lg:h-24 w-auto self-start block"
                    />
                    <p className="font-archive-mono text-xs text-[#5E5446]">
                      จดหมายเหตุและสารานุกรมวง DICE ฉบับสมบูรณ์
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                      <div>
                        <h1 className="font-codex-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.3] text-[#1C1915] text-balance">
                          คัมภีร์สารคดี DICE
                        </h1>

                        <p className="mt-4 text-base sm:text-lg text-[#453F35] leading-relaxed">
                          บันทึกข้อมูลวงบอยกรุ๊ป DICE จากค่าย SONRAY MUSIC
                          สมาชิกทั้ง 10 คน ผลงานเพลง อัลบั้ม คอนเสิร์ต
                          และเหตุการณ์สำคัญตั้งแต่ปี 2566 ถึง 2569
                        </p>

                        <p className="mt-4 text-[15px] leading-[1.85] text-[#3E3931] first-letter:font-codex-display first-letter:text-[1.4em] first-letter:font-medium first-letter:text-[#7A241A]">
                          ข้อมูลในเว็บไซต์นี้รวบรวมเนื้อหาสารคดี ลำดับเหตุการณ์
                          รายนามสมาชิก และภาพบันทึกทางการที่เกี่ยวข้องกับศิลปินวง
                          DICE เพื่อเป็นคลังอ้างอิงสำหรับผู้สนใจและแฟนคลับ PRIZE
                        </p>
                      </div>

                      {/* Official Brand Logos: Original DICE, New 2026 DICE, PRIZE */}
                      <div className="pt-5 border-t border-[#D8CEB9]">
                        <p className="text-xs font-medium text-[#5E5446] mb-3">
                          ตราประทับประจำวงและแฟนคลับอย่างเป็นทางการ
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                          <div className="border border-[#B7AA92] bg-[#EFE8D8] p-2">
                            <div className="aspect-square bg-black overflow-hidden">
                              <img
                                src={OFFICIAL_ASSETS.diceLogo}
                                alt="โลโก้ DICE เดิม"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <p className="mt-2 text-center font-archive-mono text-[11px] text-[#3E3931]">
                              DICE (2567)
                            </p>
                          </div>

                          <div className="border border-[#B7AA92] bg-[#EFE8D8] p-2">
                            <div className="aspect-square bg-[#7B1FFF] overflow-hidden">
                              <img
                                src={OFFICIAL_ASSETS.diceLogoNew}
                                alt="โลโก้ DICE ใหม่ปี 2569"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <p className="mt-2 text-center font-archive-mono text-[11px] text-[#3E3931]">
                              DICE (2569)
                            </p>
                          </div>

                          <div className="border border-[#B7AA92] bg-[#EFE8D8] p-2">
                            <div className="aspect-square bg-black overflow-hidden">
                              <img
                                src={OFFICIAL_ASSETS.prizeLogo}
                                alt="โลโก้ PRIZE"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <p className="mt-2 text-center font-archive-mono text-[11px] text-[#3E3931]">
                              PRIZE
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#D8CEB9] flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleJumpToFace(1)}
                          className="inline-flex items-center gap-2.5 px-6 py-2.5 text-sm font-normal bg-[#7A241A] text-[#F4EFE6] hover:bg-[#5E1B13] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>เปิดอ่านบทที่ ๑</span>
                          <ArrowDown className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <a
                          href="https://prizefordice.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-normal border border-[#1C1915] bg-[#EFE8D8]/70 text-[#1C1915] hover:bg-[#1C1915] hover:text-[#F4EFE6] transition-colors whitespace-nowrap"
                        >
                          <span>กลับสู่เว็บไซต์หลัก</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    {/* Right: Official 10-Member Group Portrait */}
                    <div className="lg:col-span-6">
                      <DocumentaryImage
                        photo={heroGroupPhoto}
                        priority
                        onInspect={setLightboxPhoto}
                      />
                    </div>
                  </div>

                  {/* Codex Archival Key Facts Ledger */}
                  <dl className="mt-10 pt-8 border-t border-[#D8CEB9] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                    <div>
                      <dt className="text-xs text-[#6B6356]">วันเดบิวต์</dt>
                      <dd className="mt-1 font-codex-display text-lg font-medium text-[#1C1915] tabular-nums">
                        19 มีนาคม 2567
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B6356]">จำนวนสมาชิก</dt>
                      <dd className="mt-1 font-codex-display text-lg font-medium text-[#1C1915] tabular-nums">
                        10 คน
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B6356]">สังกัด</dt>
                      <dd className="mt-1 font-codex-display text-lg font-medium text-[#1C1915]">
                        SONRAY MUSIC
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B6356]">ค่าย</dt>
                      <dd className="mt-1 font-codex-display text-lg font-medium text-[#1C1915]">
                        TADA ENTERTAINMENT
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B6356]">แฟนคลับ</dt>
                      <dd className="mt-1 font-codex-display text-lg font-medium text-[#1C1915]">
                        PRIZE
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B6356]">อัลบั้มชุดแรก</dt>
                      <dd className="mt-1 font-codex-display text-lg font-medium text-[#1C1915] flex items-center gap-2">
                        <span>POSSIBILITIES</span>
                        <DiePipIcon face={6} size={18} variant="cinnabar" />
                      </dd>
                    </div>
                  </dl>

                  {/* Master Codex Table of Contents */}
                  <div className="mt-8 pt-6 border-t border-[#D8CEB9]">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-medium text-[#5E5446]">
                        สารบัญคัมภีร์สารคดี
                      </p>
                      <span className="font-archive-mono text-[11px] text-[#736C60]">
                        ๘ หมวดหลัก · ภาคผนวกบทเพลง
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 text-xs">
                      {[
                        { href: '#prologue', num: 'หมวด ๑', label: 'ปฐมบท' },
                        {
                          href: '#chronicle',
                          num: 'หมวด ๒',
                          label: 'เนื้อหา 6 บท',
                        },
                        {
                          href: '#members',
                          num: 'หมวด ๓',
                          label: 'สมาชิก 10 คน',
                        },
                        { href: '#singles', num: 'หมวด ๔', label: 'ซิงเกิล' },
                        { href: '#albums', num: 'หมวด ๕', label: 'อัลบั้ม' },
                        {
                          href: '#concerts',
                          num: 'หมวด ๖',
                          label: 'คอนเสิร์ต',
                        },
                        { href: '#gallery', num: 'หมวด ๗', label: 'สมุดภาพ' },
                      ].map((cat) => (
                        <a
                          key={cat.href}
                          href={cat.href}
                          className="p-3 border border-[#CFC4AE] bg-[#EFE8D8]/70 hover:border-[#7A241A] hover:bg-[#FAF6EB] transition-colors block"
                        >
                          <span className="block font-medium text-[#7A241A] tabular-nums">
                            {cat.num}
                          </span>
                          <span className="block mt-0.5 text-[#1C1915]">
                            {cat.label}
                          </span>
                        </a>
                      ))}
                      <button
                        type="button"
                        onClick={openSongMeaningsPage}
                        className="p-3 border border-[#7A241A]/55 bg-[#EFE8D8]/70 hover:border-[#7A241A] hover:bg-[#FAF6EB] transition-colors block text-left cursor-pointer"
                      >
                        <span className="block font-medium text-[#7A241A]">
                          ภาคผนวก
                        </span>
                        <span className="block mt-0.5 text-[#1C1915]">
                          ความหมายเพลงทั้งหมด
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CODEX CHAPTER INDEX */}
            <CodexChapterIndex
              activeFace={activeFace}
              onSelectChapter={handleSelectChapter}
            />

            {/* DIVISION 2: THE 6 CHAPTERS AS CODEX LEAVES */}
            <section
              id="chronicle"
              aria-label="หมวดที่ 2 เนื้อหา 6 บท"
              className="scroll-mt-20 max-w-[1160px] mx-auto px-6 py-16 lg:py-24"
            >
              <CodexFolioHeader
                folioCode="หน้าคัมภีร์ที่ ๒ · บันทึก ๖ บท"
                sectionTag="หมวดที่ 2 · เนื้อหาสารคดี"
                title="เรื่องราว 6 บท"
                subtitle="เส้นทางจากจุดเริ่มต้นในรายการ 789 SURVIVAL สู่การเดบิวต์และบทพิสูจน์บนเวทีใหญ่"
              />

              <div className="mt-12 space-y-12">
                {DOCUMENTARY_CHAPTERS.map((chapter, chapterIdx) => {
                  const chapterPhotos = (chapter.photoIds ?? [])
                    .map((id) => DOCUMENTARY_PHOTOS.find((p) => p.id === id))
                    .filter((p): p is DocumentaryPhoto => Boolean(p));

                  const photoSplit = Math.ceil(chapterPhotos.length / 2);

                  return (
                    <React.Fragment key={chapter.id}>
                      {chapterIdx > 0 && (
                        <CodexChapterDivider
                          face={chapter.face}
                          label={`บทที่ ${chapter.thaiNumeral}`}
                        />
                      )}

                      <article
                        id={chapter.id}
                        className="scroll-mt-24 codex-folio-leaf p-6 sm:p-10 lg:p-12"
                      >
                        {/* Running Leaf Header */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D8CEB9] text-xs text-[#5E5446]">
                          <div className="flex items-center gap-3">
                            <DiePipIcon
                              face={chapter.face}
                              size={20}
                              variant="cinnabar"
                            />
                            <span className="font-medium text-[#7A241A]">
                              {chapter.kicker}
                            </span>
                          </div>
                          <span className="font-archive-mono text-[11px]">
                            หน้าบทที่ {chapter.thaiNumeral} · {chapter.location}
                          </span>
                        </div>

                        <div className="mt-6 max-w-3xl pb-6 border-b border-[#E5DEC9]">
                          <h3 className="font-codex-display text-2xl sm:text-3xl font-medium leading-[1.35] text-[#1C1915] text-balance">
                            {chapter.title}
                          </h3>
                          <p className="mt-2 text-base sm:text-lg text-[#524C42]">
                            {chapter.subtitle}
                          </p>
                        </div>

                        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                          <div className="lg:col-span-8 space-y-6">
                            {chapter.paragraphs.map((para, idx) => (
                              <p
                                key={idx}
                                className={`text-[16px] sm:text-[17px] leading-[1.92] text-[#24201B] max-w-[64ch] ${
                                  idx === 0
                                    ? 'first-letter:font-codex-display first-letter:text-[1.48em] first-letter:font-medium first-letter:leading-none first-letter:text-[#7A241A]'
                                    : ''
                                }`}
                              >
                                {para}
                              </p>
                            ))}

                            {chapterPhotos.length === 1 && (
                              <div className="pt-4">
                                <DocumentaryImage
                                  photo={chapterPhotos[0]}
                                  onInspect={setLightboxPhoto}
                                />
                              </div>
                            )}

                            {chapterPhotos.length === 3 && (
                              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
                                {chapterPhotos.map((photo) => (
                                  <DocumentaryImage
                                    key={photo.id}
                                    photo={photo}
                                    onInspect={setLightboxPhoto}
                                  />
                                ))}
                              </div>
                            )}

                            {chapterPhotos.length > 1 &&
                              chapterPhotos.length !== 3 && (
                                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                                  {[
                                    chapterPhotos.slice(0, photoSplit),
                                    chapterPhotos.slice(photoSplit),
                                  ]
                                    .filter((col) => col.length > 0)
                                    .map((colPhotos, colIdx) => (
                                      <div key={colIdx} className="space-y-6">
                                        {colPhotos.map((photo) => (
                                          <DocumentaryImage
                                            key={photo.id}
                                            photo={photo}
                                            onInspect={setLightboxPhoto}
                                          />
                                        ))}
                                      </div>
                                    ))}
                                </div>
                              )}
                          </div>

                          {/* Classical Marginalia Gloss */}
                          <aside className="lg:col-span-4 lg:sticky lg:top-24">
                            <div className="p-5 border border-[#B7AA92] bg-[#EFE8D8]/75">
                              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#CFC4AE]">
                                <span className="font-archive-mono text-[11px] font-medium text-[#7A241A]">
                                  หมายเหตุริมหน้า · {chapter.marginNote.code}
                                </span>
                                <DiePipIcon
                                  face={chapter.face}
                                  size={15}
                                  variant="ink"
                                />
                              </div>
                              <h4 className="mt-3 text-sm font-medium text-[#1C1915]">
                                {chapter.marginNote.label}
                              </h4>
                              <p className="mt-2 text-[13px] leading-[1.82] text-[#453F35]">
                                {chapter.marginNote.body}
                              </p>

                              {chapter.face < 6 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleJumpToFace(
                                      (chapter.face + 1) as DieFace
                                    )
                                  }
                                  className="mt-4 pt-3 border-t border-[#CFC4AE] w-full text-left text-xs font-medium text-[#7A241A] hover:underline underline-offset-4 cursor-pointer flex items-center justify-between"
                                >
                                  <span>เปิดอ่านบทที่ {chapter.face + 1}</span>
                                  <ArrowDown
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                              )}
                            </div>
                          </aside>
                        </div>
                      </article>
                    </React.Fragment>
                  );
                })}
              </div>
            </section>

            {/* DIVISION 3: MEMBERS LEDGER */}
            <MembersLedgerSection />

            {/* DIVISION 4: SINGLES CATALOG ONLY */}
            <SinglesCatalogSection
              onOpenSongMeanings={openSongMeaningsPage}
            />

            {/* DIVISION 5: ALBUMS SECTION ONLY */}
            <AlbumsSection />

            {/* DIVISION 6: CONCERTS & LIVE STAGES (SEPARATED) */}
            <ConcertsAndStagesSection />

            {/* DIVISION 7: PHOTOGRAPHIC PLATES (DARK ARCHIVAL FOLIO WITH WHITE LOGO) */}
            <section
              id="gallery"
              aria-label="หมวดที่ 7 สมุดภาพ"
              className="scroll-mt-20 bg-[#191714] text-[#EAE3D5] border-y border-[#38332B] py-16 lg:py-24"
            >
              <div className="max-w-[1160px] mx-auto px-6">
                <div className="pb-6 border-b border-[#4B443A]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#342F28]">
                    <img
                      src={OFFICIAL_ASSETS.siteLogoWhite}
                      alt="PRIZE FOR DICE | DOCUMENTARY"
                      className="h-12 sm:h-14 lg:h-16 w-auto self-start block"
                    />
                    <span className="font-archive-mono text-[11px] text-[#BEB6A6]">
                      หน้าคัมภีร์ที่ ๗ · สมุดภาพหลักฐาน
                    </span>
                  </div>

                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#D8A66D]">
                        หมวดที่ 7 · สมุดภาพ
                      </p>
                      <h2 className="mt-2 font-codex-display text-2xl sm:text-3xl font-medium text-[#F4EFE6] text-balance">
                        คลังภาพทางการและภาพประกอบสารคดี
                      </h2>
                    </div>

                    <div
                      role="tablist"
                      aria-label="กรองหมวดหมู่ภาพ"
                      className="flex flex-wrap items-center gap-1 p-1 bg-[#24211C] border border-[#3E3830] shrink-0 self-start lg:self-auto"
                    >
                      {[
                        { id: 'all', label: 'ทั้งหมด (18)' },
                        { id: 'official', label: 'ภาพทางการ (3)' },
                        { id: 'identity', label: 'อัตลักษณ์วง (5)' },
                        { id: 'concert', label: 'เวทีคอนเสิร์ต (10)' },
                      ].map((tab) => {
                        const active = photoFilter === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() =>
                              setPhotoFilter(
                                tab.id as
                                  | 'all'
                                  | 'official'
                                  | 'identity'
                                  | 'concert'
                              )
                            }
                            className={`px-3.5 py-2 text-xs font-normal transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                              active
                                ? 'bg-[#F4EFE6] text-[#191714]'
                                : 'text-[#BEB6A6] hover:text-[#F4EFE6]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                  {[
                    filteredPhotos.slice(
                      0,
                      Math.ceil(filteredPhotos.length / 2)
                    ),
                    filteredPhotos.slice(Math.ceil(filteredPhotos.length / 2)),
                  ]
                    .filter((col) => col.length > 0)
                    .map((columnPhotos, colIdx) => (
                      <div key={colIdx} className="space-y-10">
                        {columnPhotos.map((photo) => (
                          <div key={photo.id}>
                            <div className="mb-2.5 flex items-center justify-between font-archive-mono text-[11px] text-[#9E9586]">
                              <span>
                                {photo.frameNumber} · {photo.categoryLabel}
                              </span>
                              <span>บทที่ {photo.faceRef}</span>
                            </div>
                            <DocumentaryImage
                              photo={photo}
                              darkSurface
                              onInspect={setLightboxPhoto}
                            />
                          </div>
                        ))}
                      </div>
                    ))}
                </div>
              </div>
            </section>

            {/* DIVISION 8: READER GUESTBOOK */}
            <section
              id="guestbook"
              aria-label="หมวดที่ 8 บันทึกผู้เข้าชม"
              className="scroll-mt-20 max-w-[1160px] mx-auto px-6 py-16 lg:py-20"
            >
              <CodexFolioHeader
                folioCode="หน้าคัมภีร์ที่ ๘ · สมุดลงนามท้ายเล่ม"
                sectionTag="หมวดที่ 8 · บันทึกผู้เข้าชม"
                title="ข้อความจากผู้อ่านและ PRIZE"
              />

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5">
                  <form
                    onSubmit={handleSubmitReflection}
                    className="codex-folio-leaf p-6 space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="reflection-author"
                        className="block text-xs font-medium text-[#3E3931] mb-1.5"
                      >
                        ชื่อผู้บันทึก
                      </label>
                      <input
                        id="reflection-author"
                        type="text"
                        value={authorInput}
                        onChange={(e) => setAuthorInput(e.target.value)}
                        placeholder="ระบุชื่อหรือนามแฝง"
                        maxLength={60}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#EFE8D8]/70 border border-[#B7AA92] focus:outline-none focus:border-[#7A241A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reflection-message"
                        className="block text-xs font-medium text-[#3E3931] mb-1.5"
                      >
                        ข้อความ
                      </label>
                      <textarea
                        id="reflection-message"
                        rows={4}
                        required
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        placeholder="เขียนข้อความ..."
                        maxLength={320}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#EFE8D8]/70 border border-[#B7AA92] focus:outline-none focus:border-[#7A241A] resize-y"
                      />
                    </div>

                    <div className="flex items-center gap-4 pt-1">
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-normal bg-[#1C1915] text-[#F4EFE6] hover:bg-[#7A241A] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        บันทึกข้อความ
                      </button>

                      {formSavedNotice && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A241A]">
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>บันทึกแล้ว</span>
                        </span>
                      )}
                    </div>
                  </form>
                </div>

                <div className="lg:col-span-7 codex-folio-leaf p-6 sm:p-8">
                  <div className="flex items-center justify-between pb-3 border-b border-[#C9C0AE]">
                    <span className="text-xs font-medium text-[#3E3931]">
                      รายการบันทึก ({reflections.length})
                    </span>
                    <span className="font-archive-mono text-[11px] text-[#736C60]">
                      ล่าสุดอยู่ด้านบน
                    </span>
                  </div>

                  {reflections.length === 0 ? (
                    <p className="py-8 text-center text-sm text-[#685F51]">
                      ยังไม่มีบันทึกข้อความจากผู้เข้าชม สามารถเขียนข้อความแรกได้ทางด้านซ้าย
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
          </>
        )}
      </main>

      {/* CODEX COLOPHON FOOTER */}
      <footer className="bg-[#E8DFCD] border-t-2 border-[#8D816B] py-12">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between gap-10 pb-8 border-b border-[#C9C0AE]">
            <div className="max-w-md">
              <img
                src={OFFICIAL_ASSETS.siteLogoBlack}
                alt="PRIZE FOR DICE | DOCUMENTARY"
                className="h-14 sm:h-16 w-auto block"
              />
              <p className="mt-4 text-xs leading-relaxed text-[#524C42]">
                รวบรวมข้อมูลวง DICE สมาชิกทั้ง 10 คน ซิงเกิล อัลบั้ม คอนเสิร์ต
                ความหมายเพลง และสมุดภาพแยกตามหมวดหมู่ในรูปแบบคัมภีร์สารคดี
              </p>
              <a
                href="https://prizefordice.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs border border-[#1C1915] bg-[#FAF6EB] text-[#1C1915] hover:bg-[#1C1915] hover:text-[#F4EFE6] transition-colors"
              >
                <span>กลับสู่เว็บไซต์หลัก (prizefordice.com)</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap gap-10 text-xs text-[#524C42]">
              <div>
                <p className="font-medium text-[#1C1915] mb-2">สารบัญหมวดหมู่</p>
                <ul className="space-y-1.5">
                  <li>
                    <a
                      href="#prologue"
                      onClick={(e) => {
                        e.preventDefault();
                        openCodexSection('prologue');
                      }}
                      className="hover:text-[#7A241A]"
                    >
                      หมวดที่ 1: ปฐมบท
                    </a>
                  </li>
                  <li>
                    <a
                      href="#chronicle"
                      onClick={(e) => {
                        e.preventDefault();
                        openCodexSection('chronicle');
                      }}
                      className="hover:text-[#7A241A]"
                    >
                      หมวดที่ 2: เนื้อหา 6 บท
                    </a>
                  </li>
                  <li>
                    <a
                      href="#members"
                      onClick={(e) => {
                        e.preventDefault();
                        openCodexSection('members');
                      }}
                      className="hover:text-[#7A241A]"
                    >
                      หมวดที่ 3: สมาชิก 10 คน
                    </a>
                  </li>
                  <li>
                    <a
                      href="#singles"
                      onClick={(e) => {
                        e.preventDefault();
                        openCodexSection('singles');
                      }}
                      className="hover:text-[#7A241A]"
                    >
                      หมวดที่ 4: ผลงานเพลง (ซิงเกิล)
                    </a>
                  </li>
                  <li>
                    <a
                      href="#albums"
                      onClick={(e) => {
                        e.preventDefault();
                        openCodexSection('albums');
                      }}
                      className="hover:text-[#7A241A]"
                    >
                      หมวดที่ 5: อัลบั้ม
                    </a>
                  </li>
                  <li>
                    <a
                      href="#concerts"
                      onClick={(e) => {
                        e.preventDefault();
                        openCodexSection('concerts');
                      }}
                      className="hover:text-[#7A241A]"
                    >
                      หมวดที่ 6: รวมคอนเสิร์ตทั้งหมดของ DICE
                    </a>
                  </li>
                  <li>
                    <a
                      href="#gallery"
                      onClick={(e) => {
                        e.preventDefault();
                        openCodexSection('gallery');
                      }}
                      className="hover:text-[#7A241A]"
                    >
                      หมวดที่ 7: สมุดภาพ
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={openSongMeaningsPage}
                      className="hover:text-[#7A241A] cursor-pointer text-left"
                    >
                      ภาคผนวก: ความหมายเพลงทั้งหมด
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-medium text-[#1C1915] mb-2">ข้อมูลอ้างอิง</p>
                <ul className="space-y-1.5">
                  <li>ศิลปิน: DICE</li>
                  <li>สังกัด: SONRAY MUSIC</li>
                  <li>ค่าย: TADA ENTERTAINMENT</li>
                  <li>แฟนคลับ: PRIZE (18 ส.ค. 2567)</li>
                  <li>เดบิวต์: 19 มีนาคม 2567 (Mona Lisa)</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-archive-mono text-[#685F51]">
            <div className="flex items-center gap-2">
              <DiePipIcon face={6} size={14} variant="cinnabar" />
              <span>PRIZE FOR DICE | DOCUMENTARY</span>
            </div>
            <span>คัมภีร์สารคดี DICE · SONRAY MUSIC</span>
          </div>
        </div>
      </footer>

      <LightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
        onPrev={() => handleLightboxNav('prev')}
        onNext={() => handleLightboxNav('next')}
      />
    </div>
  );
}
