import {
  AlbumItem,
  DiceMember,
  DocumentaryChapter,
  DocumentaryPhoto,
  LiveEventItem,
  SingleTrackItem,
  SongMeaningItem,
} from '../documentaryData';

export type Language = 'th' | 'en' | 'zh' | 'ja' | 'ko' | 'id' | 'vi' | 'ms';

export const LANGUAGE_OPTIONS: Array<{
  code: Language;
  label: string;
}> = [
  { code: 'th', label: 'ภาษาไทย (TH)' },
  { code: 'en', label: 'English (EN)' },
  { code: 'zh', label: '简体中文 (ZH)' },
  { code: 'ja', label: '日本語 (JA)' },
  { code: 'ko', label: '한국어 (KO)' },
  { code: 'id', label: 'Bahasa Indonesia (ID)' },
  { code: 'vi', label: 'Tiếng Việt (VI)' },
  { code: 'ms', label: 'Bahasa Melayu (MS)' },
];

export interface UiStrings {
  pageTitle: string;
  header: {
    brandAria: string;
    navAria: string;
    prologue: string;
    chronicle: string;
    members: string;
    discography: string;
    stagesAndGallery: string;
    mainSite: string;
    songMeanings: string;
    languageSelectorAria: string;
    languageMenuAria: string;
    languageMenuHeading: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  prologue: {
    sectionTag: string;
    folioSpan: string;
    frontispieceCaption: string;
    title: string;
    lead: string;
    body: string;
    sealsLabel: string;
    sealOriginalAlt: string;
    sealOriginalYear: string;
    sealNewAlt: string;
    sealNewYear: string;
    sealPrizeAlt: string;
    ctaReadChapterOne: string;
    ctaMainSite: string;
    facts: {
      debutDateLabel: string;
      debutDateValue: string;
      membersCountLabel: string;
      membersCountValue: string;
      labelNameLabel: string;
      labelNameValue: string;
      companyLabel: string;
      companyValue: string;
      fandomLabel: string;
      fandomValue: string;
      firstAlbumLabel: string;
      firstAlbumValue: string;
    };
    tocTitle: string;
    tocCount: string;
    tocItems: Array<{ href: string; num: string; label: string }>;
    tocAppendixNum: string;
    tocAppendixLabel: string;
  };
  chapterIndex: {
    navAria: string;
    heading: string;
    instruction: string;
    chapterPrefix: string;
  };
  chronicle: {
    sectionAria: string;
    folioCode: string;
    sectionTag: string;
    title: string;
    subtitle: string;
    dividerPrefix: string;
    folioLeafPrefix: string;
    marginaliaPrefix: string;
    readNextPrefix: string;
    clickToViewSongMeanings: string;
  };
  members: {
    sectionAria: string;
    folioCode: string;
    sectionTag: string;
    title: string;
    filterAria: string;
    tabs: {
      all: string;
      diceblue: string;
      dicered: string;
      leader: string;
    };
  };
  singles: {
    sectionAria: string;
    folioCode: string;
    sectionTag: string;
    title: string;
    openMeaningsBtn: string;
    filterAria: string;
    tabs: {
      all: string;
      y2024: string;
      y2025: string;
      y2026: string;
      diceblue: string;
      dicered: string;
    };
  };
  albums: {
    sectionAria: string;
    folioCode: string;
    sectionTag: string;
    title: string;
    releasedPrefix: string;
    tracklistHeading: string;
  };
  concerts: {
    sectionAria: string;
    folioCode: string;
    sectionTag: string;
    title: string;
    originalArtistPrefix: string;
  };
  gallery: {
    sectionAria: string;
    folioCode: string;
    sectionTag: string;
    title: string;
    filterAria: string;
    chapterRefPrefix: string;
    tabs: {
      all: string;
      official: string;
      identity: string;
      concert: string;
    };
  };
  guestbook: {
    sectionAria: string;
    folioCode: string;
    sectionTag: string;
    title: string;
    authorLabel: string;
    authorPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    savedNotice: string;
    entriesHeadingPrefix: string;
    newestTop: string;
    emptyState: string;
    defaultAuthor: string;
    newEntryTime: string;
  };
  footer: {
    description: string;
    mainSiteBtn: string;
    tocHeading: string;
    tocLinks: {
      prologue: string;
      chronicle: string;
      members: string;
      singles: string;
      albums: string;
      concerts: string;
      gallery: string;
      songMeanings: string;
    };
    refHeading: string;
    refArtist: string;
    refLabel: string;
    refCompany: string;
    refFandom: string;
    refDebut: string;
    bottomTag: string;
  };
  image: {
    expandAriaPrefix: string;
    expandBtn: string;
    fallbackBadge: string;
  };
  lightbox: {
    dialogAriaPrefix: string;
    chapterRefPrefix: string;
    closeAria: string;
    closeBtn: string;
    prevAria: string;
    prevBtn: string;
    nextAria: string;
    nextBtn: string;
    locationPrefix: string;
  };
  songMeaningsPage: {
    sectionAria: string;
    backToCodexBtn: string;
    mainSiteBtn: string;
    appendixBanner: string;
    folioSummarySuffix: string;
    sectionTag: string;
    title: string;
    subtitle: string;
    filterAria: string;
    tabs: {
      all: string;
      y2024: string;
      y2025: string;
      y2026: string;
      diceblue: string;
      dicered: string;
    };
    entryIndexPrefix: string;
    referencePrefix: string;
    endDividerLabel: string;
    closeImageAria: string;
  };
}

export interface LocaleDataOverrides {
  ui: UiStrings;
  members: Record<string, Pick<DiceMember, 'birthdate' | 'leadershipRole' | 'note'>>;
  singles: Record<string, Pick<SingleTrackItem, 'date' | 'type' | 'note'>>;
  albums: Record<
    string,
    Pick<AlbumItem, 'releaseDate' | 'type' | 'coverAlt' | 'description'>
  >;
  concerts: Record<
    string,
    Pick<LiveEventItem, 'date' | 'venue' | 'type' | 'description'>
  >;
  collab: {
    title: string;
    subtitle: string;
    releasePeriod: string;
    description: string;
    trackDates: string[];
  };
  photos: Record<
    string,
    Pick<
      DocumentaryPhoto,
      | 'frameNumber'
      | 'caption'
      | 'alt'
      | 'categoryLabel'
      | 'exif'
      | 'location'
      | 'timeOfDay'
    >
  >;
  chapters: Record<
    string,
    Pick<
      DocumentaryChapter,
      'kicker' | 'title' | 'subtitle' | 'location' | 'paragraphs' | 'marginNote'
    >
  >;
  songMeanings: Record<
    string,
    Pick<SongMeaningItem, 'date' | 'genreOrType' | 'paragraphs'>
  >;
}
