import {
  ALBUMS_CATALOG,
  ALL_DICE_CONCERTS,
  AlbumItem,
  BUSDICE_COLLAB_SESSION,
  DICE_MEMBERS,
  DOCUMENTARY_CHAPTERS,
  DOCUMENTARY_PHOTOS,
  DiceMember,
  DocumentaryChapter,
  DocumentaryPhoto,
  LiveEventItem,
  SINGLES_CATALOG,
  SONG_MEANINGS,
  SingleTrackItem,
  SongMeaningItem,
  SpecialCollabItem,
} from './documentaryData';
import {
  Language,
  LANGUAGE_OPTIONS,
  LocaleDataOverrides,
  UiStrings,
} from './locales/types';

export type { Language, LocaleDataOverrides, UiStrings };
export { LANGUAGE_OPTIONS };

const TH_UI: UiStrings = {
    pageTitle: 'PRIZE FOR DICE | DOCUMENTARY — คัมภีร์สารคดี DICE',
    header: {
      brandAria: 'PRIZE FOR DICE | DOCUMENTARY — กลับหน้าปฐมบท',
      navAria: 'หมวดหมู่หลัก',
      prologue: 'ปฐมบท',
      chronicle: 'เนื้อหา 6 บท',
      members: 'สมาชิก',
      discography: 'เพลงและอัลบั้ม',
      stagesAndGallery: 'คอนเสิร์ตและสมุดภาพ',
      mainSite: 'กลับสู่เว็บไซต์หลัก',
      songMeanings: 'ความหมายเพลงทั้งหมด',
      languageSelectorAria: 'เลือกภาษา',
      languageMenuAria: 'รายการเลือกภาษา',
      languageMenuHeading: 'เลือกภาษา',
      openMenuAria: 'เปิดเมนูนำทาง',
      closeMenuAria: 'ปิดเมนูนำทาง',
    },
    prologue: {
      sectionTag: 'หมวดที่ 1 · หน้าปกคัมภีร์และปฐมบท',
      folioSpan: 'หน้าคัมภีร์ที่ ๑ · พ.ศ. 2567–2569',
      frontispieceCaption: 'จดหมายเหตุและสารานุกรมวง DICE ฉบับสมบูรณ์',
      title: 'คัมภีร์สารคดี DICE',
      lead: 'บันทึกข้อมูลวงบอยกรุ๊ป DICE สมาชิกทั้ง 10 คน ผลงานเพลง อัลบั้ม คอนเสิร์ต และเหตุการณ์สำคัญตั้งแต่ปี 2566 ถึง 2569',
      body: 'ข้อมูลในเว็บไซต์นี้รวบรวมเนื้อหาสารคดี ลำดับเหตุการณ์ รายนามสมาชิก และภาพบันทึกทางการที่เกี่ยวข้องกับศิลปินวง DICE เพื่อเป็นคลังอ้างอิงสำหรับผู้สนใจและแฟนคลับ PRIZE',
      sealsLabel: 'ตราประทับประจำวงและแฟนคลับอย่างเป็นทางการ',
      sealOriginalAlt: 'โลโก้ DICE เดิม',
      sealOriginalYear: 'DICE (2567)',
      sealNewAlt: 'โลโก้ DICE ใหม่ปี 2569',
      sealNewYear: 'DICE (2569)',
      sealPrizeAlt: 'โลโก้ PRIZE',
      ctaReadChapterOne: 'เปิดอ่านบทที่ ๑',
      ctaMainSite: 'กลับสู่เว็บไซต์หลัก',
      facts: {
        debutDateLabel: 'วันเดบิวต์',
        debutDateValue: '19 มีนาคม 2567',
        membersCountLabel: 'จำนวนสมาชิก',
        membersCountValue: '10 คน',
        labelNameLabel: 'สังกัด',
        labelNameValue: 'SONRAY MUSIC',
        companyLabel: 'ค่าย',
        companyValue: 'TADA ENTERTAINMENT',
        fandomLabel: 'แฟนคลับ',
        fandomValue: 'PRIZE',
        firstAlbumLabel: 'อัลบั้มชุดแรก',
        firstAlbumValue: 'POSSIBILITIES',
      },
      tocTitle: 'สารบัญคัมภีร์สารคดี',
      tocCount: '๘ หมวดหลัก · ภาคผนวกบทเพลง',
      tocItems: [
        { href: '#prologue', num: 'หมวด ๑', label: 'ปฐมบท' },
        { href: '#chronicle', num: 'หมวด ๒', label: 'เนื้อหา 6 บท' },
        { href: '#members', num: 'หมวด ๓', label: 'สมาชิก 10 คน' },
        { href: '#singles', num: 'หมวด ๔', label: 'ซิงเกิล' },
        { href: '#albums', num: 'หมวด ๕', label: 'อัลบั้ม' },
        { href: '#concerts', num: 'หมวด ๖', label: 'คอนเสิร์ต' },
        { href: '#gallery', num: 'หมวด ๗', label: 'สมุดภาพ' },
      ],
      tocAppendixNum: 'ภาคผนวก',
      tocAppendixLabel: 'ความหมายเพลงทั้งหมด',
    },
    chapterIndex: {
      navAria: 'สารบัญบทที่ 1 ถึง 6',
      heading: 'สารบัญบทบันทึก · บทที่ ๑ ถึง ๖',
      instruction: 'เลือกบทเพื่อเปิดอ่านเนื้อหาสารคดี',
      chapterPrefix: 'บทที่',
    },
    chronicle: {
      sectionAria: 'หมวดที่ 2 เนื้อหา 6 บท',
      folioCode: 'หน้าคัมภีร์ที่ ๒ · บันทึก ๖ บท',
      sectionTag: 'หมวดที่ 2 · เนื้อหาสารคดี',
      title: 'เรื่องราว 6 บท',
      subtitle:
        'เส้นทางจากจุดเริ่มต้นในรายการ 789 SURVIVAL สู่การเดบิวต์และบทพิสูจน์บนเวทีใหญ่',
      dividerPrefix: 'บทที่',
      folioLeafPrefix: 'หน้าบทที่',
      marginaliaPrefix: 'หมายเหตุริมหน้า',
      readNextPrefix: 'เปิดอ่านบทที่',
      clickToViewSongMeanings: 'คลิกเพื่อดูความหมายเพลง',
    },
    members: {
      sectionAria: 'หมวดที่ 3 รายชื่อสมาชิก 10 คน',
      folioCode: 'หน้าคัมภีร์ที่ ๓ · ทะเบียนสมาชิก',
      sectionTag: 'หมวดที่ 3 · รายชื่อสมาชิก',
      title: 'ทำเนียบสมาชิกวง DICE ทั้ง 10 คน',
      filterAria: 'กรองรายชื่อสมาชิก',
      tabs: {
        all: 'ทั้งหมด (10)',
        diceblue: 'DICEBLUE (5)',
        dicered: 'DICERED (5)',
        leader: 'ลีดเดอร์ (2)',
      },
    },
    singles: {
      sectionAria: 'หมวดที่ 4 ผลงานเพลงซิงเกิล',
      folioCode: 'หน้าคัมภีร์ที่ ๔ · บันทึกผลงานเพลง',
      sectionTag: 'หมวดที่ 4 · ผลงานเพลง (ซิงเกิล)',
      title: 'รายการซิงเกิลทั้งหมด (พ.ศ. 2567–2569)',
      openMeaningsBtn: 'เปิดภาคผนวกความหมายเพลง',
      filterAria: 'กรองซิงเกิลตามปีและยูนิต',
      tabs: {
        all: 'ทั้งหมด',
        y2024: '2567',
        y2025: '2568',
        y2026: '2569',
        diceblue: 'DICEBLUE',
        dicered: 'DICERED',
      },
    },
    albums: {
      sectionAria: 'หมวดที่ 5 อัลบั้ม',
      folioCode: 'หน้าคัมภีร์ที่ ๕ · บันทึกอัลบั้ม',
      sectionTag: 'หมวดที่ 5 · อัลบั้ม',
      title: 'สตูดิโออัลบั้มของวง DICE',
      releasedPrefix: 'เผยแพร่',
      tracklistHeading: 'สารบัญบทเพลงในยุคอัลบั้มชุดแรก',
    },
    concerts: {
      sectionAria: 'หมวดที่ 6 รวมคอนเสิร์ตทั้งหมดของ DICE',
      folioCode: 'หน้าคัมภีร์ที่ ๖ · จารึกเวทีแสดงสด',
      sectionTag: 'หมวดที่ 6 · คอนเสิร์ตและเวทีแสดงสด',
      title: 'รวมคอนเสิร์ตทั้งหมดของ DICE',
      originalArtistPrefix: 'ต้นฉบับ:',
    },
    gallery: {
      sectionAria: 'หมวดที่ 7 สมุดภาพ',
      folioCode: 'หน้าคัมภีร์ที่ ๗ · สมุดภาพหลักฐาน',
      sectionTag: 'หมวดที่ 7 · สมุดภาพ',
      title: 'คลังภาพทางการและภาพประกอบสารคดี',
      filterAria: 'กรองหมวดหมู่ภาพ',
      chapterRefPrefix: 'บทที่',
      tabs: {
        all: 'ทั้งหมด (18)',
        official: 'ภาพทางการ (3)',
        identity: 'อัตลักษณ์วง (5)',
        concert: 'เวทีคอนเสิร์ต (10)',
      },
    },
    guestbook: {
      sectionAria: 'หมวดที่ 8 บันทึกผู้เข้าชม',
      folioCode: 'หน้าคัมภีร์ที่ ๘ · สมุดลงนามท้ายเล่ม',
      sectionTag: 'หมวดที่ 8 · บันทึกผู้เข้าชม',
      title: 'ข้อความจากผู้อ่านและ PRIZE',
      authorLabel: 'ชื่อผู้บันทึก',
      authorPlaceholder: 'ระบุชื่อหรือนามแฝง',
      messageLabel: 'ข้อความ',
      messagePlaceholder: 'เขียนข้อความ...',
      submitBtn: 'บันทึกข้อความ',
      savedNotice: 'บันทึกแล้ว',
      entriesHeadingPrefix: 'รายการบันทึก',
      newestTop: 'ล่าสุดอยู่ด้านบน',
      emptyState:
        'ยังไม่มีบันทึกข้อความจากผู้เข้าชม สามารถเขียนข้อความแรกได้ทางด้านซ้าย',
      defaultAuthor: 'ผู้เข้าชม',
      newEntryTime: 'บันทึกใหม่',
    },
    footer: {
      description:
        'รวบรวมข้อมูลวง DICE สมาชิกทั้ง 10 คน ซิงเกิล อัลบั้ม คอนเสิร์ต ความหมายเพลง และสมุดภาพแยกตามหมวดหมู่ในรูปแบบคัมภีร์สารคดี',
      mainSiteBtn: 'กลับสู่เว็บไซต์หลัก (prizefordice.com)',
      tocHeading: 'สารบัญหมวดหมู่',
      tocLinks: {
        prologue: 'หมวดที่ 1: ปฐมบท',
        chronicle: 'หมวดที่ 2: เนื้อหา 6 บท',
        members: 'หมวดที่ 3: สมาชิก 10 คน',
        singles: 'หมวดที่ 4: ผลงานเพลง (ซิงเกิล)',
        albums: 'หมวดที่ 5: อัลบั้ม',
        concerts: 'หมวดที่ 6: รวมคอนเสิร์ตทั้งหมดของ DICE',
        gallery: 'หมวดที่ 7: สมุดภาพ',
        songMeanings: 'ภาคผนวก: ความหมายเพลงทั้งหมด',
      },
      refHeading: 'ข้อมูลอ้างอิง',
      refArtist: 'ศิลปิน: DICE',
      refLabel: 'สังกัด: SONRAY MUSIC',
      refCompany: 'ค่าย: TADA ENTERTAINMENT',
      refFandom: 'แฟนคลับ: PRIZE (18 ส.ค. 2567)',
      refDebut: 'เดบิวต์: 19 มีนาคม 2567 (Mona Lisa)',
      bottomTag: 'คัมภีร์สารคดี DICE',
    },
    image: {
      expandAriaPrefix: 'ขยายดูภาพ',
      expandBtn: 'ขยายภาพ',
      fallbackBadge: 'DICE ARCHIVE',
    },
    lightbox: {
      dialogAriaPrefix: 'ภาพถ่ายสารคดี:',
      chapterRefPrefix: 'บทที่',
      closeAria: 'ปิดหน้าต่างดูภาพ',
      closeBtn: 'ปิดหน้าต่าง',
      prevAria: 'ภาพก่อนหน้า',
      prevBtn: 'ภาพก่อนหน้า',
      nextAria: 'ภาพถัดไป',
      nextBtn: 'ภาพถัดไป',
      locationPrefix: 'สถานที่:',
    },
    songMeaningsPage: {
      sectionAria: 'หน้าความหมายเพลงทั้งหมด',
      backToCodexBtn: 'กลับหน้าหลักคัมภีร์สารคดี',
      mainSiteBtn: 'กลับสู่เว็บไซต์หลัก',
      appendixBanner: 'ภาคผนวก · บันทึกแนวคิดและภาพประกอบบทเพลง',
      folioSummarySuffix: 'ภาคผนวกคัมภีร์ · พ.ศ. 2567–2569 (17 เพลง)',
      sectionTag: 'ภาคผนวก · ความหมายเพลงและคลังภาพ',
      title: 'ความหมายเพลงทั้งหมด',
      subtitle:
        'รวบรวมข้อมูลแนวคิด เบื้องหลังการทำงาน และความหมายของแต่ละเพลงจากวง DICE, DICEBLUE และ DICERED ตั้งแต่ปี 2567 ถึง 2569',
      filterAria: 'กรองความหมายเพลงตามปีและยูนิต',
      tabs: {
        all: 'ทั้งหมด (17)',
        y2024: '2567 (5)',
        y2025: '2568 (4)',
        y2026: '2569 (8)',
        diceblue: 'DICEBLUE (2)',
        dicered: 'DICERED (2)',
      },
      entryIndexPrefix: 'ลำดับที่',
      referencePrefix: 'อ้างอิง :',
      endDividerLabel: 'จบบันทึกภาคผนวกความหมายเพลง',
      closeImageAria: 'ปิดภาพ',
    },
};

