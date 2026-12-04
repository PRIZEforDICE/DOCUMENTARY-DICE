import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe,
  Menu,
  X,
} from 'lucide-react';
import {
  DieFace,
  DocumentaryChapter,
  OFFICIAL_ASSETS,
} from './data/documentaryData';
import {
  getDocumentaryChapters,
  getDocumentaryPhotos,
  Language,
  LANGUAGE_OPTIONS,
  UI_COPY,
} from './data/localization';
import { CodexChapterDivider, CodexFolioHeader } from './components/CodexOrnament';
import { DiePipIcon } from './components/DiePipIcon';
import { DocumentaryImage } from './components/DocumentaryImage';
import { CodexChapterIndex } from './components/DieChapterExplorer';
import {
  AlbumsSection,
  ConcertsAndStagesSection,
  MembersRosterBoard,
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
const LANG_STORAGE_KEY = 'dice-codex-lang-v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && LANGUAGE_OPTIONS.some((option) => option.code === saved)) {
        return saved as Language;
      }
    } catch {
      // Ignore storage errors
    }
    return 'th';
  });

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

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
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);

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

  const t = UI_COPY[lang];
  const chapters = useMemo(() => getDocumentaryChapters(lang), [lang]);
  const photos = useMemo(() => getDocumentaryPhotos(lang), [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
  }, [lang, t.pageTitle]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reflections));
    } catch {
      // Ignore storage errors
    }
  }, [reflections]);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [langMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      let current: DieFace = 1;
      for (const ch of chapters) {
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
  }, [chapters]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openSongMeaningsPage = () => {
    setMobileMenuOpen(false);
    setActivePage('song-meanings');
    if (window.location.hash !== '#song-meanings') {
      window.history.pushState(null, '', '#song-meanings');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCodexSection = (sectionId?: string) => {
    setMobileMenuOpen(false);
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
    const found = chapters.find((c) => c.face === face);
    if (found) handleSelectChapter(found);
  };

  const filteredPhotos = useMemo(() => {
    if (photoFilter === 'all') return photos;
    return photos.filter((p) => p.category === photoFilter);
  }, [photoFilter, photos]);

  const lightboxPhoto = useMemo(
    () =>
      lightboxPhotoId
        ? photos.find((p) => p.id === lightboxPhotoId) ?? null
        : null,
    [lightboxPhotoId, photos]
  );

  const handleLightboxNav = (direction: 'prev' | 'next') => {
    if (!lightboxPhotoId) return;
    const index = photos.findIndex((p) => p.id === lightboxPhotoId);
    if (index === -1) return;
    const nextIdx =
      direction === 'next'
        ? (index + 1) % photos.length
        : (index - 1 + photos.length) % photos.length;
    setLightboxPhotoId(photos[nextIdx].id);
  };

  const handleSubmitReflection = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = messageInput.trim();
    if (!trimmedMessage) return;

    const newNote: ReflectionNote = {
      id: `note-${Date.now()}`,
      author: authorInput.trim() || t.guestbook.defaultAuthor,
      message: trimmedMessage,
      createdAt: t.guestbook.newEntryTime,
    };

    setReflections((prev) => [newNote, ...prev]);
    setAuthorInput('');
    setMessageInput('');
    setFormSavedNotice(true);
    window.setTimeout(() => setFormSavedNotice(false), 3000);
  };

  const handleSelectLanguage = (nextLang: Language) => {
    setLang(nextLang);
    setLangMenuOpen(false);
  };

  const heroGroupPhoto = photos[0];

  return (
    <div className="min-h-screen flex flex-col codex-parchment-bg text-[#1C1915] overflow-x-clip">
      {/* TOP BAR */}
      <header className="sticky top-0 z-40 bg-[#EFE8D8]/95 backdrop-blur-sm border-b border-[#B7AA92]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Zone 1: Brand Mark */}
          <a
            href="#prologue"
            onClick={(e) => {
              e.preventDefault();
              openCodexSection('prologue');
            }}
            className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A241A]"
            aria-label={t.header.brandAria}
          >
            <img
              src={OFFICIAL_ASSETS.siteLogoBlack}
              alt="PRIZE FOR DICE | DOCUMENTARY"
              className="h-8 sm:h-11 lg:h-12 w-auto max-w-[165px] sm:max-w-none object-contain block"
            />
          </a>

          {/* Zone 2: Desktop Concise Navigation Links */}
          <nav
            aria-label={t.header.navAria}
            className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-normal text-[#524C42]"
          >
            <a
              href="#prologue"
              onClick={(e) => {
                e.preventDefault();
                openCodexSection('prologue');
              }}
              className="hover:text-[#7A241A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.prologue}
            </a>
            <a
              href="#chronicle"
              onClick={(e) => {
                e.preventDefault();
                openCodexSection('chronicle');
              }}
              className="hover:text-[#7A241A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.chronicle}
            </a>
            <a
              href="#members"
              onClick={(e) => {
                e.preventDefault();
                openCodexSection('members');
              }}
              className="hover:text-[#7A241A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.members}
            </a>
            <a
              href="#singles"
              onClick={(e) => {
                e.preventDefault();
                openCodexSection('singles');
              }}
              className="hover:text-[#7A241A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.discography}
            </a>
            <a
              href="#concerts"
              onClick={(e) => {
                e.preventDefault();
                openCodexSection('concerts');
              }}
              className="hover:text-[#7A241A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.stagesAndGallery}
            </a>
          </nav>

          {/* Zone 3: Language Switcher + Actions + Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href="https://prizefordice.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 px-3 py-2 text-xs font-normal border border-[#1C1915] bg-[#FAF6EB] text-[#1C1915] hover:bg-[#1C1915] hover:text-[#F4EFE6] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.header.mainSite}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={openSongMeaningsPage}
              className={`hidden md:inline-flex px-3 py-2 text-xs font-normal border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'song-meanings'
                  ? 'bg-[#7A241A] border-[#7A241A] text-[#F4EFE6]'
                  : 'border-[#7A241A] bg-[#FAF6EB] text-[#7A241A] hover:bg-[#7A241A] hover:text-[#F4EFE6]'
              }`}
            >
              {t.header.songMeanings}
            </button>

            {/* Globe Language Selector */}
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={langMenuOpen}
                aria-label={t.header.languageSelectorAria}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 min-h-[40px] sm:min-h-[36px] text-xs font-medium border border-[#B7AA92] bg-[#FAF6EB] text-[#1C1915] hover:border-[#7A241A] hover:text-[#7A241A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-archive-mono uppercase tracking-wider text-[11px]">
                  {lang}
                </span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-150 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {langMenuOpen && (
                <div
                  role="menu"
                  aria-label={t.header.languageMenuAria}
                  className="absolute right-0 mt-1.5 w-56 max-h-[70vh] overflow-y-auto bg-[#FAF6EB] border border-[#B7AA92] shadow-lg py-1.5 z-50"
                >
                  <div className="px-3.5 pt-1.5 pb-1.5 text-[11px] font-medium text-[#70675B] border-b border-[#E5DEC9]">
                    {t.header.languageMenuHeading}
                  </div>
                  <div className="py-1">
                    {LANGUAGE_OPTIONS.map((option) => {
                      const isActive = lang === option.code;
                      return (
                        <button
                          key={option.code}
                          type="button"
                          role="menuitemradio"
                          aria-checked={isActive}
                          onClick={() => handleSelectLanguage(option.code)}
                          className={`w-full px-3.5 py-2.5 min-h-[40px] text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#EFE8D8] text-[#7A241A] font-medium'
                              : 'text-[#1C1915] hover:bg-[#EFE8D8]/70'
                          }`}
                        >
                          <span className="truncate">{option.label}</span>
                          {isActive && (
                            <Check
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Drawer Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? t.header.closeMenuAria : t.header.openMenuAria
              }
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#B7AA92] bg-[#FAF6EB] text-[#1C1915] hover:border-[#7A241A] hover:text-[#7A241A] transition-colors cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#CFC4AE] bg-[#FAF6EB] px-4 py-4 space-y-3 shadow-md max-h-[80vh] overflow-y-auto">
            <nav aria-label={t.header.navAria} className="divide-y divide-[#E5DEC9]">
              {[
                { id: 'prologue', label: t.header.prologue },
                { id: 'chronicle', label: t.header.chronicle },
                { id: 'members', label: t.header.members },
                { id: 'singles', label: t.header.discography },
                { id: 'concerts', label: t.header.stagesAndGallery },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    openCodexSection(item.id);
                  }}
                  className="flex items-center justify-between py-2.5 min-h-[44px] text-sm text-[#1C1915] hover:text-[#7A241A]"
                >
                  <span>{item.label}</span>
                  <span className="font-archive-mono text-[11px] text-[#7A241A]">
                    #
                  </span>
                </a>
              ))}
            </nav>

            <div className="pt-2 border-t border-[#CFC4AE] flex flex-col gap-2">
              <button
                type="button"
                onClick={openSongMeaningsPage}
                className={`w-full min-h-[44px] px-4 py-2.5 text-xs font-medium border text-center transition-colors cursor-pointer ${
                  activePage === 'song-meanings'
                    ? 'bg-[#7A241A] border-[#7A241A] text-[#F4EFE6]'
                    : 'border-[#7A241A] bg-[#EFE8D8]/70 text-[#7A241A]'
                }`}
              >
                {t.header.songMeanings}
              </button>
              <a
                href="https://prizefordice.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium border border-[#1C1915] bg-[#FAF6EB] text-[#1C1915]"
              >
                <span>{t.footer.mainSiteBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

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
            lang={lang}
            onBackToCodex={() => openCodexSection('prologue')}
          />
        ) : (
          <>
            {/* DIVISION 1: CODEX COVER FOLIO & PROLOGUE */}
            <section
              id="prologue"
              className="scroll-mt-20 py-6 sm:py-10 lg:py-16"
            >
              <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
                <div className="codex-double-frame bg-[#FAF6EB] p-4 sm:p-10 lg:p-14">
                  {/* Codex Masthead Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 pb-4 sm:pb-5 codex-double-rule">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <DiePipIcon face={1} size={18} variant="cinnabar" />
                      <span className="text-xs font-medium tracking-wide text-[#7A241A]">
                        {t.prologue.sectionTag}
                      </span>
                    </div>
                    <span className="font-archive-mono text-[11px] text-[#5E5446]">
                      {t.prologue.folioSpan}
                    </span>
                  </div>

                  {/* Codex Frontispiece Emblem */}
                  <div className="mt-6 sm:mt-8 pb-6 sm:pb-8 border-b border-[#D8CEB9] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <img
                      src={OFFICIAL_ASSETS.siteLogoBlack}
                      alt="PRIZE FOR DICE | DOCUMENTARY"
                      className="h-11 sm:h-20 lg:h-24 w-auto self-start block"
                    />
                    <p className="font-archive-mono text-xs text-[#5E5446]">
                      {t.prologue.frontispieceCaption}
                    </p>
                  </div>

                  <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                      <div>
                        <h1 className="font-codex-display text-2xl sm:text-4xl lg:text-[42px] font-medium leading-[1.3] text-[#1C1915] text-balance">
                          {t.prologue.title}
                        </h1>

                        <p className="mt-4 text-base sm:text-lg text-[#453F35] leading-relaxed">
                          {t.prologue.lead}
                        </p>

                        <p className="mt-4 text-[15px] leading-[1.85] text-[#3E3931] first-letter:font-codex-display first-letter:text-[1.4em] first-letter:font-medium first-letter:text-[#7A241A]">
                          {t.prologue.body}
                        </p>
                      </div>

                      {/* Official Brand Logos: Original DICE, New 2026 DICE, PRIZE */}
                      <div className="pt-5 border-t border-[#D8CEB9]">
                        <p className="text-xs font-medium text-[#5E5446] mb-3">
                          {t.prologue.sealsLabel}
                        </p>
                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                          <div className="border border-[#B7AA92] bg-[#EFE8D8] p-1.5 sm:p-2">
                            <div className="aspect-square bg-black overflow-hidden">
                              <img
                                src={OFFICIAL_ASSETS.diceLogo}
                                alt={t.prologue.sealOriginalAlt}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <p className="mt-1.5 sm:mt-2 text-center font-archive-mono text-[10px] sm:text-[11px] text-[#3E3931]">
                              {t.prologue.sealOriginalYear}
                            </p>
                          </div>

                          <div className="border border-[#B7AA92] bg-[#EFE8D8] p-1.5 sm:p-2">
                            <div className="aspect-square bg-[#7B1FFF] overflow-hidden">
                              <img
                                src={OFFICIAL_ASSETS.diceLogoNew}
                                alt={t.prologue.sealNewAlt}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <p className="mt-1.5 sm:mt-2 text-center font-archive-mono text-[10px] sm:text-[11px] text-[#3E3931]">
                              {t.prologue.sealNewYear}
                            </p>
                          </div>

                          <div className="border border-[#B7AA92] bg-[#EFE8D8] p-1.5 sm:p-2">
                            <div className="aspect-square bg-black overflow-hidden">
                              <img
                                src={OFFICIAL_ASSETS.prizeLogo}
                                alt={t.prologue.sealPrizeAlt}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <p className="mt-1.5 sm:mt-2 text-center font-archive-mono text-[10px] sm:text-[11px] text-[#3E3931]">
                              PRIZE
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#D8CEB9] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleJumpToFace(1)}
                          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 sm:py-2.5 min-h-[44px] text-sm font-normal bg-[#7A241A] text-[#F4EFE6] hover:bg-[#5E1B13] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{t.prologue.ctaReadChapterOne}</span>
                          <ArrowDown className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <a
                          href="https://prizefordice.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 min-h-[44px] text-sm font-normal border border-[#1C1915] bg-[#EFE8D8]/70 text-[#1C1915] hover:bg-[#1C1915] hover:text-[#F4EFE6] transition-colors whitespace-nowrap"
                        >
                          <span>{t.prologue.ctaMainSite}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    {/* Right: Official 10-Member Group Portrait */}
                    <div className="lg:col-span-6">
                      <DocumentaryImage
                        photo={heroGroupPhoto}
                        lang={lang}
                        priority
                        onInspect={(p) => setLightboxPhotoId(p.id)}
                      />
                    </div>
                  </div>

                  {/* Codex Archival Key Facts Ledger */}
                  <dl className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[#D8CEB9] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
                    <div>
                      <dt className="text-xs text-[#6B6356]">
                        {t.prologue.facts.debutDateLabel}
                      </dt>
                      <dd className="mt-1 font-codex-display text-base sm:text-lg font-medium text-[#1C1915] tabular-nums">
                        {t.prologue.facts.debutDateValue}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B6356]">
                        {t.prologue.facts.membersCountLabel}
                      </dt>
                      <dd className="mt-1 font-codex-display text-base sm:text-lg font-medium text-[#1C1915] tabular-nums">
                        {t.prologue.facts.membersCountValue}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B6356]">
                        {t.prologue.facts.labelNameLabel}
                      </dt>
                      <dd className="mt-1 font-codex-display text-base sm:text-lg font-medium text-[#1C1915] break-words">
                        {t.prologue.facts.labelNameValue}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B6356]">
                        {t.prologue.facts.companyLabel}
                      </dt>
                      <dd className="mt-1 font-codex-display text-base sm:text-lg font-medium text-[#1C1915] break-words">
                        {t.prologue.facts.companyValue}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B6356]">
                        {t.prologue.facts.fandomLabel}
                      </dt>
                      <dd className="mt-1 font-codex-display text-base sm:text-lg font-medium text-[#1C1915]">
                        {t.prologue.facts.fandomValue}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B6356]">
                        {t.prologue.facts.firstAlbumLabel}
                      </dt>
                      <dd className="mt-1 font-codex-display text-base sm:text-lg font-medium text-[#1C1915] flex items-center gap-2 break-words">
                        <span>{t.prologue.facts.firstAlbumValue}</span>
                        <DiePipIcon face={6} size={18} variant="cinnabar" />
                      </dd>
                    </div>
                  </dl>

                  {/* Master Codex Table of Contents */}
                  <div className="mt-8 pt-6 border-t border-[#D8CEB9]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <p className="text-xs font-medium text-[#5E5446]">
                        {t.prologue.tocTitle}
                      </p>
                      <span className="font-archive-mono text-[11px] text-[#736C60]">
                        {t.prologue.tocCount}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-2.5 text-xs">
                      {t.prologue.tocItems.map((cat) => (
                        <a
                          key={cat.href}
                          href={cat.href}
                          className="p-3 min-h-[54px] border border-[#CFC4AE] bg-[#EFE8D8]/70 hover:border-[#7A241A] hover:bg-[#FAF6EB] transition-colors block"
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
                        className="p-3 min-h-[54px] border border-[#7A241A]/55 bg-[#EFE8D8]/70 hover:border-[#7A241A] hover:bg-[#FAF6EB] transition-colors block text-left cursor-pointer"
                      >
                        <span className="block font-medium text-[#7A241A]">
                          {t.prologue.tocAppendixNum}
                        </span>
                        <span className="block mt-0.5 text-[#1C1915]">
                          {t.prologue.tocAppendixLabel}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CODEX CHAPTER INDEX */}
            <CodexChapterIndex
              lang={lang}
              activeFace={activeFace}
              onSelectChapter={handleSelectChapter}
            />

            {/* DIVISION 2: THE 6 CHAPTERS AS CODEX LEAVES */}
            <section
              id="chronicle"
              aria-label={t.chronicle.sectionAria}
              className="scroll-mt-20 max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-24"
            >
              <CodexFolioHeader
                folioCode={t.chronicle.folioCode}
                sectionTag={t.chronicle.sectionTag}
                title={t.chronicle.title}
                subtitle={t.chronicle.subtitle}
              />

              <div className="mt-8 sm:mt-12 space-y-10 sm:space-y-12">
                {chapters.map((chapter, chapterIdx) => {
                  const chapterPhotos = (chapter.photoIds ?? [])
                    .map((id) => photos.find((p) => p.id === id))
                    .filter((p): p is (typeof photos)[number] => Boolean(p));

                  const photoSplit = Math.ceil(chapterPhotos.length / 2);

                  return (
                    <React.Fragment key={chapter.id}>
                      {chapterIdx > 0 && (
                        <CodexChapterDivider
                          face={chapter.face}
                          label={`${t.chronicle.dividerPrefix} ${chapter.thaiNumeral}`}
                        />
                      )}

                      <article
                        id={chapter.id}
                        className="scroll-mt-24 codex-folio-leaf p-4 sm:p-10 lg:p-12"
                      >
                        {/* Running Leaf Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 pb-4 border-b border-[#D8CEB9] text-xs text-[#5E5446]">
                          <div className="flex items-center gap-2.5 sm:gap-3">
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
                            {t.chronicle.folioLeafPrefix} {chapter.thaiNumeral}{' '}
                            · {chapter.location}
                          </span>
                        </div>

                        <div className="mt-5 sm:mt-6 max-w-3xl pb-5 sm:pb-6 border-b border-[#E5DEC9]">
                          <h3 className="font-codex-display text-xl sm:text-3xl font-medium leading-[1.35] text-[#1C1915] text-balance">
                            {chapter.title}
                          </h3>
                          <p className="mt-2 text-sm sm:text-lg text-[#524C42]">
                            {chapter.subtitle}
                          </p>
                        </div>

                        <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                          <div className="lg:col-span-8 space-y-5 sm:space-y-6">
                            {chapter.paragraphs.map((para, idx) => (
                              <p
                                key={idx}
                                className={`text-[15px] sm:text-[17px] leading-[1.88] sm:leading-[1.92] text-[#24201B] max-w-[64ch] whitespace-pre-line ${
                                  idx === 0
                                    ? 'first-letter:font-codex-display first-letter:text-[1.48em] first-letter:font-medium first-letter:leading-none first-letter:text-[#7A241A]'
                                    : ''
                                }`}
                              >
                                {para}
                              </p>
                            ))}

                            {chapter.id === 'chapter-3' && (
                              <div className="pt-1">
                                <button
                                  type="button"
                                  onClick={openSongMeaningsPage}
                                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-xs sm:text-sm font-normal border border-[#7A241A] bg-[#7A241A] text-[#F4EFE6] hover:bg-[#5E1B13] transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  <span>{t.chronicle.clickToViewSongMeanings}</span>
                                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                </button>
                              </div>
                            )}

                            {chapter.id === 'chapter-4' && (
                              <MembersRosterBoard lang={lang} />
                            )}

                            {chapterPhotos.length === 1 && (
                              <div className="pt-3 sm:pt-4">
                                <DocumentaryImage
                                  photo={chapterPhotos[0]}
                                  lang={lang}
                                  onInspect={(p) => setLightboxPhotoId(p.id)}
                                />
                              </div>
                            )}

                            {chapterPhotos.length === 3 && (
                              <div className="pt-3 sm:pt-4 grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
                                {chapterPhotos.map((photo) => (
                                  <DocumentaryImage
                                    key={photo.id}
                                    photo={photo}
                                    lang={lang}
                                    onInspect={(p) => setLightboxPhotoId(p.id)}
                                  />
                                ))}
                              </div>
                            )}

                            {chapterPhotos.length > 1 &&
                              chapterPhotos.length !== 3 && (
                                <div className="pt-3 sm:pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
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
                                            lang={lang}
                                            onInspect={(p) =>
                                              setLightboxPhotoId(p.id)
                                            }
                                          />
                                        ))}
                                      </div>
                                    ))}
                                </div>
                              )}
                          </div>

                          {/* Classical Marginalia Gloss */}
                          <aside className="lg:col-span-4 lg:sticky lg:top-24">
                            <div className="p-4 sm:p-5 border border-[#B7AA92] bg-[#EFE8D8]/75">
                              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#CFC4AE]">
                                <span className="font-archive-mono text-[11px] font-medium text-[#7A241A]">
                                  {t.chronicle.marginaliaPrefix} ·{' '}
                                  {chapter.marginNote.code}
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
                                  className="mt-4 pt-3 border-t border-[#CFC4AE] w-full min-h-[40px] text-left text-xs font-medium text-[#7A241A] hover:underline underline-offset-4 cursor-pointer flex items-center justify-between"
                                >
                                  <span>
                                    {t.chronicle.readNextPrefix}{' '}
                                    {chapter.face + 1}
                                  </span>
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

            {/* DIVISION 4: SINGLES CATALOG ONLY */}
            <SinglesCatalogSection
              lang={lang}
              onOpenSongMeanings={openSongMeaningsPage}
            />

            {/* DIVISION 5: ALBUMS SECTION ONLY */}
            <AlbumsSection lang={lang} />

            {/* DIVISION 6: CONCERTS & LIVE STAGES */}
            <ConcertsAndStagesSection lang={lang} />

            {/* DIVISION 7: PHOTOGRAPHIC PLATES (DARK ARCHIVAL FOLIO WITH WHITE LOGO) */}
            <section
              id="gallery"
              aria-label={t.gallery.sectionAria}
              className="scroll-mt-20 bg-[#191714] text-[#EAE3D5] border-y border-[#38332B] py-12 sm:py-16 lg:py-24"
            >
              <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
                <div className="pb-6 border-b border-[#4B443A]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-5 mb-6 border-b border-[#342F28]">
                    <img
                      src={OFFICIAL_ASSETS.siteLogoWhite}
                      alt="PRIZE FOR DICE | DOCUMENTARY"
                      className="h-10 sm:h-14 lg:h-16 w-auto self-start block"
                    />
                    <span className="font-archive-mono text-[11px] text-[#BEB6A6]">
                      {t.gallery.folioCode}
                    </span>
                  </div>

                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#D8A66D]">
                        {t.gallery.sectionTag}
                      </p>
                      <h2 className="mt-2 font-codex-display text-2xl sm:text-3xl font-medium text-[#F4EFE6] text-balance">
                        {t.gallery.title}
                      </h2>
                    </div>

                    <div
                      role="tablist"
                      aria-label={t.gallery.filterAria}
                      className="flex flex-wrap items-center gap-1 p-1 bg-[#24211C] border border-[#3E3830] shrink-0 self-start lg:self-auto max-w-full"
                    >
                      {[
                        { id: 'all', label: t.gallery.tabs.all },
                        { id: 'official', label: t.gallery.tabs.official },
                        { id: 'identity', label: t.gallery.tabs.identity },
                        { id: 'concert', label: t.gallery.tabs.concert },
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
                            className={`px-3 sm:px-3.5 py-2 min-h-[38px] sm:min-h-0 text-xs font-normal transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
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

                <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-start">
                  {[
                    filteredPhotos.slice(
                      0,
                      Math.ceil(filteredPhotos.length / 2)
                    ),
                    filteredPhotos.slice(Math.ceil(filteredPhotos.length / 2)),
                  ]
                    .filter((col) => col.length > 0)
                    .map((columnPhotos, colIdx) => (
                      <div key={colIdx} className="space-y-8 sm:space-y-10">
                        {columnPhotos.map((photo) => (
                          <div key={photo.id}>
                            <div className="mb-2.5 flex items-center justify-between font-archive-mono text-[11px] text-[#9E9586]">
                              <span>
                                {photo.frameNumber} · {photo.categoryLabel}
                              </span>
                              <span>
                                {t.gallery.chapterRefPrefix} {photo.faceRef}
                              </span>
                            </div>
                            <DocumentaryImage
                              photo={photo}
                              lang={lang}
                              darkSurface
                              onInspect={(p) => setLightboxPhotoId(p.id)}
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
              aria-label={t.guestbook.sectionAria}
              className="scroll-mt-20 max-w-[1160px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20"
            >
              <CodexFolioHeader
                folioCode={t.guestbook.folioCode}
                sectionTag={t.guestbook.sectionTag}
                title={t.guestbook.title}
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
                        {t.guestbook.authorLabel}
                      </label>
                      <input
                        id="reflection-author"
                        type="text"
                        value={authorInput}
                        onChange={(e) => setAuthorInput(e.target.value)}
                        placeholder={t.guestbook.authorPlaceholder}
                        maxLength={60}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#EFE8D8]/70 border border-[#B7AA92] focus:outline-none focus:border-[#7A241A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reflection-message"
                        className="block text-xs font-medium text-[#3E3931] mb-1.5"
                      >
                        {t.guestbook.messageLabel}
                      </label>
                      <textarea
                        id="reflection-message"
                        rows={4}
                        required
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        placeholder={t.guestbook.messagePlaceholder}
                        maxLength={320}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#EFE8D8]/70 border border-[#B7AA92] focus:outline-none focus:border-[#7A241A] resize-y"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-5 py-2.5 min-h-[44px] text-sm font-normal bg-[#1C1915] text-[#F4EFE6] hover:bg-[#7A241A] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {t.guestbook.submitBtn}
                      </button>

                      {formSavedNotice && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A241A]">
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>{t.guestbook.savedNotice}</span>
                        </span>
                      )}
                    </div>
                  </form>
                </div>

                <div className="lg:col-span-7 codex-folio-leaf p-5 sm:p-8">
                  <div className="flex items-center justify-between pb-3 border-b border-[#C9C0AE]">
                    <span className="text-xs font-medium text-[#3E3931]">
                      {t.guestbook.entriesHeadingPrefix} ({reflections.length})
                    </span>
                    <span className="font-archive-mono text-[11px] text-[#736C60]">
                      {t.guestbook.newestTop}
                    </span>
                  </div>

                  {reflections.length === 0 ? (
                    <p className="py-8 text-center text-sm text-[#685F51]">
                      {t.guestbook.emptyState}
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
      <footer className="bg-[#E8DFCD] border-t-2 border-[#8D816B] py-10 sm:py-12">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between gap-8 sm:gap-10 pb-8 border-b border-[#C9C0AE]">
            <div className="max-w-md">
              <img
                src={OFFICIAL_ASSETS.siteLogoBlack}
                alt="PRIZE FOR DICE | DOCUMENTARY"
                className="h-12 sm:h-16 w-auto block"
              />
              <p className="mt-4 text-xs leading-relaxed text-[#524C42]">
                {t.footer.description}
              </p>
              <a
                href="https://prizefordice.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2.5 sm:py-2 min-h-[42px] sm:min-h-0 text-xs border border-[#1C1915] bg-[#FAF6EB] text-[#1C1915] hover:bg-[#1C1915] hover:text-[#F4EFE6] transition-colors"
              >
                <span>{t.footer.mainSiteBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap gap-8 sm:gap-10 text-xs text-[#524C42]">
              <div>
                <p className="font-medium text-[#1C1915] mb-2">
                  {t.footer.tocHeading}
                </p>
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
                      {t.footer.tocLinks.prologue}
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
                      {t.footer.tocLinks.chronicle}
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
                      {t.footer.tocLinks.members}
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
                      {t.footer.tocLinks.singles}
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
                      {t.footer.tocLinks.albums}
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
                      {t.footer.tocLinks.concerts}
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
                      {t.footer.tocLinks.gallery}
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={openSongMeaningsPage}
                      className="hover:text-[#7A241A] cursor-pointer text-left"
                    >
                      {t.footer.tocLinks.songMeanings}
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-medium text-[#1C1915] mb-2">
                  {t.footer.refHeading}
                </p>
                <ul className="space-y-1.5">
                  <li>{t.footer.refArtist}</li>
                  <li>{t.footer.refLabel}</li>
                  <li>{t.footer.refCompany}</li>
                  <li>{t.footer.refFandom}</li>
                  <li>{t.footer.refDebut}</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] font-archive-mono text-[#685F51] text-center md:text-left">
            <div className="flex items-center gap-2">
              <DiePipIcon face={6} size={14} variant="cinnabar" />
              <span>PRIZE FOR DICE | DOCUMENTARY · {t.footer.bottomTag}</span>
            </div>
            <span>
              Copyright © 2026 documentary.prizefordice.com. All Rights
              Reserved.
            </span>
          </div>
        </div>
      </footer>

      <LightboxModal
        photo={lightboxPhoto}
        lang={lang}
        onClose={() => setLightboxPhotoId(null)}
        onPrev={() => handleLightboxNav('prev')}
        onNext={() => handleLightboxNav('next')}
      />
    </div>
  );
}