const EN_UI: UiStrings = {
    pageTitle: 'PRIZE FOR DICE | DOCUMENTARY — The DICE Documentary Codex',
    header: {
      brandAria: 'PRIZE FOR DICE | DOCUMENTARY — Return to Prologue',
      navAria: 'Primary Sections',
      prologue: 'Prologue',
      chronicle: '6 Chapters',
      members: 'Members',
      discography: 'Discography',
      stagesAndGallery: 'Stages & Gallery',
      mainSite: 'Main Website',
      songMeanings: 'Song Meanings',
      languageSelectorAria: 'Select Language',
      languageMenuAria: 'Language Options',
      languageMenuHeading: 'Select Language',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
    },
    prologue: {
      sectionTag: 'Section 1 · Cover Folio & Prologue',
      folioSpan: 'Folio I · 2024–2026',
      frontispieceCaption: 'The Complete Archival Codex & Chronicle of DICE',
      title: 'The DICE Documentary Codex',
      lead: 'An archival chronicle documenting boy group DICE, all 10 members, singles, studio album, concerts, and key milestones from 2023 to 2026.',
      body: 'This codex compiles documentary history, chronological chapters, member dossiers, and official archival plates related to DICE as a structured reference for readers and PRIZE fans.',
      sealsLabel: 'Official Group & Fandom Emblems',
      sealOriginalAlt: 'Original DICE Logo',
      sealOriginalYear: 'DICE (2024)',
      sealNewAlt: 'New 2026 DICE Logo',
      sealNewYear: 'DICE (2026)',
      sealPrizeAlt: 'PRIZE Official Fandom Logo',
      ctaReadChapterOne: 'Read Chapter I',
      ctaMainSite: 'Main Website',
      facts: {
        debutDateLabel: 'Debut Date',
        debutDateValue: '19 March 2024',
        membersCountLabel: 'Members',
        membersCountValue: '10 Members',
        labelNameLabel: 'Label',
        labelNameValue: 'SONRAY MUSIC',
        companyLabel: 'Company',
        companyValue: 'TADA ENTERTAINMENT',
        fandomLabel: 'Fandom',
        fandomValue: 'PRIZE',
        firstAlbumLabel: 'Debut Album',
        firstAlbumValue: 'POSSIBILITIES',
      },
      tocTitle: 'Codex Table of Contents',
      tocCount: '8 Core Sections · Song Meanings Appendix',
      tocItems: [
        { href: '#prologue', num: 'Sec. 01', label: 'Prologue' },
        { href: '#chronicle', num: 'Sec. 02', label: '6 Chapters' },
        { href: '#members', num: 'Sec. 03', label: '10 Members' },
        { href: '#singles', num: 'Sec. 04', label: 'Singles' },
        { href: '#albums', num: 'Sec. 05', label: 'Albums' },
        { href: '#concerts', num: 'Sec. 06', label: 'Concerts' },
        { href: '#gallery', num: 'Sec. 07', label: 'Gallery' },
      ],
      tocAppendixNum: 'Appendix',
      tocAppendixLabel: 'All Song Meanings',
    },
    chapterIndex: {
      navAria: 'Index of Chapters 1 to 6',
      heading: 'Chronicle Index · Chapters I to VI',
      instruction: 'Select a chapter to read',
      chapterPrefix: 'Chapter',
    },
    chronicle: {
      sectionAria: 'Section 2 Six Documentary Chapters',
      folioCode: 'Folio II · Six-Chapter Chronicle',
      sectionTag: 'Section 2 · Documentary Chronicle',
      title: 'The Six-Chapter Story',
      subtitle:
        'From early training on 789 SURVIVAL to official debut, sub-unit expansion, and major concert stages.',
      dividerPrefix: 'Chapter',
      folioLeafPrefix: 'Chapter',
      marginaliaPrefix: 'Marginalia',
      readNextPrefix: 'Continue to Chapter',
      clickToViewSongMeanings: 'Click to View Song Meanings',
    },
    members: {
      sectionAria: 'Section 3 Roster of 10 Members',
      folioCode: 'Folio III · Member Registry',
      sectionTag: 'Section 3 · Member Profiles',
      title: 'Registry of All 10 DICE Members',
      filterAria: 'Filter members by unit or role',
      tabs: {
        all: 'All (10)',
        diceblue: 'DICEBLUE (5)',
        dicered: 'DICERED (5)',
        leader: 'Leaders (2)',
      },
    },
    singles: {
      sectionAria: 'Section 4 Singles Catalog',
      folioCode: 'Folio IV · Singles Discography',
      sectionTag: 'Section 4 · Discography (Singles)',
      title: 'Complete Singles Catalog (2024–2026)',
      openMeaningsBtn: 'Open Song Meanings Appendix',
      filterAria: 'Filter singles by year or sub-unit',
      tabs: {
        all: 'All',
        y2024: '2024',
        y2025: '2025',
        y2026: '2026',
        diceblue: 'DICEBLUE',
        dicered: 'DICERED',
      },
    },
    albums: {
      sectionAria: 'Section 5 Studio Albums',
      folioCode: 'Folio V · Album Releases',
      sectionTag: 'Section 5 · Albums',
      title: 'DICE Studio Album',
      releasedPrefix: 'Released',
      tracklistHeading: 'First Album Era Track Index',
    },
    concerts: {
      sectionAria: 'Section 6 Concerts and Live Stages',
      folioCode: 'Folio VI · Stage & Tour Records',
      sectionTag: 'Section 6 · Concerts & Live Stages',
      title: 'Complete DICE Concerts & Fancons',
      originalArtistPrefix: 'Original Artist:',
    },
    gallery: {
      sectionAria: 'Section 7 Archival Photo Plates',
      folioCode: 'Folio VII · Archival Plates',
      sectionTag: 'Section 7 · Photo Gallery',
      title: 'Official Visuals & Documentary Plates',
      filterAria: 'Filter gallery plates',
      chapterRefPrefix: 'Chapter',
      tabs: {
        all: 'All (18)',
        official: 'Official (3)',
        identity: 'Identity (5)',
        concert: 'Stages (10)',
      },
    },
    guestbook: {
      sectionAria: 'Section 8 Reader Guestbook',
      folioCode: 'Folio VIII · Endleaf Ledger',
      sectionTag: 'Section 8 · Visitor Ledger',
      title: 'Notes from Readers & PRIZE',
      authorLabel: 'Name / Alias',
      authorPlaceholder: 'Enter your name or alias',
      messageLabel: 'Message',
      messagePlaceholder: 'Write a message...',
      submitBtn: 'Save Note',
      savedNotice: 'Saved',
      entriesHeadingPrefix: 'Recorded Notes',
      newestTop: 'Newest first',
      emptyState:
        'No visitor notes recorded yet. Be the first to leave a message using the form.',
      defaultAuthor: 'Visitor',
      newEntryTime: 'Just now',
    },
    footer: {
      description:
        'A structured documentary archive covering all 10 DICE members, singles, studio album, concerts, song meanings, and archival plates.',
      mainSiteBtn: 'Main Website (prizefordice.com)',
      tocHeading: 'Codex Sections',
      tocLinks: {
        prologue: 'Section 1: Prologue',
        chronicle: 'Section 2: 6 Chapters',
        members: 'Section 3: 10 Members',
        singles: 'Section 4: Singles',
        albums: 'Section 5: Albums',
        concerts: 'Section 6: Concerts & Live Stages',
        gallery: 'Section 7: Gallery',
        songMeanings: 'Appendix: All Song Meanings',
      },
      refHeading: 'Core Reference',
      refArtist: 'Artist: DICE',
      refLabel: 'Label: SONRAY MUSIC',
      refCompany: 'Company: TADA ENTERTAINMENT',
      refFandom: 'Fandom: PRIZE (18 Aug 2024)',
      refDebut: 'Debut: 19 March 2024 (Mona Lisa)',
      bottomTag: 'The DICE Documentary Codex',
    },
    image: {
      expandAriaPrefix: 'Inspect photo:',
      expandBtn: 'Inspect',
      fallbackBadge: 'DICE ARCHIVE',
    },
    lightbox: {
      dialogAriaPrefix: 'Documentary Plate:',
      chapterRefPrefix: 'Chapter',
      closeAria: 'Close lightbox',
      closeBtn: 'Close',
      prevAria: 'Previous photo',
      prevBtn: 'Previous',
      nextAria: 'Next photo',
      nextBtn: 'Next',
      locationPrefix: 'Location:',
    },
    songMeaningsPage: {
      sectionAria: 'All Song Meanings Appendix',
      backToCodexBtn: 'Back to Codex',
      mainSiteBtn: 'Main Website',
      appendixBanner: 'Appendix · Song Concepts & Visual Archives',
      folioSummarySuffix: 'Codex Appendix · 2024–2026 (17 Tracks)',
      sectionTag: 'Appendix · Song Meanings & Photo Archive',
      title: 'All Song Meanings',
      subtitle:
        'Concepts, production credits, choreography notes, and stories behind every release by DICE, DICEBLUE, and DICERED from 2024 to 2026.',
      filterAria: 'Filter song meanings by year or unit',
      tabs: {
        all: 'All (17)',
        y2024: '2024 (5)',
        y2025: '2025 (4)',
        y2026: '2026 (8)',
        diceblue: 'DICEBLUE (2)',
        dicered: 'DICERED (2)',
      },
      entryIndexPrefix: 'Track',
      referencePrefix: 'Source:',
      endDividerLabel: 'End of Song Meanings Appendix',
      closeImageAria: 'Close image',
    },
};

const EN_MEMBERS_OVERRIDES: Record<
  string,
  Pick<DiceMember, 'birthdate' | 'leadershipRole' | 'note'>
> = {
  '01': {
    birthdate: '9 May 2001',
    leadershipRole: 'Leader (2024 – Mar 2026)',
    note: 'From Chiang Mai; graduated from the Faculty of Mass Communication, Chiang Mai University. Eldest member and inaugural leader from debut, skilled in vocals, dance, and Northern-dialect rap.',
  },
  '02': {
    birthdate: '24 August 2003',
    note: 'Thai–British heritage; studying Acting and Directing for Cinema at the College of Social Communication Innovation, Srinakharinwirot University. Versatile in vocals, dance, and acting.',
  },
  '03': {
    birthdate: '23 July 2004',
    leadershipRole: 'Leader (Mar 2026 – Present)',
    note: 'Graduated from Hua Hin Wittayalai School; studying at the Faculty of Fine Arts, Srinakharinwirot University. Previously competed in Hotwave Music Awards 2018.',
  },
  '04': {
    birthdate: '18 January 2005',
    note: 'Graduated from Assumption College; studying at the School of Communication Arts, Bangkok University. Strong vocal and dance performer who previously trained in 789TRAINEE.',
  },
  '05': {
    birthdate: '3 October 2005',
    note: 'Thai–Korean heritage; graduated from Triam Udom Suksa Pattanakarn School. Joined as a trainee in September 2021 and serves as one of the group’s main vocalists.',
  },
  '06': {
    birthdate: '17 November 2005',
    note: 'Son of former actress Bow Plaifa; entered through the 789TRAINEE project. Main vocalist known for a distinctive vocal tone and high-note range.',
  },
  '07': {
    birthdate: '15 May 2006',
    note: 'Graduated from Wat Nai Rong School; studying Acting and Directing for Cinema at the College of Social Communication Innovation, Srinakharinwirot University.',
  },
  '08': {
    birthdate: '28 November 2006',
    note: 'Thai–Australian heritage; studying Communication Arts (International Program) at Chulalongkorn University. Previously reached the Top 8 finalists on The Star Idol.',
  },
  '09': {
    birthdate: '21 June 2007',
    note: 'Studying at the Faculty of Liberal Arts, Thammasat University (Bachelor of Arts in Business Communication / BC, majoring in Business English, International Program, Tha Prachan Campus); joined 789TRAINEE before debuting in DICE as a vocal and performance member.',
  },
  '10': {
    birthdate: '21 December 2008',
    note: 'Youngest member (maknae) of DICE; studying at Srinakharinwirot University Prasarnmit Demonstration School. Joined 789TRAINEE and stands out for his dance skills.',
  },
};

const EN_SINGLES_OVERRIDES: Record<
  string,
  Pick<SingleTrackItem, 'date' | 'type' | 'note'>
> = {
  'Mona Lisa': {
    date: '19 Mar 2024',
    type: 'Debut Single',
    note: 'Official debut single of DICE',
  },
  'โคตรชอบเลยอ่ะ (Hey! I Like You)': {
    date: '26 Jun 2024',
    type: 'Digital Single',
    note: '2nd Digital Single',
  },
  'Trap U': {
    date: '28 Aug 2024',
    type: 'Digital Single',
    note: '3rd Digital Single',
  },
  'YES MAN': {
    date: '12 Oct 2024',
    type: 'Digital Single',
    note: '4th Digital Single',
  },
  'พูดไม่ฟัง (Comeback No Comeback)': {
    date: '23 Nov 2024',
    type: 'Digital Single',
    note: '5th Digital Single',
  },
  'BANG!': {
    date: '17 Mar 2025',
    type: 'Digital Single',
    note: '1st anniversary era single',
  },
  'ยิ่งคบยิ่งไม่รัก (Why?)': {
    date: '30 Apr 2025',
    type: 'Digital Single',
    note: 'Pop R&B ballad single',
  },
  'อยากแชร์เพลงรักทุกเพลงให้เธอ... y(our) song': {
    date: '11 Jun 2025',
    type: 'Digital Single',
    note: 'Pre-album single',
  },
  BILLIONAIRE: {
    date: '27 Aug 2025',
    type: 'Digital Single',
    note: 'Lead single for first album POSSIBILITIES',
  },
  'SWIPE UP': {
    date: '14 Jan 2026',
    type: 'Digital Single',
    note: 'Opening single of 2026',
  },
  'แค่อกยังไม่เท่าไหล่ (Not That Bad)': {
    date: '25 Feb 2026',
    type: 'Digital Single',
    note: 'Pop Rock single of 2026',
  },
  SEASON: {
    date: '24 Mar 2026',
    type: 'Anniversary Single',
    note: '2nd anniversary special single',
  },
  'โซ๊ะ เดิ้น (SO DERN)': {
    date: '1 Apr 2026',
    type: 'Digital Single',
    note: 'Songkran festival single 2026',
  },
  'ลองกอด (smoke)': {
    date: '22 Jul 2026',
    type: 'Sub-unit Debut Single',
    note: 'DICEBLUE debut single (JAY, ALEX, JISANG, OBO, CHEESE)',
  },
  'ล็อกเป้า (LOCK PAO)': {
    date: '26 Aug 2026',
    type: 'Sub-unit Debut Single',
    note: 'DICERED debut single (MIN, APO, MADDOC, OTTO, FRAME)',
  },
  'รอ SIS (TER)': {
    date: '8 Oct 2026',
    type: 'Sub-unit Single',
    note: '2nd single by sub-unit DICEBLUE',
  },
  'สอนที (Teach Me)': {
    date: '26 Nov 2026',
    type: 'Sub-unit Single',
    note: 'DICERED sub-unit single featuring GALCHANIE',
  },
};

const EN_ALBUMS_OVERRIDES: Record<
  string,
  Pick<AlbumItem, 'releaseDate' | 'type' | 'coverAlt' | 'description'>
> = {
  possibilities: {
    releaseDate: '1 September 2025',
    type: 'First Studio Album',
    coverAlt: 'Promotional cover for DICE first studio album POSSIBILITIES',
    description:
      'DICE’s debut studio album built around the concept of “Every Possibility in One Album,” collecting the group’s singles across 2024–2025.',
  },
};

const EN_CONCERTS_OVERRIDES: Record<
  string,
  Pick<LiveEventItem, 'date' | 'venue' | 'type' | 'description'>
> = {
  'year-one-fancon': {
    date: '19 March 2025',
    venue: 'MGI Hall, Bravo BKK',
    type: '1st Anniversary Fancon',
    description: 'First anniversary fancon celebrating one year since debut.',
  },
  'mystic-roll': {
    date: '6 September 2025',
    venue: 'Thunder Dome, Muang Thong Thani',
    type: 'First Solo Concert',
    description: 'First full-scale solo concert featuring all 10 members.',
  },
  'year-two-fancon': {
    date: '21 March 2026',
    venue: 'Thunder Dome, Muang Thong Thani',
    type: '2nd Anniversary Fancon',
    description: 'Second anniversary fancon celebrating two years of DICE.',
  },
  'entertainer-hatyai': {
    date: '22 August 2026',
    venue: 'Central Hatyai',
    type: '1st Thailand Fancon Tour',
    description: 'Thailand fancon tour — Songkhla (Hat Yai) stop.',
  },
  'dicecovery-hcmc': {
    date: '29 August 2026',
    venue: 'C30 Theatre, Ho Chi Minh City, Vietnam',
    type: 'International Fancon Tour',
    description: 'Overseas fancon performance in Ho Chi Minh City, Vietnam.',
  },
  'entertainer-phitsanulok': {
    date: '5 September 2026',
    venue:
      'King Naresuan the Great Exhibition and Convention Center (KNECC)',
    type: '1st Thailand Fancon Tour',
    description: 'Thailand fancon tour — Phitsanulok stop.',
  },
  'entertainer-korat': {
    date: '12 September 2026',
    venue: 'Central Korat',
    type: '1st Thailand Fancon Tour',
    description: 'Thailand fancon tour — Nakhon Ratchasima (Korat) stop.',
  },
  'entertainer-chiangmai': {
    date: '26 September 2026',
    venue: 'Chiang Mai University Auditorium',
    type: '1st Thailand Fancon Tour',
    description: 'Thailand fancon tour — Chiang Mai stop.',
  },
  'sonray-showcase-2026': {
    date: '8 October 2026',
    venue: 'True Icon Hall (ICONSIAM Hall), 7th Floor',
    type: 'Label Showcase',
    description:
      'Multi-artist showcase stage featuring live performances by DICE, DICEBLUE, and DICERED.',
  },
  'cat-album-concert': {
    date: '24 October 2026',
    venue: 'IDEA LIVE, BRAVO BKK',
    type: 'Album Concert',
    description:
      'Full-performance album concert bringing the studio album tracks to life on stage together with PRIZE.',
  },
  'dicecovery-taipei': {
    date: '21 November 2026',
    venue: 'HANA SPACE, Taipei, Taiwan',
    type: 'International Fancon Tour',
    description: 'Overseas fancon performance in Taipei.',
  },
};

const EN_COLLAB_OVERRIDES = {
  title: 'Special Collaboration: BUSDICE LIVE SESSION',
  subtitle: 'Collaborative live vocal project between BUS and DICE',
  releasePeriod: 'December 2025',
  description:
    'A year-end 2025 Live Session project uniting members of BUS and DICE across four collaborative vocal performances.',
  trackDates: ['15 Dec 2025', '19 Dec 2025', '22 Dec 2025', '26 Dec 2025'],
};

const EN_PHOTOS_OVERRIDES: Record<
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
> = {
  'dice-debut-poster': {
    frameNumber: 'Plate 01',
    caption:
      'DICE DEBUT POSTER — Official 10-member portrait: Alex, Apo, Cheese, Frame, Jay, Jisang, Maddoc, Min, Obo, and Otto.',
    alt: 'DICE DEBUT POSTER official 10-member portrait',
    categoryLabel: 'Official Plate',
    exif: 'Official Debut Poster',
    location: 'DICE Debut Archive',
    timeOfDay: '19 Mar 2024',
  },
  'dice-debut-showcase-poster': {
    frameNumber: 'Plate 02',
    caption:
      'DICE DEBUT SHOWCASE — Official poster for the debut showcase on 19 March 2024 at SPHERE HALL, 5M EMSPHERE.',
    alt: 'DICE DEBUT SHOWCASE poster on 19 March 2024 at SPHERE HALL',
    categoryLabel: 'Official Plate',
    exif: 'Debut Showcase Poster',
    location: 'SPHERE HALL, EMSPHERE',
    timeOfDay: '19 Mar 2024',
  },
  'album-possibilities': {
    frameNumber: 'Plate 03',
    caption:
      'ALBUM POSSIBILITIES — Official artwork for DICE’s first studio album.',
    alt: 'ALBUM POSSIBILITIES first studio album poster',
    categoryLabel: 'Official Plate',
    exif: 'Studio Album Poster',
    location: 'DICE Discography Archive',
    timeOfDay: '1 Sep 2025',
  },
  'dice-logo-debut': {
    frameNumber: 'Plate 04',
    caption: 'DICE LOGO DEBUT — Original emblem used during the 2024 debut era.',
    alt: 'DICE LOGO DEBUT original brand mark',
    categoryLabel: 'Group Identity',
    exif: 'Brand Mark',
    location: 'DICE Official Emblem',
    timeOfDay: '2024',
  },
  'new-chapter-of-dice': {
    frameNumber: 'Plate 05',
    caption:
      'New Chapter of “DICE” — Updated 2026 logo and refreshed visual identity.',
    alt: 'New Chapter of DICE 2026 purple identity emblem',
    categoryLabel: 'Group Identity',
    exif: 'Brand Identity 2026',
    location: 'DICE Visual Identity',
    timeOfDay: '2026',
  },
  'prize-identity': {
    frameNumber: 'Plate 06',
    caption:
      'PRIZE — Official fandom emblem announced on 18 August 2024.',
    alt: 'PRIZE official fandom logo',
    categoryLabel: 'Group Identity',
    exif: 'Fandom Mark',
    location: 'DICE Official Fandom',
    timeOfDay: '18 Aug 2024',
  },
  'diceblue-identity': {
    frameNumber: 'Plate 07',
    caption:
      'DICEBLUE — Sub-unit emblem for DICEBLUE (JAY, ALEX, JISANG, OBO, CHEESE).',
    alt: 'DICEBLUE sub-unit emblem in white on blue',
    categoryLabel: 'Group Identity',
    exif: 'Sub-unit Identity',
    location: 'DICEBLUE Sub-unit',
    timeOfDay: '2026',
  },
  'dicered-identity': {
    frameNumber: 'Plate 08',
    caption:
      'DICERED — Sub-unit emblem for DICERED (MIN, APO, MADDOC, OTTO, FRAME).',
    alt: 'DICERED sub-unit emblem in white on red',
    categoryLabel: 'Group Identity',
    exif: 'Sub-unit Identity',
    location: 'DICERED Sub-unit',
    timeOfDay: '2026',
  },
  'dice-year-one': {
    frameNumber: 'Plate 09',
    caption:
      'DICE YEAR ONE: Birthday but with DICE 1ST ANNIVERSARY FANCON — at MGI Hall, Bravo BKK.',
    alt: 'DICE YEAR ONE 1st Anniversary Fancon',
    categoryLabel: 'Live Stage',
    exif: '1st Anniversary Fancon',
    location: 'MGI Hall, Bravo BKK',
    timeOfDay: '19 Mar 2025',
  },
  'the-mystic-roll': {
    frameNumber: 'Plate 10',
    caption:
      'DICE THE FIRST CONCERT : THE MYSTIC ROLL Presented by Gangnam Clinic — First solo concert at Thunder Dome.',
    alt: 'DICE THE FIRST CONCERT THE MYSTIC ROLL',
    categoryLabel: 'Live Stage',
    exif: '1st Solo Concert',
    location: 'Thunder Dome',
    timeOfDay: '6 Sep 2025',
  },
  'dice-year-two': {
    frameNumber: 'Plate 11',
    caption:
      'DICE YEAR TWO : THE 2ND ANNIVERSARY FANCON — at Thunder Dome.',
    alt: 'DICE YEAR TWO 2nd Anniversary Fancon',
    categoryLabel: 'Live Stage',
    exif: '2nd Anniversary Fancon',
    location: 'Thunder Dome',
    timeOfDay: '21 Mar 2026',
  },
  'entertainer-hatyai-plate': {
    frameNumber: 'Plate 12',
    caption:
      'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR Hat Yai — at Central Hatyai.',
    alt: 'DICE THE ENTERTAINER Hat Yai stop',
    categoryLabel: 'Live Stage',
    exif: '1st Thailand Fancon Tour',
    location: 'Central Hatyai',
    timeOfDay: '22 Aug 2026',
  },
  'dicecovery-hcmc-plate': {
    frameNumber: 'Plate 13',
    caption:
      'DICE FANCON : The DICEcovery in Ho Chi Minh City — Overseas fancon in Vietnam.',
    alt: 'DICE FANCON The DICEcovery in Ho Chi Minh City',
    categoryLabel: 'Live Stage',
    exif: 'Asia Fancon Tour',
    location: 'C30 Theatre, Ho Chi Minh City',
    timeOfDay: '29 Aug 2026',
  },
  'entertainer-phitsanulok-plate': {
    frameNumber: 'Plate 14',
    caption:
      'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR Phitsanulok — at KNECC, Naresuan University.',
    alt: 'DICE THE ENTERTAINER Phitsanulok stop',
    categoryLabel: 'Live Stage',
    exif: '1st Thailand Fancon Tour',
    location: 'KNECC, Naresuan University',
    timeOfDay: '5 Sep 2026',
  },
  'entertainer-korat-plate': {
    frameNumber: 'Plate 15',
    caption:
      'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR Korat — at Central Korat.',
    alt: 'DICE THE ENTERTAINER Korat stop',
    categoryLabel: 'Live Stage',
    exif: '1st Thailand Fancon Tour',
    location: 'Central Korat',
    timeOfDay: '12 Sep 2026',
  },
  'entertainer-cnx-plate': {
    frameNumber: 'Plate 16',
    caption:
      'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR Chiang Mai — at Chiang Mai University Auditorium.',
    alt: 'DICE THE ENTERTAINER Chiang Mai stop',
    categoryLabel: 'Live Stage',
    exif: '1st Thailand Fancon Tour',
    location: 'Chiang Mai University Auditorium',
    timeOfDay: '26 Sep 2026',
  },
  'sonray-showcase-2026-plate': {
    frameNumber: 'Plate 17',
    caption:
      'SONRAY Showcase 2026 — Artist showcase stage at True Icon Hall (ICONSIAM).',
    alt: 'SONRAY Showcase 2026',
    categoryLabel: 'Live Stage',
    exif: 'Label Showcase',
    location: 'True Icon Hall, ICONSIAM',
    timeOfDay: '8 Oct 2026',
  },
  'dicecovery-taipei-plate': {
    frameNumber: 'Plate 18',
    caption:
      'DICE FANCON : The DICEcovery in Taipei — Overseas fancon in Taipei.',
    alt: 'DICE FANCON The DICEcovery in Taipei',
    categoryLabel: 'Live Stage',
    exif: 'Asia Fancon Tour',
    location: 'HANA SPACE, Taipei',
    timeOfDay: '21 Nov 2026',
  },
};

const EN_CHAPTERS_OVERRIDES: Record<
  string,
  Pick<
    DocumentaryChapter,
    'kicker' | 'title' | 'subtitle' | 'location' | 'paragraphs' | 'marginNote'
  >
> = {
  'chapter-1': {
    kicker: 'Chapter 1 · Origins',
    title: 'From 789 SURVIVAL to Debut as DICE',
    subtitle:
      'From the 789 TRAINEE project and 789 SURVIVAL to DICE DEBUT SHOWCASE',
    location: '2022 – 2024',
    paragraphs: [
      'The 789 TRAINEE project launched in September 2022 when SONRAY MUSIC introduced its first group of 24 male trainees for intensive idol-standard training across vocals, dance, rap, and acting.',
      'From May to August 2023, the survival program 789 SURVIVAL aired on one31 across 12 episodes, dividing the 24 trainees into three units (7, 8, and 9) for performance and teamwork missions—where winners and top-voted trainees would form the label’s first boy group.',
      'Following the 11 August 2023 finale, 12 winners went on to debut as BUS (Because of you I shine) in December 2023. The remaining 12 trainees continued training together under 789 TRAINEE, and after two trainees stepped away to pursue other paths, ten tight-knit members remained. Between February and March 2024, mystery teasers and clues on social media introduced all ten members and revealed the group name DICE.',
      'On 19 March 2024, DICE officially debuted at DICE DEBUT SHOWCASE at Sphere Hall, 5th Floor, Emsphere, releasing their debut single “Mona Lisa” as SONRAY MUSIC’s second official boy group.',
    ],
    marginNote: {
      code: 'Note 01',
      label: 'Debut Milestone',
      body: '19 March 2024 — DICE DEBUT SHOWCASE at Sphere Hall, Emsphere with debut single “Mona Lisa”.',
    },
  },
  'chapter-2': {
    kicker: 'Chapter 2 · Name & Fandom',
    title: 'Meaning and Concept of DICE',
    subtitle: 'The symbolism of the rolling die and official fandom name PRIZE',
    location: '18 August 2024',
    paragraphs: [
      'The name “DICE” represents the unpredictability and excitement of rolling a die—reflecting ten members with distinct personalities and colors who create limitless new possibilities in music and performance when united.',
      'PRIZE: The official fandom name (announced on 18 August 2024) pairs directly with DICE—when you roll the dice, the outcome is a PRIZE, symbolizing the fans as the most precious reward for all ten members.',
    ],
    marginNote: {
      code: 'Note 02',
      label: 'Official Fandom',
      body: 'PRIZE was officially announced as the fandom name on 18 August 2024.',
    },
  },
  'chapter-3': {
    kicker: 'Chapter 3 · First Era & Album',
    title: '2024–2025 Singles and Studio Album POSSIBILITIES',
    subtitle: 'Chronological releases culminating in the first full-length album',
    location: '2024 – 2025',
    paragraphs: [
      'Following “Mona Lisa” in 2024, DICE released an active run of singles including “โคตรชอบเลยอ่ะ (Hey! I Like You)”, “Trap U”, “YES MAN”, and “พูดไม่ฟัง (Comeback No Comeback)”.',
      'In 2025, the group expanded their sound with “BANG!”, “ยิ่งคบยิ่งไม่รัก (Why?)”, “y(our) song”, and “BILLIONAIRE” before releasing their debut studio album POSSIBILITIES on 1 September 2025.',
    ],
    marginNote: {
      code: 'Note 03',
      label: 'Debut Studio Album',
      body: 'POSSIBILITIES was released on 1 September 2025 (detailed in Section 5).',
    },
  },
  'chapter-4': {
    kicker: 'Chapter 4 · Member Registry',
    title: 'Registry of All 10 DICE Members',
    subtitle: 'Profiles, birthdates, and unit assignments for DICEBLUE and DICERED',
    location: '2024 – 2026',
    paragraphs: [],
    marginNote: {
      code: 'Note 04',
      label: '10 Members',
      body: 'The 10 members are divided into two sub-units: DICEBLUE (5) and DICERED (5).',
    },
  },
  'chapter-5': {
    kicker: 'Chapter 5 · 2026 New Era',
    title:
      'In 2026, DICE Entered a New Era with a Refreshed Brand Identity, Two Sub-units, and Nationwide Touring',
    subtitle:
      'Rebranding by -iSM Branded Entertainment Agency, DICEBLUE & DICERED sub-units, and Thailand Busking Tour',
    location: '2026',
    paragraphs: [
      'In 2026, DICE ushered in a new chapter with a refreshed Brand Identity and logo alongside two sub-units and continuous fancon and showcase stages. Designed by -iSM Branded Entertainment Agency, the rebranding reflects the group’s artistic growth and clearer individual identities across all ten members, drawing primary inspiration from the “dice” emblem at the heart of the group’s name.',
      'The new DICE emblem unfolds from a three-dimensional die into a balanced, minimalist Grid System forming the letters “DICE,” concealing a subtle die motif inside the negative space of the letter “C” as an iconic signature. Upward-slanted strokes on the “I” and “E” evoke the forward momentum of rolling dice—symbolizing energy, determination, and continuous evolution.',
      'DICEBLUE — The Calm Shades of DICE (JAY, ALEX, JISANG, OBO, CHEESE): Built around the concept of a “BLUE FLAME”—intense at its core yet serene and intriguing—its logo distorts fluid flame contours into a sharp typographic Grid System, paired with sub-unit singles “ลองกอด (smoke)” and “รอ SIS (TER)”.',
      'DICERED — The Energetic Shades of DICE (MIN, APO, MADDOC, OTTO, FRAME): Built around the concept of a “HEARTBEAT PULSE”—channeling unstoppable adrenaline—its logo distorts pulse-monitor grids into sleek, surging typography, paired with sub-unit singles “ล็อกเป้า (LOCK PAO)” and “สอนที (Teach Me)”.',
      'Across 2026, the full group also released “SWIPE UP” (14 Jan), “แค่อกยังไม่เท่าไหล่ (Not That Bad)” (25 Feb), “SEASON” (24 Mar), and “โซ๊ะ เดิ้น (SO DERN)” (1 Apr), while embarking on the nationwide 15-province DICE Busking Tour (16 May – 16 June 2026) at shopping centers and landmarks to bring live performances, hits, and special sub-unit stages directly to regional fans ahead of their full fancon tour.',
    ],
    marginNote: {
      code: 'Note 05',
      label: 'Rebrand & 2 Sub-units',
      body: 'New logo by -iSM Branded Entertainment Agency with DICEBLUE (Blue Flame) and DICERED (Heartbeat Pulse).',
    },
  },
  'chapter-6': {
    kicker: 'Chapter 6 · Live Stages',
    title: 'The Mystic Roll and Domestic & International Tours',
    subtitle:
      'Solo concerts, 4-region Thailand fancon tour, album concert, and international stages',
    location: '2025 – 2026',
    paragraphs: [
      'Live milestones in Thailand began with the 1st Anniversary Fancon “DICE YEAR ONE: Birthday but with DICE 1ST ANNIVERSARY FANCON” at MGI Hall, Bravo BKK (19 Mar 2025).',
      'Followed by their first full-scale solo concert “DICE THE FIRST CONCERT : THE MYSTIC ROLL Presented by Gangnam Clinic” at Thunder Dome, Muang Thong Thani (6 Sep 2025).',
      'And the 2nd Anniversary Fancon “DICE YEAR TWO : ใหญ่แล้ว สิเฮ็ดหยังก็ไดซ์ THE 2ND ANNIVERSARY FANCON” at Thunder Dome (21 Mar 2026).',
      'Following the 15-province DICE Busking Tour across Thailand from 16 May to 16 June 2026, DICE embarked on their first 4-region nationwide fancon tour “DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR” across 4 provinces:\nHat Yai (22 August 2026 at Central Hatyai)\nPhitsanulok (5 September 2026 at King Naresuan the Great Exhibition and Convention Center (KNECC))\nKorat (12 September 2026 at Central Korat)\nand Chiang Mai (26 September 2026 at Chiang Mai University Auditorium)',
      'Continued with “SONRAY Showcase 2026” on 8 October 2026 at ICONSIAM Hall, 7th Floor, ICONSIAM, Bangkok.',
      'Followed by “DICE ALBUM CONCERT by CAT ALBUM” on 24 October 2026 at IDEA LIVE, BRAVO BKK, presenting full-performance renditions of their album tracks together with fans.',
      'Alongside overseas fancon tour dates:\n“DICE FANCON : The DICEcovery in Ho Chi Minh City” (29 August 2026)\nand “DICE FANCON : The DICEcovery in Taipei” (21 November 2026)',
    ],
    marginNote: {
      code: 'Note 06',
      label: 'Concerts & Fancons',
      body: 'All 11 major concert and fancon records are cataloged in Section 6 below.',
    },
  },
};

const EN_SONG_MEANINGS_OVERRIDES: Record<
  string,
  Pick<SongMeaningItem, 'date' | 'genreOrType' | 'paragraphs'>
> = {
  '01': {
    date: '19 Mar 2024',
    genreOrType: 'Debut Single · Nu-Disco Pop Dance',
    paragraphs: [
      '“Mona Lisa” marks the very first roll of the dice for DICE as they step forward onto the T-Pop stage. Inspired by Leonardo da Vinci’s iconic masterpiece, the song portrays an unreachable infatuation toward an alluring muse with an earworm hook, “Oh ma ma Mona Lisa,” blending Nu-Disco Pop Dance grooves with classic instrumentation.',
      'Produced by renowned T-Pop hitmaker HYE (Thanwa Ketsuwon) with songwriting by TORO (Chayaphat Thongsri), the track also features signature choreography by Japanese choreographer KANU, previously known for crafting routines for NCT.',
    ],
  },
  '02': {
    date: '26 Jun 2024',
    genreOrType: 'Digital Single · Electronic Pop',
    paragraphs: [
      '“โคตรชอบเลยอ่ะ (Hey! I Like You)” captures the head-over-heels excitement of having a massive crush and wanting them to know immediately. Built on upbeat Electronic Pop and playful melodies, the track was produced by Sukhum Im-erbsin (Mek Machina), co-written with London-based songwriter IAMOLV and TORO (Chayaphat Thongsri).',
      'Choreographed by ONAIR ACADEMY BY JIN CORPORATION with mischievous pop energy, its music video—directed by DIRECTORNET—unfolds inside “Charisma Academy,” where the ten members train across quirky classes to boost their confidence before confessing to their crush.',
    ],
  },
  '03': {
    date: '28 Aug 2024',
    genreOrType: 'Digital Single · Pop Hip-Hop Trap / Orchestra',
    paragraphs: [
      'With “Trap U,” DICE unveils a sharper, more mature charisma—portraying love not merely as confession, but as a calculated game of charm designed to lure someone in. The song fuses Pop Hip-Hop Trap beats with dramatic orchestral motifs, spotlighted in a classical-meets-trap Dance Break.',
      'Produced by Jap Weeranut (The Richman Toy) and PHAT55, the Free Style Hip-Hop choreography was crafted by Japanese choreographer shuri (known for work with TAEMIN and BADVILLAIN), paired with a cinematic music video directed by Jean Prach Rojanasinwilai showcasing each member’s distinct “Identity.”',
    ],
  },
  '04': {
    date: '12 Oct 2024',
    genreOrType: 'Digital Single · Pop / Boom Bap / Old School Hip-Hop',
    paragraphs: [
      '“YES MAN,” the fourth digital single by all ten members of DICE, depicts sweet devotion—being ready to say “Yes” to everything for the person you love. Set to Pop infused with Boom Bap and Old School Hip-Hop bounce, it was produced by Four Pratheep and Tabeazy with Doimountain, Okomo P, Alexander Thomas Sypsomos, and rap lyrics by SMEW.',
      'ONAIR ACADEMY BY JIN CORPORATION choreographed a catchy Trendy Pop–Hip-Hop hook routine, while director Song Sasawat reimagined Baz Luhrmann’s “Romeo + Juliet (1996)” for the music video, co-starring GMMTV actress View Benyapa as the group’s first MV heroine.',
    ],
  },
  '05': {
    date: '23 Nov 2024',
    genreOrType: 'Digital Single · Pop R&B 90s',
    paragraphs: [
      '“พูดไม่ฟัง (Comeback No Comeback)” introduces DICE’s first slow tempo single, produced by Jap Weeranut (The Richman Toy) and PHAT55. Featuring lush 90s Pop R&B vocal harmonies across all ten members, it voices a firm refusal when an ex-lover asks to reconcile after causing past heartbreak.',
      'THE KHOREO collaborated with members MIN, OTTO, and JAY on Mixed Style R&B choreography. Directed by S Patipol, the futuristic “Heartless” lab music video follows members erasing painful memories, guest-starring Jane Ramida (Janeeyeh) as JAY’s scientist counterpart.',
    ],
  },
  '06': {
    date: '17 Mar 2025',
    genreOrType: 'Digital Single · Old-School Hip-Hop / Dancehall',
    paragraphs: [
      'Reuniting with debut producer HYE (Paper Planes), “BANG!” channels an intense “bullet of love” motif—acknowledging heartache while still craving the rush of extreme emotion over Old-School Hip-Hop percussion.',
      'D Maniac crafted an “Army” style Hip-Hop/Dancehall routine anchored by a signature finger-gun hand gesture, while DIRECTORNET framed the “Mad Love” music video around the ten members rebelling against exile.',
    ],
  },
  '07': {
    date: '30 Apr 2025',
    genreOrType: 'Digital Single · Pop R&B 90s',
    paragraphs: [
      'Partnering for the first time with Not (Getsunova) as producer, “ยิ่งคบยิ่งไม่รัก (Why?)” traces how warmth and hope inside a relationship quietly fade until two partners feel more distant than strangers—driven by 90s Pop R&B textures and emotive synth leads.',
      'Sophie Indrakusin (stothesophie) drew from 90s and 2000s boyband vocabulary with expressive lyric-driven hand movements, while director Kim Thanaram’s coming-of-age school MV stars member JISANG alongside Pangjee.',
    ],
  },
  '08': {
    date: '11 Jun 2025',
    genreOrType: 'Digital Single · Pop',
    paragraphs: [
      'Built on a “Pink In Love” mood, “y(our) song” radiates playful sweetness. Produced by Amp Achariya Dulyapaiboon (who previously served as Music Director on 789 SURVIVAL), the track takes inspiration from sharing love songs on social media as quiet hints to a crush.',
      'Its highlight choreography centers on a “holding headphones” gesture symbolizing listening together, accompanied by a warm home-party music video directed by Kim Thanaram.',
    ],
  },
  '09': {
    date: '27 Aug 2025',
    genreOrType: 'Digital Single · Electronic Pop Retro',
    paragraphs: [
      'Closing DICE’s first album era, “BILLIONAIRE” was produced by Four Pratheep in an Electronic Pop Retro style pairing live instruments with bright synthesizers around the line: “Your smile is worth a million—no billion matters when I have you.”',
      'Hip-hop hook choreography accents the “BILLIONAIRE” chant, while GANG T.TASS’s playful heist music video puts the members up against a witty mastermind played by Lookjun Phasidi.',
    ],
  },
  '10': {
    date: '14 Jan 2026',
    genreOrType: 'Digital Single · EDM / Hip-Hop / Hyperpop',
    paragraphs: [
      'Launching the 2026 era, “SWIPE UP” channels DICE’s sharper attitude: thumbs aren’t only for up or down—if people disapprove, simply swipe up and move on. Merging EDM, Hip-Hop, and Hyperpop with a bridge sampling Beethoven’s “Moonlight Sonata (3rd Movement),” it was produced by Mek Machina and Four Pratheep with lyrics by Jin Jidapa.',
      'Choreographer SHURI returned to build high-voltage stage movements, while director Tang Tawanwad shaped a visual satire on how idols cannot satisfy a hundred conflicting expectations and choose to reclaim their true selves.',
    ],
  },
  '11': {
    date: '25 Feb 2026',
    genreOrType: 'Digital Single · Pop Rock',
    paragraphs: [
      '“แค่อกยังไม่เท่าไหล่ (Not That Bad)” sees DICE venture earnestly into Pop Rock, co-produced by TONHON and MAIYARAP with lyrics by MAIYARAP. Playing on the Thai idiom comparing chest-high setbacks to standing tall above heartbreak, the song celebrates resilience after pressure and pain.',
      'Hip-hop foundations blend with emotional contemporary accents on stage, while Prach Rojanasinwilai’s music video follows the members entering a teammate’s subconscious nightmare to pull him back through brotherhood.',
    ],
  },
  '12': {
    date: '24 Mar 2026',
    genreOrType: 'Anniversary Single · Pop',
    paragraphs: [
      'Written and produced by member JISANG, “SEASON” is a heartfelt 2nd-anniversary tribute celebrating the shared growth and memories of all ten members alongside PRIZE through the metaphor of passing seasons—promising that whatever season arrives, DICE and PRIZE will walk through it together.',
    ],
  },
  '13': {
    date: '1 Apr 2026',
    genreOrType: 'Digital Single · Thai EDM',
    paragraphs: [
      '“โซ๊ะ เดิ้น (SO DERN)” blends Thai EDM with festive Songkran folk-dance rhythm, developed from Vibe Jai Club demos by producers Tonhon Tantivejakul and Four Pratheep with lyrics by Anyarin Chaianansopon—playfully spinning Gen-Z slang “So” and “Dern” (Modern).',
      'HARLEMSHAKE infused Thai groove gestures into the choreography, and DIRECTORNET’s “DERN ROAD” music video follows DICE aboard a festive parade truck encountering lively twists along the route.',
    ],
  },
  '14': {
    date: '22 Jul 2026',
    genreOrType: 'Sub-unit Debut Single · R&B Trap',
    paragraphs: [
      'DICEBLUE (ALEX, JAY, JISANG, OBO, CHEESE) debuts with a calm yet burning “Blue Flame” R&B Trap sound produced by Tonhon Tantivejakul, written by Toon Peerapol (Three Man Down) with rap verses penned by JAY and CHEESE—depicting a temporary connection someone wishes could turn permanent too late.',
      'Directed by MANGTO under “The Blueprint of a Broken Hug,” the video captures lingering silhouettes of past intimacy, paired with choreography by Taka HyperG expressing hesitation and attachment.',
    ],
  },
  '15': {
    date: '26 Aug 2026',
    genreOrType: 'Sub-unit Debut Single · Pop Dance',
    paragraphs: [
      'Sub-unit DICERED (MIN, APO, MADDOC, OTTO, FRAME) debuts with “ล็อกเป้า (LOCK PAO),” celebrating diverse identity and dissolving rigid gender binaries across its music video and confident refrain.',
      'Embraced as a bold pop dance statement combining sharp strength with fluid elegance, the performance showcases playful poise and unapologetic self-expression.',
    ],
  },
  '16': {
    date: '8 Oct 2026',
    genreOrType: 'Sub-unit Single · Pop R&B / Hip-Hop',
    paragraphs: [
      'DICEBLUE’s second single “รอ SIS (TER)” fuses Pop R&B and Hip-Hop craftsmanship from Jeffy, Kakagoesbackhome, and 2Ectasy (SAUCE BKK), capturing a younger admirer hoping an older love interest sees beyond age.',
      'Produced and directed by Yong Songyos with both cinema cameras and handheld handicam textures, the film-set MV stars Pat Chayanit as a female director opposite the five DICEBLUE members as smitten interns.',
    ],
  },
  '17': {
    date: '26 Nov 2026',
    genreOrType: 'Sub-unit Single · Afrobeat Pop',
    paragraphs: [
      'DICERED teams up with GALCHANIE on the Afrobeat single “สอนที (Teach Me),” playfully asking “Can you teach me?” from the perspective of someone skilled at everything except love, wrapped in a sun-drenched tropical music video.',
      'Choreography for the intro, verses, and dance break by efaithfeid highlights fluid body isolations beyond masculine/feminine boundaries, while earth_prompen designed a welcoming unisex Afro-dance chorus.',
    ],
  },
};

const EN_LOCALE: LocaleDataOverrides = {
  ui: EN_UI,
  members: EN_MEMBERS_OVERRIDES,
  singles: EN_SINGLES_OVERRIDES,
  albums: EN_ALBUMS_OVERRIDES,
  concerts: EN_CONCERTS_OVERRIDES,
  collab: EN_COLLAB_OVERRIDES,
  photos: EN_PHOTOS_OVERRIDES,
  chapters: EN_CHAPTERS_OVERRIDES,
  songMeanings: EN_SONG_MEANINGS_OVERRIDES,
};

const LOCALE_LOADERS: Partial<
  Record<Language, () => Promise<LocaleDataOverrides>>
> = {
  zh: () => import('./locales/zh').then((m) => m.ZH_LOCALE),
  ja: () => import('./locales/ja').then((m) => m.JA_LOCALE),
  ko: () => import('./locales/ko').then((m) => m.KO_LOCALE),
  id: () => import('./locales/id').then((m) => m.ID_LOCALE),
  vi: () => import('./locales/vi').then((m) => m.VI_LOCALE),
  ms: () => import('./locales/ms').then((m) => m.MS_LOCALE),
};

const LOCALE_BUNDLES: Partial<Record<Language, LocaleDataOverrides>> = {
  en: EN_LOCALE,
};

const LOCALE_PROMISES: Partial<
  Record<Language, Promise<LocaleDataOverrides | undefined>>
> = {};

export function isLocaleLoaded(lang: Language): boolean {
  return lang === 'th' || Boolean(LOCALE_BUNDLES[lang]);
}

export async function ensureLocaleLoaded(lang: Language): Promise<void> {
  if (isLocaleLoaded(lang)) return;
  const loader = LOCALE_LOADERS[lang];
  if (!loader) return;
  if (!LOCALE_PROMISES[lang]) {
    LOCALE_PROMISES[lang] = loader()
      .then((bundle) => {
        LOCALE_BUNDLES[lang] = bundle;
        return bundle;
      })
      .catch(() => undefined);
  }
  await LOCALE_PROMISES[lang];
}

const BASE_UI_COPY: Partial<Record<Language, UiStrings>> = {
  th: TH_UI,
  en: EN_LOCALE.ui,
};

export const UI_COPY: Record<Language, UiStrings> = new Proxy(
  BASE_UI_COPY as Record<Language, UiStrings>,
  {
    get(_target, prop: string) {
      if (prop === 'th') return TH_UI;
      return LOCALE_BUNDLES[prop as Language]?.ui ?? TH_UI;
    },
  }
);

export function getDiceMembers(lang: Language): DiceMember[] {
  const bundle = LOCALE_BUNDLES[lang];
  if (!bundle) return DICE_MEMBERS;
  return DICE_MEMBERS.map((member) => {
    const ov = bundle.members[member.index];
    if (!ov) return member;
    return {
      ...member,
      birthdate: ov.birthdate,
      leadershipRole: ov.leadershipRole,
      note: ov.note,
    };
  });
}

export function getSinglesCatalog(lang: Language): SingleTrackItem[] {
  const bundle = LOCALE_BUNDLES[lang];
  if (!bundle) return SINGLES_CATALOG;
  return SINGLES_CATALOG.map((item) => {
    const ov = bundle.singles[item.title];
    if (!ov) return item;
    return {
      ...item,
      date: ov.date,
      type: ov.type,
      note: ov.note,
    };
  });
}

export function getAlbumsCatalog(lang: Language): AlbumItem[] {
  const bundle = LOCALE_BUNDLES[lang];
  if (!bundle) return ALBUMS_CATALOG;
  return ALBUMS_CATALOG.map((album) => {
    const ov = bundle.albums[album.id];
    if (!ov) return album;
    return {
      ...album,
      releaseDate: ov.releaseDate,
      type: ov.type,
      coverAlt: ov.coverAlt,
      description: ov.description,
    };
  });
}

export function getAllDiceConcerts(lang: Language): LiveEventItem[] {
  const bundle = LOCALE_BUNDLES[lang];
  if (!bundle) return ALL_DICE_CONCERTS;
  return ALL_DICE_CONCERTS.map((ev) => {
    const ov = bundle.concerts[ev.id];
    if (!ov) return ev;
    return {
      ...ev,
      date: ov.date,
      venue: ov.venue,
      type: ov.type,
      description: ov.description,
    };
  });
}

export function getBusdiceCollabSession(lang: Language): SpecialCollabItem {
  const bundle = LOCALE_BUNDLES[lang];
  if (!bundle) return BUSDICE_COLLAB_SESSION;
  return {
    ...BUSDICE_COLLAB_SESSION,
    title: bundle.collab.title,
    subtitle: bundle.collab.subtitle,
    releasePeriod: bundle.collab.releasePeriod,
    description: bundle.collab.description,
    tracks: BUSDICE_COLLAB_SESSION.tracks.map((track, idx) => ({
      ...track,
      date: bundle.collab.trackDates[idx] ?? track.date,
    })),
  };
}

export function getDocumentaryPhotos(lang: Language): DocumentaryPhoto[] {
  const bundle = LOCALE_BUNDLES[lang];
  if (!bundle) return DOCUMENTARY_PHOTOS;
  return DOCUMENTARY_PHOTOS.map((photo) => {
    const ov = bundle.photos[photo.id];
    if (!ov) return photo;
    return {
      ...photo,
      frameNumber: ov.frameNumber,
      caption: ov.caption,
      alt: ov.alt,
      categoryLabel: ov.categoryLabel,
      exif: ov.exif,
      location: ov.location,
      timeOfDay: ov.timeOfDay,
    };
  });
}

export function getDocumentaryChapters(lang: Language): DocumentaryChapter[] {
  const bundle = LOCALE_BUNDLES[lang];
  if (!bundle) return DOCUMENTARY_CHAPTERS;
  return DOCUMENTARY_CHAPTERS.map((chapter) => {
    const ov = bundle.chapters[chapter.id];
    if (!ov) return chapter;
    return {
      ...chapter,
      kicker: ov.kicker,
      title: ov.title,
      subtitle: ov.subtitle,
      location: ov.location,
      paragraphs: ov.paragraphs,
      marginNote: ov.marginNote,
    };
  });
}

export function getSongMeanings(lang: Language): SongMeaningItem[] {
  const bundle = LOCALE_BUNDLES[lang];
  if (!bundle) return SONG_MEANINGS;
  return SONG_MEANINGS.map((song) => {
    const ov = bundle.songMeanings[song.index];
    if (!ov) return song;
    return {
      ...song,
      date: ov.date,
      genreOrType: ov.genreOrType,
      paragraphs: ov.paragraphs,
    };
  });
}
