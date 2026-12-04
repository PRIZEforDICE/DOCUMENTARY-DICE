export type DieFace = 1 | 2 | 3 | 4 | 5 | 6;

export interface DocumentaryPhoto {
  id: string;
  frameNumber: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  aspectRatio: '16:9' | '4:3' | '3:4' | '4:5' | '1:1' | '3:2';
  category: 'official' | 'identity' | 'concert';
  categoryLabel: string;
  exif: string;
  location: string;
  timeOfDay: string;
  faceRef: DieFace;
}

export interface MarginNote {
  code: string;
  label: string;
  body: string;
}

export interface DiceMember {
  index: string;
  nickname: string;
  nicknameTh: string;
  fullNameTh: string;
  fullNameEn: string;
  birthdate: string;
  unit: 'DICEBLUE' | 'DICERED';
  leadershipRole?: string;
  note: string;
}

export interface SingleTrackItem {
  date: string;
  year: '2024' | '2025' | '2026';
  scope: 'full' | 'DICEBLUE' | 'DICERED';
  title: string;
  type: string;
  note: string;
}

export interface AlbumItem {
  id: string;
  title: string;
  releaseDate: string;
  type: string;
  coverSrc: string;
  coverAlt: string;
  description: string;
  tracksSummary: string[];
}

export interface LiveEventItem {
  id: string;
  date: string;
  title: string;
  venue: string;
  type: string;
  description: string;
}

export interface SpecialCollabItem {
  id: string;
  title: string;
  subtitle: string;
  releasePeriod: string;
  channel: string;
  description: string;
  tracks: { date: string; title: string; originalArtist: string }[];
}

export interface SongMeaningItem {
  index: string;
  title: string;
  artistLabel: 'DICE' | 'DICEBLUE' | 'DICERED';
  scope: 'full' | 'DICEBLUE' | 'DICERED';
  year: '2024' | '2025' | '2026';
  date: string;
  genreOrType: string;
  paragraphs: string[];
  reference: string;
  photoAspect?: '2/3' | '4/5' | '5/7';
  groupPhoto?: {
    src: string;
    alt: string;
    aspect?: '1/1' | '2/3' | '3/2' | '4/5' | '5/7';
  };
  photos?: { src: string; alt: string }[];
}

export interface DocumentaryChapter {
  face: DieFace;
  thaiNumeral: string;
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  location: string;
  paragraphs: string[];
  photoIds?: string[];
  marginNote: MarginNote;
}

export const OFFICIAL_ASSETS = {
  siteLogoBlack:
    '/assets/aistudio/PRIZEFORDICE_DOCUMENTARY_BK-Photoroom_cf71fe34.png',
  siteLogoWhite:
    '/assets/aistudio/PRIZEFORDICE_DOCUMENTARY_WT-Photoroom_79250ba4.png',
  groupShowcase: '/assets/aistudio/DICEPHOTOSHOWCASE_d0b70f44.jpg',
  debutShowcasePoster: '/assets/aistudio/DICEPOSTDEBUT_73a55878.jpg',
  diceLogo: '/assets/aistudio/DICEOLD_b75d1e19.jpg',
  diceLogoNew: '/assets/aistudio/DICEPURPLE_1fa45834.png',
  prizeLogo: '/assets/aistudio/PRIZEBLACK_c433df6e.png',
  diceBlueLogo: '/assets/aistudio/DICEBLUE_fa3c7675.png',
  diceRedLogo: '/assets/aistudio/DICERED_41e8cdc1.png',
  possibilitiesPoster: '/assets/aistudio/POSSIBILITIES_00999be5.jpg',
  yearOneFancon: '/assets/aistudio/DICEYEARONE_06781a65.jpg',
  theFirstConcert: '/assets/aistudio/DICE_THEFIRSTCONCERT_9f82c740.jpg',
  yearTwoFancon: '/assets/aistudio/DICEYEARTWO_7bca74b3.jpg',
  entertainerHatyai: '/assets/aistudio/ENTERTAINER_HATYAI_063631eb.jpg',
  entertainerPhitsanulok: '/assets/aistudio/ENTERTAINER_PICHANULOG_3bd4c50f.jpg',
  entertainerKorat: '/assets/aistudio/ENTERTAINER_KORAT_14195cc9.jpg',
  entertainerCnx: '/assets/aistudio/ENTERTAINER_CNX_a9254dc9.jpg',
  dicecoveryHcmc: '/assets/aistudio/TheDICEcoveryinVN_7fa8f4ab.jpg',
  sonrayShowcase2026: '/assets/aistudio/SONRAYSHOWCASE2026_DICE_7114bb93.jpg',
  dicecoveryTaipei: '/assets/aistudio/TheDICEcoveryinTPE_9e9173df.jpg',
};

export const DICE_MEMBERS: DiceMember[] = [
  {
    index: '01',
    nickname: 'MIN',
    nicknameTh: 'มิน',
    fullNameTh: 'ธนกฤต ยิ่งวัฒนกุล',
    fullNameEn: 'Thanakrit Yingwattanakul',
    birthdate: '9 พฤษภาคม 2544',
    unit: 'DICERED',
    leadershipRole: 'ลีดเดอร์ (พ.ศ. 2567 – มี.ค. 2569)',
    note: 'จังหวัดเชียงใหม่ จบการศึกษาจากคณะการสื่อสารมวลชน มหาวิทยาลัยเชียงใหม่ พี่ใหญ่ของวงและลีดเดอร์คนแรกนับจากวันเดบิวต์ ถนัดการร้อง เต้น และแร็ปภาษาเหนือ',
  },
  {
    index: '02',
    nickname: 'ALEX',
    nicknameTh: 'อเล็กซ์',
    fullNameTh: 'อเล็กซานเดอร์ บัคแลนด์',
    fullNameEn: 'Alexander Buckland',
    birthdate: '24 สิงหาคม 2546',
    unit: 'DICEBLUE',
    note: 'ลูกครึ่งไทย–อังกฤษ ศึกษาที่วิทยาลัยนวัตกรรมสื่อสารสังคม เอกการแสดงและการกำกับการแสดงภาพยนตร์ มหาวิทยาลัยศรีนครินทรวิโรฒ ถนัดทั้งการร้อง เต้น และการแสดง',
  },
  {
    index: '03',
    nickname: 'JAY',
    nicknameTh: 'เจย์',
    fullNameTh: 'กาญจน์โสภณ วิรุณนิติพนธ์',
    fullNameEn: 'Kansopon Wirunnithipon',
    birthdate: '23 กรกฎาคม 2547',
    unit: 'DICEBLUE',
    leadershipRole: 'ลีดเดอร์ (มีนาคม 2569 – ปัจจุบัน)',
    note: 'มัธยมศึกษาจากโรงเรียนหัวหินวิทยาลัย ศึกษาต่อที่คณะศิลปกรรมศาสตร์ มหาวิทยาลัยศรีนครินทรวิโรฒ เคยร่วมเข้าแข่งขันวงดนตรีรายการ Hotwave Music Awards 2018',
  },
  {
    index: '04',
    nickname: 'APO',
    nicknameTh: 'อาโป',
    fullNameTh: 'วชิรากร รักษาสุวรรณ',
    fullNameEn: 'Wachirakon Raksasuwan',
    birthdate: '18 มกราคม 2548',
    unit: 'DICERED',
    note: 'มัธยมศึกษาจากโรงเรียนอัสสัมชัญ ศึกษาต่อที่คณะนิเทศศาสตร์ มหาวิทยาลัยกรุงเทพ มีทักษะด้านการร้องและการเต้น เคยเป็นเด็กฝึกในโปรเจกต์ 789TRAINEE',
  },
  {
    index: '05',
    nickname: 'JISANG',
    nicknameTh: 'จีซัง',
    fullNameTh: 'อคิรา คิม',
    fullNameEn: 'Akirah Kim',
    birthdate: '3 ตุลาคม 2548',
    unit: 'DICEBLUE',
    note: 'ลูกครึ่งไทย–เกาหลี จบมัธยมศึกษาจากโรงเรียนเตรียมอุดมศึกษาพัฒนาการ เข้าเป็นเด็กฝึกในค่ายตั้งแต่เดือนกันยายน พ.ศ. 2564 เป็นหนึ่งในสายร้องหลักของวง',
  },
  {
    index: '06',
    nickname: 'OBO',
    nicknameTh: 'โอโบ',
    fullNameTh: 'อภิณัฏฐ์ เปี่ยมกุลวนิช',
    fullNameEn: 'Aphinat Piamkulvanich',
    birthdate: '17 พฤศจิกายน 2548',
    unit: 'DICEBLUE',
    note: 'บุตรชายของอดีตนักแสดง โบว์ ปรายฟ้า เข้าสู่ค่ายจากการเป็นเด็กฝึกในโปรเจกต์ 789TRAINEE รับบทบาทสายร้องหลักที่มีเนื้อเสียงและโน้ตสูงเป็นเอกลักษณ์',
  },
  {
    index: '07',
    nickname: 'CHEESE',
    nicknameTh: 'ชีส',
    fullNameTh: 'ชยพล เขียวเอี่ยม',
    fullNameEn: 'Chayapol Khiao-iam',
    birthdate: '15 พฤษภาคม 2549',
    unit: 'DICEBLUE',
    note: 'จบมัธยมศึกษาจากโรงเรียนมัธยมวัดนายโรง ศึกษาต่อที่วิทยาลัยนวัตกรรมสื่อสารสังคม เอกการแสดงและการกำกับการแสดงภาพยนตร์ มหาวิทยาลัยศรีนครินทรวิโรฒ',
  },
  {
    index: '08',
    nickname: 'MADDOC',
    nicknameTh: 'แมดดอค',
    fullNameTh: 'แมดดอค รีส์ เดวีส์',
    fullNameEn: 'Maddoc Reese Davies',
    birthdate: '28 พฤศจิกายน 2549',
    unit: 'DICERED',
    note: 'ลูกครึ่งไทย–ออสเตรเลีย ศึกษาที่หลักสูตรนิเทศศาสตรบัณฑิต นานาชาติ (Comm Arts) จุฬาลงกรณ์มหาวิทยาลัย เคยเข้าแข่งขันรอบ 8 คนสุดท้ายรายการ The Star Idol',
  },
  {
    index: '09',
    nickname: 'OTTO',
    nicknameTh: 'อ๊อตโต้',
    fullNameTh: 'สิปปวิชญ์ พงษ์วชิรินทร์',
    fullNameEn: 'Sippawich Pongvachirint',
    birthdate: '21 มิถุนายน 2550',
    unit: 'DICERED',
    note: 'ศึกษาที่คณะศิลปศาสตร์ มหาวิทยาลัยธรรมศาสตร์ (หลักสูตรศิลปศาสตรบัณฑิต สาขาวิชาการสื่อสารเชิงธุรกิจ / BC วิชาเอกภาษาอังกฤษเชิงธุรกิจ หลักสูตรนานาชาติ ท่าพระจันทร์) เข้าร่วมโปรเจกต์ 789TRAINEE และเดบิวต์เป็นสมาชิกวง DICE รับหน้าที่สายร้องและเพอร์ฟอร์แมนซ์',
  },
  {
    index: '10',
    nickname: 'FRAME',
    nicknameTh: 'เฟรม',
    fullNameTh: 'ธนันณัฐ สิทธิพันธุ์กุล',
    fullNameEn: 'Thananat Sitthiphanphakul',
    birthdate: '21 ธันวาคม 2551',
    unit: 'DICERED',
    note: 'น้องเล็กของวง ศึกษาที่โรงเรียนสาธิตมหาวิทยาลัยศรีนครินทรวิโรฒ ประสานมิตร เข้าร่วมโปรเจกต์ 789TRAINEE และมีทักษะโดดเด่นด้านการเต้น',
  },
];

// หมวดที่ 4: ผลงานเพลง (ซิงเกิลเท่านั้น)
export const SINGLES_CATALOG: SingleTrackItem[] = [
  {
    date: '19 มี.ค. 2567',
    year: '2024',
    scope: 'full',
    title: 'Mona Lisa',
    type: 'Debut Single',
    note: 'ซิงเกิลเปิดตัววง DICE อย่างเป็นทางการ',
  },
  {
    date: '26 มิ.ย. 2567',
    year: '2024',
    scope: 'full',
    title: 'โคตรชอบเลยอ่ะ (Hey! I Like You)',
    type: 'Digital Single',
    note: 'ซิงเกิลที่ 2',
  },
  {
    date: '28 ส.ค. 2567',
    year: '2024',
    scope: 'full',
    title: 'Trap U',
    type: 'Digital Single',
    note: 'ซิงเกิลที่ 3',
  },
  {
    date: '12 ต.ค. 2567',
    year: '2024',
    scope: 'full',
    title: 'YES MAN',
    type: 'Digital Single',
    note: 'ซิงเกิลที่ 4',
  },
  {
    date: '23 พ.ย. 2567',
    year: '2024',
    scope: 'full',
    title: 'พูดไม่ฟัง (Comeback No Comeback)',
    type: 'Digital Single',
    note: 'ซิงเกิลที่ 5',
  },
  {
    date: '17 มี.ค. 2568',
    year: '2025',
    scope: 'full',
    title: 'BANG!',
    type: 'Digital Single',
    note: 'ซิงเกิลช่วงครบรอบ 1 ปี',
  },
  {
    date: '30 เม.ย. 2568',
    year: '2025',
    scope: 'full',
    title: 'ยิ่งคบยิ่งไม่รัก (Why?)',
    type: 'Digital Single',
    note: 'ซิงเกิลเพลงช้า',
  },
  {
    date: '11 มิ.ย. 2568',
    year: '2025',
    scope: 'full',
    title: 'อยากแชร์เพลงรักทุกเพลงให้เธอ... y(our) song',
    type: 'Digital Single',
    note: 'ซิงเกิลก่อนอัลบั้มเต็ม',
  },
  {
    date: '27 ส.ค. 2568',
    year: '2025',
    scope: 'full',
    title: 'BILLIONAIRE',
    type: 'Digital Single',
    note: 'ซิงเกิลนำของอัลบั้ม POSSIBILITIES',
  },
  {
    date: '14 ม.ค. 2569',
    year: '2026',
    scope: 'full',
    title: 'SWIPE UP',
    type: 'Digital Single',
    note: 'ซิงเกิลแรกของปี 2569',
  },
  {
    date: '25 ก.พ. 2569',
    year: '2026',
    scope: 'full',
    title: 'แค่อกยังไม่เท่าไหล่ (Not That Bad)',
    type: 'Digital Single',
    note: 'ซิงเกิลเพลงช้าปี 2569',
  },
  {
    date: '24 มี.ค. 2569',
    year: '2026',
    scope: 'full',
    title: 'SEASON',
    type: 'Anniversary Single',
    note: 'ซิงเกิลครบรอบ 2 ปี',
  },
  {
    date: '1 เม.ย. 2569',
    year: '2026',
    scope: 'full',
    title: 'โซ๊ะ เดิ้น (SO DERN)',
    type: 'Digital Single',
    note: 'ซิงเกิลเทศกาลสงกรานต์ 2569',
  },
  {
    date: '22 ก.ค. 2569',
    year: '2026',
    scope: 'DICEBLUE',
    title: 'ลองกอด (smoke)',
    type: 'Sub-unit Debut Single',
    note: 'ซิงเกิลเปิดตัวซับยูนิต DICEBLUE (เจย์, อเล็กซ์, จีซัง, โอโบ, ชีส)',
  },
  {
    date: '26 ส.ค. 2569',
    year: '2026',
    scope: 'DICERED',
    title: 'ล็อกเป้า (LOCK PAO)',
    type: 'Sub-unit Debut Single',
    note: 'ซิงเกิลเปิดตัวซับยูนิต DICERED (มิน, อาโป, แมดดอค, อ๊อตโต้, เฟรม)',
  },
  {
    date: '8 ต.ค. 2569',
    year: '2026',
    scope: 'DICEBLUE',
    title: 'รอ SIS (TER)',
    type: 'Sub-unit Single',
    note: 'ซิงเกิลที่ 2 ของซับยูนิต DICEBLUE',
  },
  {
    date: '26 พ.ย. 2569',
    year: '2026',
    scope: 'DICERED',
    title: 'สอนที (Teach Me)',
    type: 'Sub-unit Single',
    note: 'ซิงเกิลของซับยูนิต DICERED ร่วมกับ GALCHANIE',
  },
];

// หมวดที่ 5: อัลบั้ม
export const ALBUMS_CATALOG: AlbumItem[] = [
  {
    id: 'possibilities',
    title: 'POSSIBILITIES',
    releaseDate: '1 กันยายน 2568',
    type: 'First Studio Album',
    coverSrc: OFFICIAL_ASSETS.possibilitiesPoster,
    coverAlt: 'ภาพโปรโมตสตูดิโออัลบั้มชุดแรก POSSIBILITIES ของวง DICE',
    description:
      'สตูดิโออัลบั้มชุดแรกของวง DICE ภายใต้แนวคิด "อัลบั้มนี้ รวมทุกความเป็นไปได้" รวบรวมบทเพลงจากช่วงปี 2567–2568 ไว้ในชุดเดียว',
    tracksSummary: [
      'Mona Lisa',
      'โคตรชอบเลยอ่ะ (Hey! I Like You)',
      'Trap U',
      'YES MAN',
      'พูดไม่ฟัง (Comeback No Comeback)',
      'BANG!',
      'ยิ่งคบยิ่งไม่รัก (Why?)',
      'y(our) song',
      'BILLIONAIRE',
    ],
  },
];

// หมวดที่ 6: รวมคอนเสิร์ตทั้งหมดของ DICE
export const ALL_DICE_CONCERTS: LiveEventItem[] = [
  {
    id: 'year-one-fancon',
    date: '19 มีนาคม 2568',
    title: 'DICE YEAR ONE: Birthday but with DICE 1ST ANNIVERSARY FANCON',
    venue: 'MGI Hall, Bravo BKK',
    type: '1st Anniversary Fancon',
    description: 'แฟนคอนเสิร์ตฉลองครบรอบ 1 ปีนับจากวันเดบิวต์',
  },
  {
    id: 'mystic-roll',
    date: '6 กันยายน 2568',
    title:
      'DICE THE FIRST CONCERT : THE MYSTIC ROLL Presented by Gangnam Clinic',
    venue: 'Thunder Dome เมืองทองธานี',
    type: 'First Solo Concert',
    description: 'คอนเสิร์ตเดี่ยวเต็มรูปแบบครั้งแรกของสมาชิกทั้ง 10 คน',
  },
  {
    id: 'year-two-fancon',
    date: '21 มีนาคม 2569',
    title: 'DICE YEAR TWO : ใหญ่แล้ว สิเฮ็ดหยังก็ไดซ์ THE 2ND ANNIVERSARY FANCON',
    venue: 'Thunder Dome เมืองทองธานี',
    type: '2nd Anniversary Fancon',
    description: 'แฟนคอนเสิร์ตฉลองครบรอบ 2 ปีของวง DICE',
  },
  {
    id: 'entertainer-hatyai',
    date: '22 สิงหาคม 2569',
    title: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR หาดใหญ่',
    venue: 'เซ็นทรัล หาดใหญ่',
    type: '1st Thailand Fancon Tour',
    description: 'แฟนคอนเสิร์ตทัวร์ทั่วไทยครั้งแรก รอบจังหวัดสงขลา',
  },
  {
    id: 'dicecovery-hcmc',
    date: '29 สิงหาคม 2569',
    title: 'DICE FANCON : The DICEcovery in Ho Chi Minh City',
    venue: 'C30 Theatre นครโฮจิมินห์ ประเทศเวียดนาม',
    type: 'International Fancon Tour',
    description: 'งานแฟนคอนเสิร์ตในประเทศเวียดนาม',
  },
  {
    id: 'entertainer-phitsanulok',
    date: '5 กันยายน 2569',
    title: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR พิษณุโลก',
    venue:
      'ศูนย์แสดงนิทรรศการและการจัดประชุมนานาชาติสมเด็จพระนเรศวรมหาราช (KNECC)',
    type: '1st Thailand Fancon Tour',
    description: 'แฟนคอนเสิร์ตทัวร์ทั่วไทยครั้งแรก รอบจังหวัดพิษณุโลก',
  },
  {
    id: 'entertainer-korat',
    date: '12 กันยายน 2569',
    title: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR โคราช',
    venue: 'เซ็นทรัล โคราช',
    type: '1st Thailand Fancon Tour',
    description: 'แฟนคอนเสิร์ตทัวร์ทั่วไทยครั้งแรก รอบจังหวัดนครราชสีมา',
  },
  {
    id: 'entertainer-chiangmai',
    date: '26 กันยายน 2569',
    title: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR เชียงใหม่',
    venue: 'หอประชุมมหาวิทยาลัยเชียงใหม่',
    type: '1st Thailand Fancon Tour',
    description: 'แฟนคอนเสิร์ตทัวร์ทั่วไทยครั้งแรก รอบจังหวัดเชียงใหม่',
  },
  {
    id: 'sonray-showcase-2026',
    date: '8 ตุลาคม 2569',
    title: 'SONRAY Showcase 2026',
    venue: 'True Icon Hall (ICONSIAM Hall) ชั้น 7',
    type: 'Label Showcase',
    description:
      'เวทีโชว์เคสรวมศิลปิน พร้อมการแสดงจาก DICE, DICEBLUE และ DICERED',
  },
  {
    id: 'cat-album-concert',
    date: '24 ตุลาคม 2569',
    title: 'DICE ALBUM CONCERT by CAT ALBUM',
    venue: 'IDEA LIVE, โครงการ BRAVO BKK',
    type: 'Album Concert',
    description:
      'คอนเสิร์ตเพื่อถ่ายทอดเพลงในอัลบั้มผ่านเพอร์ฟอร์แมนซ์เต็มรูปแบบร่วมกับแฟนคลับ',
  },
  {
    id: 'dicecovery-taipei',
    date: '21 พฤศจิกายน 2569',
    title: 'DICE FANCON : The DICEcovery in Taipei',
    venue: 'HANA SPACE ไทเป ไต้หวัน',
    type: 'International Fancon Tour',
    description: 'งานแฟนคอนเสิร์ตในกรุงไทเป',
  },
];

export const BUSDICE_COLLAB_SESSION: SpecialCollabItem = {
  id: 'busdice-live-session',
  title: 'การคอลแลปพิเศษ : BUSDICE LIVE SESSION',
  subtitle: 'โปรเจกต์การแสดงสดร่วมกันระหว่างวง BUS และวง DICE',
  releasePeriod: 'ธันวาคม 2568',
  channel: 'YouTube: TADA LABELS',
  description:
    'โปรเจกต์ Live Session ส่งท้ายปี พ.ศ. 2568 ที่นำสมาชิกวง BUS และวง DICE มาร่วมร้องเพลงร่วมกันทั้งหมด 4 บทเพลง',
  tracks: [
    {
      date: '15 ธ.ค. 2568',
      title: 'ยิ่งคบยิ่งไม่รัก (Why?)',
      originalArtist: 'DICE',
    },
    {
      date: '19 ธ.ค. 2568',
      title: 'แค่ไหนแค่นั้น (NO MATTER WHAT)',
      originalArtist: 'BUS',
    },
    {
      date: '22 ธ.ค. 2568',
      title: 'แค่น้องชาย (brother zone)',
      originalArtist: 'BUS',
    },
    {
      date: '26 ธ.ค. 2568',
      title: 'อยากแชร์เพลงรักทุกเพลงให้เธอ... y(our) song',
      originalArtist: 'DICE',
    },
  ],
};

// หมวดที่ 7: สมุดภาพ
export const DOCUMENTARY_PHOTOS: DocumentaryPhoto[] = [
  {
    id: 'dice-debut-poster',
    frameNumber: 'ภาพที่ 1',
    title: 'DICE DEBUT POSTER',
    caption:
      'DICE DEBUT POSTER — ภาพทางการสมาชิกทั้ง 10 คน: Alex, Apo, Cheese, Frame, Jay, Jisang, Maddoc, Min, Obo และ Otto',
    src: OFFICIAL_ASSETS.groupShowcase,
    alt: 'DICE DEBUT POSTER ภาพทางการสมาชิกวง DICE ทั้ง 10 คน',
    aspectRatio: '3:4',
    category: 'official',
    categoryLabel: 'ภาพทางการ',
    exif: 'Official Debut Poster',
    location: 'DICE Debut Archive',
    timeOfDay: '19 มี.ค. 2567',
    faceRef: 1,
  },
  {
    id: 'dice-debut-showcase-poster',
    frameNumber: 'ภาพที่ 2',
    title: 'DICE DEBUT SHOWCASE',
    caption:
      'DICE DEBUT SHOWCASE — โปสเตอร์งานเดบิวต์โชว์เคส 19 มีนาคม 2567 ณ SPHERE HALL, 5M EMSPHERE',
    src: OFFICIAL_ASSETS.debutShowcasePoster,
    alt: 'DICE DEBUT SHOWCASE โปสเตอร์งานเดบิวต์โชว์เคส วันที่ 19 มีนาคม 2567 ณ SPHERE HALL, 5M EMSPHERE',
    aspectRatio: '3:4',
    category: 'official',
    categoryLabel: 'ภาพทางการ',
    exif: 'Debut Showcase Poster',
    location: 'SPHERE HALL, EMSPHERE',
    timeOfDay: '19 มี.ค. 2567',
    faceRef: 1,
  },
  {
    id: 'album-possibilities',
    frameNumber: 'ภาพที่ 3',
    title: 'ALBUM POSSIBILITIES',
    caption:
      'ALBUM POSSIBILITIES — ภาพโปรโมตสตูดิโออัลบั้มชุดแรกของวง DICE',
    src: OFFICIAL_ASSETS.possibilitiesPoster,
    alt: 'ALBUM POSSIBILITIES โปสเตอร์อัลบั้มชุดแรกของวง DICE',
    aspectRatio: '4:5',
    category: 'official',
    categoryLabel: 'ภาพทางการ',
    exif: 'Studio Album Poster',
    location: 'DICE Discography Archive',
    timeOfDay: '1 ก.ย. 2568',
    faceRef: 3,
  },
  {
    id: 'dice-logo-debut',
    frameNumber: 'ภาพที่ 4',
    title: 'DICE LOGO DEBUT',
    caption: 'DICE LOGO DEBUT — ตราสัญลักษณ์แรกของวง DICE ในช่วงเปิดตัว',
    src: OFFICIAL_ASSETS.diceLogo,
    alt: 'DICE LOGO DEBUT โลโก้แรกของวง DICE',
    aspectRatio: '1:1',
    category: 'identity',
    categoryLabel: 'อัตลักษณ์วง',
    exif: 'Brand Mark',
    location: 'DICE Official Emblem',
    timeOfDay: 'พ.ศ. 2567',
    faceRef: 1,
  },
  {
    id: 'new-chapter-of-dice',
    frameNumber: 'ภาพที่ 5',
    title: 'New Chapter of “DICE”',
    caption:
      'New Chapter of “DICE” — โลโก้และ Brand Identity โฉมใหม่ของวง DICE ในปี 2569',
    src: OFFICIAL_ASSETS.diceLogoNew,
    alt: 'New Chapter of DICE โลโก้ใหม่ของวง DICE สีขาวบนพื้นสีม่วง',
    aspectRatio: '1:1',
    category: 'identity',
    categoryLabel: 'อัตลักษณ์วง',
    exif: 'Brand Identity 2026',
    location: 'DICE Visual Identity',
    timeOfDay: 'พ.ศ. 2569',
    faceRef: 5,
  },
  {
    id: 'prize-identity',
    frameNumber: 'ภาพที่ 6',
    title: 'PRIZE',
    caption:
      'PRIZE — ตราสัญลักษณ์แฟนคลับอย่างเป็นทางการ (ประกาศ 18 สิงหาคม 2567)',
    src: OFFICIAL_ASSETS.prizeLogo,
    alt: 'PRIZE โลโก้แฟนคลับอย่างเป็นทางการของวง DICE',
    aspectRatio: '1:1',
    category: 'identity',
    categoryLabel: 'อัตลักษณ์วง',
    exif: 'Fandom Mark',
    location: 'DICE Official Fandom',
    timeOfDay: '18 ส.ค. 2567',
    faceRef: 2,
  },
  {
    id: 'diceblue-identity',
    frameNumber: 'ภาพที่ 7',
    title: 'DICEBLUE',
    caption:
      'DICEBLUE — ตราสัญลักษณ์ซับยูนิต DICEBLUE (เจย์, อเล็กซ์, จีซัง, โอโบ, ชีส)',
    src: OFFICIAL_ASSETS.diceBlueLogo,
    alt: 'DICEBLUE โลโก้ซับยูนิต DICEBLUE สีขาวบนพื้นสีน้ำเงิน',
    aspectRatio: '4:5',
    category: 'identity',
    categoryLabel: 'อัตลักษณ์วง',
    exif: 'Sub-unit Identity',
    location: 'DICEBLUE Sub-unit',
    timeOfDay: 'พ.ศ. 2569',
    faceRef: 5,
  },
  {
    id: 'dicered-identity',
    frameNumber: 'ภาพที่ 8',
    title: 'DICERED',
    caption:
      'DICERED — ตราสัญลักษณ์ซับยูนิต DICERED (มิน, อาโป, แมดดอค, อ๊อตโต้, เฟรม)',
    src: OFFICIAL_ASSETS.diceRedLogo,
    alt: 'DICERED โลโก้ซับยูนิต DICERED สีขาวบนพื้นสีแดง',
    aspectRatio: '4:5',
    category: 'identity',
    categoryLabel: 'อัตลักษณ์วง',
    exif: 'Sub-unit Identity',
    location: 'DICERED Sub-unit',
    timeOfDay: 'พ.ศ. 2569',
    faceRef: 5,
  },
  {
    id: 'dice-year-one',
    frameNumber: 'ภาพที่ 9',
    title: 'DICE YEAR ONE: Birthday but with DICE 1ST ANNIVERSARY FANCON',
    caption:
      'DICE YEAR ONE: Birthday but with DICE 1ST ANNIVERSARY FANCON — ณ MGI Hall, Bravo BKK',
    src: OFFICIAL_ASSETS.yearOneFancon,
    alt: 'DICE YEAR ONE: Birthday but with DICE 1ST ANNIVERSARY FANCON',
    aspectRatio: '3:2',
    category: 'concert',
    categoryLabel: 'เวทีคอนเสิร์ต',
    exif: '1st Anniversary Fancon',
    location: 'MGI Hall, Bravo BKK',
    timeOfDay: '19 มี.ค. 2568',
    faceRef: 6,
  },
  {
    id: 'the-mystic-roll',
    frameNumber: 'ภาพที่ 10',
    title:
      'DICE THE FIRST CONCERT : THE MYSTIC ROLL Presented by Gangnam Clinic',
    caption:
      'DICE THE FIRST CONCERT : THE MYSTIC ROLL Presented by Gangnam Clinic — คอนเสิร์ตเดี่ยวเต็มรูปแบบครั้งแรก ณ Thunder Dome',
    src: OFFICIAL_ASSETS.theFirstConcert,
    alt: 'DICE THE FIRST CONCERT : THE MYSTIC ROLL Presented by Gangnam Clinic',
    aspectRatio: '3:2',
    category: 'concert',
    categoryLabel: 'เวทีคอนเสิร์ต',
    exif: '1st Solo Concert',
    location: 'Thunder Dome',
    timeOfDay: '6 ก.ย. 2568',
    faceRef: 6,
  },
  {
    id: 'dice-year-two',
    frameNumber: 'ภาพที่ 11',
    title:
      'DICE YEAR TWO : ใหญ่แล้ว สิเฮ็ดหยังก็ไดซ์ THE 2ND ANNIVERSARY FANCON',
    caption:
      'DICE YEAR TWO : ใหญ่แล้ว สิเฮ็ดหยังก็ไดซ์ THE 2ND ANNIVERSARY FANCON — ณ Thunder Dome',
    src: OFFICIAL_ASSETS.yearTwoFancon,
    alt: 'DICE YEAR TWO : ใหญ่แล้ว สิเฮ็ดหยังก็ไดซ์ THE 2ND ANNIVERSARY FANCON',
    aspectRatio: '3:2',
    category: 'concert',
    categoryLabel: 'เวทีคอนเสิร์ต',
    exif: '2nd Anniversary Fancon',
    location: 'Thunder Dome',
    timeOfDay: '21 มี.ค. 2569',
    faceRef: 6,
  },
  {
    id: 'entertainer-hatyai-plate',
    frameNumber: 'ภาพที่ 12',
    title: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR หาดใหญ่',
    caption:
      'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR หาดใหญ่ — ณ เซ็นทรัล หาดใหญ่',
    src: OFFICIAL_ASSETS.entertainerHatyai,
    alt: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR หาดใหญ่',
    aspectRatio: '3:2',
    category: 'concert',
    categoryLabel: 'เวทีคอนเสิร์ต',
    exif: '1st Thailand Fancon Tour',
    location: 'เซ็นทรัล หาดใหญ่',
    timeOfDay: '22 ส.ค. 2569',
    faceRef: 6,
  },
  {
    id: 'dicecovery-hcmc-plate',
    frameNumber: 'ภาพที่ 13',
    title: 'DICE FANCON : The DICEcovery in Ho Chi Minh City',
    caption:
      'DICE FANCON : The DICEcovery in Ho Chi Minh City — แฟนคอนเสิร์ต ณ นครโฮจิมินห์',
    src: OFFICIAL_ASSETS.dicecoveryHcmc,
    alt: 'DICE FANCON : The DICEcovery in Ho Chi Minh City',
    aspectRatio: '3:2',
    category: 'concert',
    categoryLabel: 'เวทีคอนเสิร์ต',
    exif: 'Asia Fancon Tour',
    location: 'C30 Theatre, Ho Chi Minh City',
    timeOfDay: '29 ส.ค. 2569',
    faceRef: 6,
  },
  {
    id: 'entertainer-phitsanulok-plate',
    frameNumber: 'ภาพที่ 14',
    title: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR พิษณุโลก',
    caption:
      'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR พิษณุโลก — ณ KNECC มหาวิทยาลัยนเรศวร',
    src: OFFICIAL_ASSETS.entertainerPhitsanulok,
    alt: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR พิษณุโลก',
    aspectRatio: '3:2',
    category: 'concert',
    categoryLabel: 'เวทีคอนเสิร์ต',
    exif: '1st Thailand Fancon Tour',
    location: 'KNECC มหาวิทยาลัยนเรศวร พิษณุโลก',
    timeOfDay: '5 ก.ย. 2569',
    faceRef: 6,
  },
  {
    id: 'entertainer-korat-plate',
    frameNumber: 'ภาพที่ 15',
    title: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR โคราช',
    caption:
      'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR โคราช — ณ เซ็นทรัล โคราช',
    src: OFFICIAL_ASSETS.entertainerKorat,
    alt: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR โคราช',
    aspectRatio: '3:2',
    category: 'concert',
    categoryLabel: 'เวทีคอนเสิร์ต',
    exif: '1st Thailand Fancon Tour',
    location: 'เซ็นทรัล โคราช',
    timeOfDay: '12 ก.ย. 2569',
    faceRef: 6,
  },
  {
    id: 'entertainer-cnx-plate',
    frameNumber: 'ภาพที่ 16',
    title: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR เชียงใหม่',
    caption:
      'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR เชียงใหม่ — ณ หอประชุมมหาวิทยาลัยเชียงใหม่',
    src: OFFICIAL_ASSETS.entertainerCnx,
    alt: 'DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR เชียงใหม่',
    aspectRatio: '3:2',
    category: 'concert',
    categoryLabel: 'เวทีคอนเสิร์ต',
    exif: '1st Thailand Fancon Tour',
    location: 'หอประชุมมหาวิทยาลัยเชียงใหม่',
    timeOfDay: '26 ก.ย. 2569',
    faceRef: 6,
  },
  {
    id: 'sonray-showcase-2026-plate',
    frameNumber: 'ภาพที่ 17',
    title: 'SONRAY Showcase 2026',
    caption:
      'SONRAY Showcase 2026 — เวทีโชว์เคสรวมศิลปิน ณ True Icon Hall (ICONSIAM)',
    src: OFFICIAL_ASSETS.sonrayShowcase2026,
    alt: 'SONRAY Showcase 2026',
    aspectRatio: '3:2',
    category: 'concert',
    categoryLabel: 'เวทีคอนเสิร์ต',
    exif: 'Label Showcase',
    location: 'True Icon Hall, ICONSIAM',
    timeOfDay: '8 ต.ค. 2569',
    faceRef: 6,
  },
  {
    id: 'dicecovery-taipei-plate',
    frameNumber: 'ภาพที่ 18',
    title: 'DICE FANCON : The DICEcovery in Taipei',
    caption:
      'DICE FANCON : The DICEcovery in Taipei — แฟนคอนเสิร์ต ณ กรุงไทเป',
    src: OFFICIAL_ASSETS.dicecoveryTaipei,
    alt: 'DICE FANCON : The DICEcovery in Taipei',
    aspectRatio: '3:2',
    category: 'concert',
    categoryLabel: 'เวทีคอนเสิร์ต',
    exif: 'Asia Fancon Tour',
    location: 'HANA SPACE, Taipei',
    timeOfDay: '21 พ.ย. 2569',
    faceRef: 6,
  },
];

export const DOCUMENTARY_CHAPTERS: DocumentaryChapter[] = [
  {
    face: 1,
    thaiNumeral: '1',
    id: 'chapter-1',
    kicker: 'บทที่ 1 · จุดเริ่มต้น',
    title: 'จาก 789 SURVIVAL สู่การเดบิวต์ในชื่อ DICE',
    subtitle:
      'เส้นทางตั้งแต่โปรเจกต์ 789 TRAINEE รายการ 789 SURVIVAL สู่ DICE DEBUT SHOWCASE',
    location: 'พ.ศ. 2565 – 2567',
    photoIds: ['dice-debut-showcase-poster'],
    paragraphs: [
      'เริ่มต้นการเปิดตัวโปรเจกต์ 789 TRAINEE ในเดือนกันยายน ปี 2565 ค่าย SONRAY MUSIC เปิดตัวเด็กฝึกชายชุดแรก (789 TRAINEE) จำนวน 24 คน เพื่อเข้าสู่กระบวนการฝึกฝนทักษะการร้อง การเต้น การแรป และการแสดงอย่างเข้มข้นตามมาตรฐานไอดอล',
      'เริ่มทำการออกอากาศรายการ 789 SURVIVAL ในช่วงเดือนพฤษภาคม – สิงหาคม ปี 2566 รายการออกอากาศทางช่อง one31 (รวม 12 อีพี) โดยแบ่งเด็กฝึกทั้ง 24 คนออกเป็น 3 ยูนิต ได้แก่ 7, 8 และ 9 เพื่อทำภารกิจแข่งขันตามโจทย์ต่าง ๆ ทั้งด้านเพอร์ฟอร์แมนซ์และการทำงานเป็นทีม โดยมีกติกาสำคัญคือผู้ชนะและผู้ที่ได้รับคะแนนโหวตสูงสุดจะได้เดบิวต์เป็นบอยกรุ๊ปวงแรก (จำนวน 7, 8 หรือ 9 คน ขึ้นอยู่กับผลการแข่งขันในรอบสุดท้าย)',
      'บทสรุป 789 SURVIVAL และ 12 คนที่ไม่ได้ไปต่อในรอบแรก ในช่วงเดือนสิงหาคม – พฤศจิกายน ปี 2566 ในรอบไฟนอล (11 สิงหาคม 2566) ผลสรุปได้ผู้ชนะ 12 คน ที่ต่อมาเดบิวต์เป็นวง BUS (Because of you I shine) ในเดือนธันวาคม 2566 ส่วนเด็กฝึกที่เหลืออีก 12 คน ยังคงฝึกซ้อมร่วมกันต่อในฐานะ 789 TRAINEE ภายใต้การดูแลของค่าย ก่อนที่สมาชิกอีก 2 คน จะตัดสินใจยุติบทบาทการเป็นศิลปินฝึกหัดเพื่อไปโฟกัสเส้นทางอื่น ทำให้เหลือสมาชิกที่ฝึกซ้อมร่วมกันอย่างเหนียวแน่นจำนวน 10 คน และในช่วงเดือนกุมภาพันธ์ – มีนาคม ปี 2567 ต้นสังกัดปล่อยทีเซอร์ปริศนาผ่านเกมและคำใบ้บนโซเชียลมีเดีย เพื่อเปิดตัวสมาชิกทั้ง 10 คนทีละคนอย่างเป็นทางการ พร้อมประกาศชื่อวง DICE',
      'เดบิวต์อย่างเป็นทางการ (DICE DEBUT SHOWCASE) ในวันที่ 19 มีนาคม 2567 จัดงานเดบิวต์อย่างยิ่งใหญ่ DICE DEBUT SHOWCASE จัดขึ้นที่ Sphere Hall, ชั้น 5 ศูนย์การค้า Emsphere พร้อมปล่อยซิงเกิลเปิดตัวเพลง "Mona Lisa" ขึ้นแท่นศิลปินบอยกรุ๊ปวงที่ 2 ของค่าย SONRAY MUSIC อย่างเป็นทางการ',
    ],
    marginNote: {
      code: 'ข้อมูลที่ 1',
      label: 'วันเดบิวต์',
      body: '19 มีนาคม 2567 งาน DICE DEBUT SHOWCASE ณ Sphere Hall ชั้น 5 Emsphere พร้อมซิงเกิลเปิดตัว "Mona Lisa"',
    },
  },
  {
    face: 2,
    thaiNumeral: '2',
    id: 'chapter-2',
    kicker: 'บทที่ 2 · ที่มาของชื่อวงและแฟนคลับ',
    title: 'ความหมายและคอนเซปต์ของวง DICE',
    subtitle: 'สัญลักษณ์ของลูกเต๋าและชื่อแฟนคลับอย่างเป็นทางการ PRIZE',
    location: '18 สิงหาคม 2567',
    photoIds: ['dice-logo-debut', 'prize-identity'],
    paragraphs: [
      'ชื่อวง DICE (ลูกเต๋า) สื่อถึงการทอยลูกเต๋าที่เต็มไปด้วยความคาดเดาไม่ได้และความสนุกสนาน สะท้อนตัวตนของสมาชิกทั้ง 10 คนที่มีเอกลักษณ์และสีสันแตกต่างกัน แต่เมื่อรวมตัวกันแล้วจะสร้างความเป็นไปได้ใหม่ ๆ ทางดนตรีและเพอร์ฟอร์แมนซ์อย่างไร้ขีดจำกัด',
      'PRIZE (รางวัล): ชื่อแฟนคลับอย่างเป็นทางการของวง ซึ่งสอดคล้องกับชื่อวง DICE ตรงที่ เมื่อทอยลูกเต๋า (DICE) แล้ว ผลลัพธ์ที่ออกมาคือรางวัล (PRIZE) เปรียบเสมือนแฟนคลับทุกคนที่เป็นรางวัลอันล้ำค่าที่สุดของสมาชิกวง DICE (ประกาศชื่ออย่างเป็นทางการเมื่อวันที่ 18 สิงหาคม พ.ศ. 2567)',
    ],
    marginNote: {
      code: 'ข้อมูลที่ 2',
      label: 'ชื่อแฟนคลับ',
      body: 'PRIZE (รางวัล) ประกาศชื่ออย่างเป็นทางการเมื่อวันที่ 18 สิงหาคม 2567',
    },
  },
  {
    face: 3,
    thaiNumeral: '3',
    id: 'chapter-3',
    kicker: 'บทที่ 3 · ผลงานเพลงและอัลบั้มแรก',
    title: 'ซิงเกิลตลอดปี 2567–2568 และอัลบั้ม POSSIBILITIES',
    subtitle: 'ลำดับการปล่อยเพลงต่อเนื่องจนถึงสตูดิโออัลบั้มชุดแรก',
    location: 'พ.ศ. 2567 – 2568',
    photoIds: ['album-possibilities'],
    paragraphs: [
      'ในปี 2567 หลังเพลง "Mona Lisa" วงได้ปล่อยซิงเกิลต่อเนื่อง ได้แก่ "โคตรชอบเลยอ่ะ (Hey! I Like You)", "Trap U", "YES MAN" และ "พูดไม่ฟัง (Comeback No Comeback)"',
      'ในปี 2568 มีผลงานเพลง "BANG!", "ยิ่งคบยิ่งไม่รัก (Why?)", "y(our) song" และ "BILLIONAIRE" ก่อนจะวางจำหน่ายสตูดิโออัลบั้มชุดแรกชื่อว่า POSSIBILITIES เมื่อวันที่ 1 กันยายน พ.ศ. 2568',
    ],
    marginNote: {
      code: 'ข้อมูลที่ 3',
      label: 'อัลบั้มเต็มชุดแรก',
      body: 'POSSIBILITIES เผยแพร่เมื่อวันที่ 1 กันยายน 2568 (ดูรายละเอียดแยกในหมวดที่ 5)',
    },
  },
  {
    face: 4,
    thaiNumeral: '4',
    id: 'chapter-4',
    kicker: 'บทที่ 4 · ทำเนียบสมาชิก',
    title: 'ทำเนียบสมาชิกวง DICE ทั้ง 10 คน',
    subtitle: 'รายนามสมาชิกทั้ง 10 คน ยูนิต DICEBLUE และ DICERED พร้อมข้อมูลพื้นฐาน',
    location: 'พ.ศ. 2567 – 2569',
    paragraphs: [],
    marginNote: {
      code: 'ข้อมูลที่ 4',
      label: 'สมาชิก 10 คน',
      body: 'สมาชิกทั้ง 10 คน แบ่งเป็น 2 ยูนิต ได้แก่ DICEBLUE (5 คน) และ DICERED (5 คน)',
    },
  },
  {
    face: 5,
    thaiNumeral: '5',
    id: 'chapter-5',
    kicker: 'บทที่ 5 · บทใหม่ปี 2569',
    title:
      'ในปี 2569 วง DICE ก้าวเข้าสู่บทใหม่ด้วยการปรับโฉม Brand Identity และโลโก้ใหม่ พร้อมแตกยูนิตย่อย 2 ยูนิต และเดินสายจัดงานแฟนคอนเสิร์ตและโชว์เคสต่อเนื่อง',
    subtitle:
      'การรีแบรนด์โดย -iSM Branded Entertainment Agency, ยูนิต DICEBLUE กับ DICERED และ Busking Tour ทั่วไทย',
    location: 'พ.ศ. 2569',
    photoIds: ['new-chapter-of-dice', 'diceblue-identity', 'dicered-identity'],
    paragraphs: [
      'ในปี 2569 วง DICE ก้าวเข้าสู่บทใหม่ด้วยการปรับโฉม Brand Identity และโลโก้ใหม่ พร้อมแตกยูนิตย่อย 2 ยูนิต และเดินสายจัดงานแฟนคอนเสิร์ตและโชว์เคสต่อเนื่อง การปรับโฉม Brand Identity และโลโก้ใหม่ (Rebranding) สะท้อนการเติบโตของวง ทั้งในด้านดนตรี Performance และอัตลักษณ์ที่ชัดเจนยิ่งขึ้นของสมาชิกทั้ง 10 คน ออกแบบโดย -iSM Branded Entertainment Agency ภายใต้แนวคิดที่หยิบยก “ลูกเต๋า” ซึ่งเป็นสัญลักษณ์ของชื่อวง มาเป็นแรงบันดาลใจหลักในการออกแบบ',
      'โลโก้ใหม่ถูกพัฒนาจากรูปทรงสามมิติของลูกเต๋า คลี่ออกมาเป็นโครงสร้าง Grid System ที่มีสัดส่วนสมมาตร เรียบง่าย และชัดเจน ก่อรูปเป็นตัวอักษรคำว่า ‘DICE’ ที่มีความลงตัวในทุกมิติ พร้อมซ่อนลูกเล่นรูปทรงของลูกเต๋าไว้ภายในพื้นที่ว่าง (Negative Space) ของตัวอักษร ‘C’ เพื่อสร้างภาพจำอันเป็นเอกลักษณ์ (Iconic Signature) ของวงอย่างแท้จริง นอกจากนี้ เส้นสายของโลโก้ยังถูกออกแบบให้มีทิศทางเฉียงขึ้นบริเวณตัวอักษร ‘I’ และ ‘E’ ซึ่งได้รับแรงบันดาลใจจากจังหวะและแรงส่งของการทอยลูกเต๋าไปข้างหน้า สะท้อนถึงพลัง ความมุ่งมั่น และการเติบโตอย่างไม่หยุดยั้งของ DICE ทั้งในวันนี้และอนาคต',
      'DICEBLUE — The Calm Shades of DICE (เจย์, อเล็กซ์, จีซัง, โอโบ, ชีส): แนวคิดในการออกแบบเริ่มต้นจากการบอกเล่าถึงตัวตนว่าเปรียบเสมือนกับ “เปลวไฟสีน้ำเงิน” หรือ “BLUE FLAME” ซึ่งถือเป็นส่วนของเปลวไฟที่อุณหภูมิสูงร้อนแรง แต่กลับแฝงด้วยความนิ่งน่าค้นหา จึงเป็นที่มาของ CORE IDEA ในโลโก้นี้ โดยนำรูปทรงของเปลวไฟมาผ่านกระบวนการ DISTORTION เปลี่ยนเส้นสายที่อ่อนไหวให้กลายเป็นโครงสร้าง GRID SYSTEM สำหรับขึ้น TYPO จนเกิดเป็นโลโก้ “DICEBLUE” ที่คมชัดทรงพลัง แต่ยังแอบซ่อนความพลิ้วไหวเหมือนกับเปลวไฟที่ร้อนแรง พร้อมซิงเกิลของยูนิต ได้แก่ "ลองกอด (smoke)" และ "รอ SIS (TER)"',
      'DICERED — The Energetic Shades of DICE (มิน, อาโป, แมดดอค, อ๊อตโต้, เฟรม): แนวคิดในการออกแบบเริ่มต้นจากการบอกเล่าถึงตัวตนว่าเปรียบเสมือนกับ “HEARTBEAT PULSE” หรือ “เส้นชีพจร” ซึ่งสะท้อนจังหวะหัวใจที่พุ่งพล่านจากพลังงาน ADRENALINE ที่สูบฉีดอย่างไร้ขีดจำกัด จึงเป็นที่มาของ CORE IDEA ในโลโก้นี้ โดยหยิบตารางมอนิเตอร์วัดชีพจรมาผ่านกระบวนการ DISTORTION ปรับองศาเส้นสายเพื่อให้คล้ายไดนามิกการเคลื่อนไหวของชีพจรให้กลายเป็น GRID SYSTEM สำหรับขึ้น TYPO จนเกิดเป็นโลโก้ “DICERED” ที่ดูโฉบเฉี่ยวพุ่งทะยาน เหมือนกับหัวใจที่เต้นพุ่งพล่านไม่หยุดนิ่ง พร้อมซิงเกิลของยูนิต ได้แก่ "ล็อกเป้า (LOCK PAO)" และ "สอนที (Teach Me)"',
      'ด้านผลงานเพลงเต็มวงปี 2569 ได้ปล่อยซิงเกิล "SWIPE UP" (14 ม.ค.), "แค่อกยังไม่เท่าไหล่ (Not That Bad)" (25 ก.พ.), "SEASON" (24 มี.ค.) และ "โซ๊ะ เดิ้น (SO DERN)" (1 เม.ย.) ควบคู่กับกิจกรรม DICE Busking Tour ทั่วไทย 15 จังหวัด (16 พฤษภาคม – 16 มิถุนายน 2569) ที่เดินสายเปิดการแสดงสดตามศูนย์การค้าและแลนด์มาร์กสำคัญในจังหวัดต่าง ๆ ทั่วทุกภูมิภาคของประเทศไทย เปิดโอกาสให้แฟน ๆ ต่างจังหวัดได้สัมผัสพลังการแสดงสด ทั้งเพลงฮิตของวง ซิงเกิลใหม่ และโชว์พิเศษจาก 2 ยูนิตย่อย แบบใกล้ชิดและเป็นกันเอง ก่อนเข้าสู่ช่วงแฟนคอนเสิร์ตเต็มรูปแบบ',
    ],
    marginNote: {
      code: 'ข้อมูลที่ 5',
      label: 'Rebrand & 2 ยูนิตย่อย',
      body: 'โลโก้ใหม่โดย -iSM Branded Entertainment Agency พร้อม DICEBLUE (BLUE FLAME) และ DICERED (HEARTBEAT PULSE)',
    },
  },
  {
    face: 6,
    thaiNumeral: '6',
    id: 'chapter-6',
    kicker: 'บทที่ 6 · เวทีการแสดง',
    title: 'The Mystic Roll และเวทีแสดงสดทั้งในและต่างประเทศ',
    subtitle:
      'ภาพและบันทึกเวทีคอนเสิร์ต แฟนคอนทัวร์ 4 ภาค คอนเสิร์ตอัลบั้ม และโชว์เคสทั้งหมดของวง DICE',
    location: 'พ.ศ. 2568 – 2569',
    photoIds: [
      'dice-year-one',
      'the-mystic-roll',
      'dice-year-two',
      'entertainer-hatyai-plate',
      'entertainer-phitsanulok-plate',
      'entertainer-korat-plate',
      'entertainer-cnx-plate',
      'dicecovery-hcmc-plate',
      'sonray-showcase-2026-plate',
      'dicecovery-taipei-plate',
    ],
    paragraphs: [
      'คอนเสิร์ตและแฟนคอนในประเทศไทยเริ่มต้นจากงานครบรอบ 1 ปี "DICE YEAR ONE: Birthday but with DICE 1ST ANNIVERSARY FANCON" ณ MGI Hall, Bravo BKK (19 มี.ค. 2568)',
      'คอนเสิร์ตเดี่ยวเต็มรูปแบบครั้งแรก "DICE THE FIRST CONCERT : THE MYSTIC ROLL Presented by Gangnam Clinic" ณ Thunder Dome เมืองทองธานี (6 ก.ย. 2568)',
      'และงานครบรอบ 2 ปี "DICE YEAR TWO : ใหญ่แล้ว สิเฮ็ดหยังก็ไดซ์ THE 2ND ANNIVERSARY FANCON" ณ Thunder Dome (21 มี.ค. 2569)',
      'ตลอดปี 2569 หลังเสร็จสิ้นกิจกรรม DICE Busking Tour ทั่วไทย 15 จังหวัด ระหว่างวันที่ 16 พฤษภาคม – 16 มิถุนายน 2569 วงได้เดินสายจัดทัวร์แฟนคอนเสิร์ตทั่วประเทศครั้งแรก "DICE THE ENTERTAINER : THE 1st THAILAND FANCON TOUR" ใน 4 ภาค 4 จังหวัด ได้แก่\nหาดใหญ่ (22 สิงหาคม 2569 ณ เซ็นทรัล หาดใหญ่)\nพิษณุโลก (5 กันยายน 2569 ณ ศูนย์แสดงนิทรรศการและการจัดประชุมนานาชาติสมเด็จพระนเรศวรมหาราช (KNECC))\nโคราช (12 กันยายน 2569 ณ เซ็นทรัล โคราช)\nและเชียงใหม่ (26 กันยายน 2569 ณ หอประชุมมหาวิทยาลัยเชียงใหม่)',
      'ต่อเนื่องด้วยเวที "SONRAY Showcase 2026" เมื่อวันที่ 8 ตุลาคม 2569 จัดขึ้นที่ ICONSIAM Hall ชั้น 7 ไอคอนสยาม กรุงเทพมหานคร',
      'คอนเสิร์ต "DICE ALBUM CONCERT by CAT ALBUM" เมื่อวันที่ 24 ตุลาคม 2569 ณ IDEA LIVE, โครงการ BRAVO BKK เพื่อถ่ายทอดเพลงในอัลบั้มผ่านเพอร์ฟอร์แมนซ์เต็มรูปแบบร่วมกับแฟนคลับ',
      'รวมถึงทัวร์แฟนคอนเสิร์ตต่างประเทศ\n"DICE FANCON : The DICEcovery in Ho Chi Minh City" (29 สิงหาคม 2569)\nและ "DICE FANCON : The DICEcovery in Taipei" (21 พฤศจิกายน 2569)',
    ],
    marginNote: {
      code: 'ข้อมูลที่ 6',
      label: 'คอนเสิร์ตและแฟนคอน',
      body: 'รวบรวมรายชื่อคอนเสิร์ตทั้งหมด 11 รายการไว้ในหมวดที่ 6 ด้านล่าง',
    },
  },
];

export const SONG_MEANINGS: SongMeaningItem[] = [
  {
    index: '01',
    title: 'Mona Lisa',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2024',
    date: '19 มี.ค. 2567',
    genreOrType: 'Debut Single · Nu-Disco Pop Dance',
    paragraphs: [
      '“Mona Lisa” ซิงเกิลเดบิวต์แรกของ DICE คือการทอยลูกเต๋าครั้งแรกที่จะพร้อมออกเดินทางไปข้างหน้า โดยตัวเพลงได้รับแรงบันดาลใจมาจาก Mona Lisa (โมนาลิซา) ภาพวาดจิตรกรรมก้องโลกของเลโอนาร์โด ดาวินชี บอกเล่าเรื่องราวมุมมองความรักที่ยากเกินเอื้อมของชายผู้หนึ่งที่มีต่อหญิงสาวผู้มีเสน่ห์ดั่งมนต์สะกดที่ใครหลายคนอยากครอบครองเธอ ซึ่งตัวเพลงมาพร้อมท่อนเพลงติดหูกับคำว่า “Oh ma ma Mona Lisa” ด้วยสไตล์แนวเพลง Nu-Disco Pop Dance ที่ผสมผสานเครื่องดนตรี Classic อย่างลงตัว',
      'โดยได้ ‘HYE, ฮาย-ธันวา เกตุสุวรรณ’ โปรดิวเซอร์มือทองแห่งวงการ T-Pop มาทำเพลงให้ รวมถึงได้ ‘TORO, ชยพัทธ์ ทองศรี’ มาร่วมแต่งและเขียนเนื้อที่ทำให้เพลงนี้สมบูรณ์แบบมากยิ่งขึ้น และไลน์เต้นที่ได้นักออกแบบท่าเต้นชาวญี่ปุ่นอย่าง ‘KANU’ ที่เคยออกแบบท่าเต้นให้กับ NCT มาร่วมเสริมทัพ ทำให้ท่าเต้นเพลง Mona Lisa เป็นเอกลักษณ์เฉพาะตัว',
    ],
    reference: 'FB : BrandThink',
    photos: [
      { src: '/assets/aistudio/MIN_6a8944f1.png', alt: 'MIN - Mona Lisa' },
      { src: '/assets/aistudio/ALEX_47ed7159.png', alt: 'ALEX - Mona Lisa' },
      { src: '/assets/aistudio/JAY_e5dcc726.png', alt: 'JAY - Mona Lisa' },
      { src: '/assets/aistudio/APO_7ea5e976.png', alt: 'APO - Mona Lisa' },
      { src: '/assets/aistudio/JISANG_a066692e.png', alt: 'JISANG - Mona Lisa' },
      { src: '/assets/aistudio/OBO_0e1036c2.png', alt: 'OBO - Mona Lisa' },
      { src: '/assets/aistudio/CHEESE_78fd5ea5.png', alt: 'CHEESE - Mona Lisa' },
      { src: '/assets/aistudio/MADDOC_1dfb81b7.png', alt: 'MADDOC - Mona Lisa' },
      { src: '/assets/aistudio/OTTO_b37eaa80.png', alt: 'OTTO - Mona Lisa' },
      { src: '/assets/aistudio/FRAME_77d21d59.png', alt: 'FRAME - Mona Lisa' },
    ],
  },
  {
    index: '02',
    title: 'โคตรชอบเลยอ่ะ (Hey! I Like You)',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2024',
    date: '26 มิ.ย. 2567',
    genreOrType: 'Digital Single · Electronic Pop',
    paragraphs: [
      'เพลง “โคตรชอบเลยอ่ะ (Hey! I Like You)” บอกเล่าเรื่องราวความรักในมุมมองของคนที่เกิดอาการคลั่งรักจากการชอบใครสักคน และอยากจะบอกให้คนนั้นรู้ ถูกตีความออกมาในแบบฉบับของเด็กยุคใหม่ และถ่ายทอดออกมาในคาแร็กเตอร์ของวง DICE โดยแนวเพลงมาในสไตล์ Electronic Pop ที่มีทำนองเมโลดี้ติดหู รวมถึงท่อนทำนองดนตรีที่สนุกหูไปพร้อมกัน โดยได้โปรดิวเซอร์อย่าง “สุขุม อิ่มเอิบสิน (Mek Machina)” เข้ามาร่วมทำดนตรีและควบคุมการผลิต ร่วมกับ “IAMOLV” นักแต่งเพลงชาวอังกฤษ (London, UK) ผู้อยู่เบื้องหลังเพลงฮิต Billboard และ iTunes ชาร์ต และ “ชยพัทธ์ ทองศรี (TORO)” ที่มาร่วมแต่งเมโลดี้และคำร้อง',
      'ท่าเต้นได้ Choreographer จากทีม ONAIR ACADEMY BY JIN CORPORATION โดยสไตล์ท่าเต้นเป็นแนว Electronic / Pop ผสมผสานท่าเต้น Performance ที่มีความขี้เล่นและซุกซนในแบบฉบับของ DICE ส่วน Music Video ได้ผู้กำกับ “DIRECTORNET” มากำกับ โดยตีความเพลงผ่านเรื่องราวที่ถูกเล่าใน Charisma Academy สถาบันที่ DICE ทุกคนเข้ามาเรียนและเทรนในคลาสต่างๆ ด้วยกัน เพื่อบริหารเสน่ห์ เสริมทักษะและความมั่นใจในแบบของตัวเอง ให้พร้อมสำหรับการเผชิญหน้ากับคนที่ชอบ',
    ],
    reference: 'https://atime.live/hotwave/news/8400',
    photoAspect: '4/5',
    groupPhoto: {
      src: '/assets/aistudio/All_4ea7e7f9.jpg',
      alt: 'DICE - โคตรชอบเลยอ่ะ (Hey! I Like You)',
    },
    photos: [
      {
        src: '/assets/aistudio/Min_7ce4b249.jpg',
        alt: 'MIN - โคตรชอบเลยอ่ะ (Hey! I Like You)',
      },
      {
        src: '/assets/aistudio/Alex_e94332ab.jpg',
        alt: 'ALEX - โคตรชอบเลยอ่ะ (Hey! I Like You)',
      },
      {
        src: '/assets/aistudio/Jay_f829eee8.jpg',
        alt: 'JAY - โคตรชอบเลยอ่ะ (Hey! I Like You)',
      },
      {
        src: '/assets/aistudio/Apo_be859669.jpg',
        alt: 'APO - โคตรชอบเลยอ่ะ (Hey! I Like You)',
      },
      {
        src: '/assets/aistudio/Jisang_302253e1.jpg',
        alt: 'JISANG - โคตรชอบเลยอ่ะ (Hey! I Like You)',
      },
      {
        src: '/assets/aistudio/Obo_2d2f64be.jpg',
        alt: 'OBO - โคตรชอบเลยอ่ะ (Hey! I Like You)',
      },
      {
        src: '/assets/aistudio/Cheese_b6705837.jpg',
        alt: 'CHEESE - โคตรชอบเลยอ่ะ (Hey! I Like You)',
      },
      {
        src: '/assets/aistudio/Maddoc_858f1f26.jpg',
        alt: 'MADDOC - โคตรชอบเลยอ่ะ (Hey! I Like You)',
      },
      {
        src: '/assets/aistudio/Otto_6cfa96ff.jpg',
        alt: 'OTTO - โคตรชอบเลยอ่ะ (Hey! I Like You)',
      },
      {
        src: '/assets/aistudio/Frame_1a3e6e31.jpg',
        alt: 'FRAME - โคตรชอบเลยอ่ะ (Hey! I Like You)',
      },
    ],
  },
  {
    index: '03',
    title: 'Trap U',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2024',
    date: '28 ส.ค. 2567',
    genreOrType: 'Digital Single · Pop Hip-Hop Trap / Orchestra',
    paragraphs: [
      'DICE กับ Single “TRAP U” กลับมาพร้อมภาพลักษณ์ที่โตขึ้นกับเรื่องราวการตกหลุมรักในมุมมองใหม่ ที่ไม่ใช่แค่การบอกรักคนที่ชอบเท่านั้น แต่มีเล่ห์เหลี่ยมในสไตล์ DICE ที่ใช้ทั้งเล่ห์กลและกับดักเสน่ห์ต่างๆ ให้ใครคนนั้นต้องติดกับและตกหลุมรัก เพลงนี้ถูกนำเสนอในสไตล์ POP HIP-HOP TRAP ผสมผสานแนวดนตรี Orchestra รวมถึงท่อน DANCE BREAK ที่ใช้เมโลดี้เพลงคลาสสิกและเครื่องดนตรี Orchestra เข้ามาผสมผสาน',
      'เพลงนี้ได้โปรดิวเซอร์อย่าง ‘แจ๊ป วีรณัฐ ทิพยมณฑล’ จากวง The Richman Toy และ PHAT55 เข้ามาร่วมโปรดิวซ์ ทำดนตรี และควบคุมการผลิต ท่าเต้นได้ ‘shuri’ (ชูริ) นักออกแบบโคโรกราฟชาวญี่ปุ่นที่เคยออกแบบท่าเต้นให้กับศิลปิน K-POP อย่าง TAEMIN และ BADVILLAIN มาออกแบบท่าเต้นในสไตล์ Free Style HIP HOP ส่วน Music Video ได้ผู้กำกับ ‘จีน ปราชญ์ โรจนสินวิไล’ มาตีความผ่านกับดัก ‘Identities’ ของ DICE ผสมผสานงานภาพแบบ Pop และ Cinematic',
    ],
    reference: 'https://atime.live (“TRAP U” Single ลำดับที่ 3 จาก “DICE”)',
    photoAspect: '5/7',
    groupPhoto: {
      src: '/assets/aistudio/All_99ed072e.jpg',
      alt: 'DICE - Trap U',
    },
    photos: [
      { src: '/assets/aistudio/Min_b81f35c3.jpg', alt: 'MIN - Trap U' },
      { src: '/assets/aistudio/Alex_6a7afd29.jpg', alt: 'ALEX - Trap U' },
      { src: '/assets/aistudio/Jay_d5206153.jpg', alt: 'JAY - Trap U' },
      { src: '/assets/aistudio/Apo_1a0ed9e1.jpg', alt: 'APO - Trap U' },
      { src: '/assets/aistudio/Jisang_070d480d.jpg', alt: 'JISANG - Trap U' },
      { src: '/assets/aistudio/Obo_b462736a.jpg', alt: 'OBO - Trap U' },
      { src: '/assets/aistudio/Cheese_25fb11c0.jpg', alt: 'CHEESE - Trap U' },
      { src: '/assets/aistudio/Maddoc_d204378e.jpg', alt: 'MADDOC - Trap U' },
      { src: '/assets/aistudio/Otto_57724984.jpg', alt: 'OTTO - Trap U' },
      { src: '/assets/aistudio/Frame_f69eac1f.jpg', alt: 'FRAME - Trap U' },
    ],
  },
  {
    index: '04',
    title: 'YES MAN',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2024',
    date: '12 ต.ค. 2567',
    genreOrType: 'Digital Single · Pop / Boom Bap / Old School Hip-Hop',
    paragraphs: [
      '“YES MAN” Single ลำดับที่ 4 จาก DICE กับสมาชิกทั้ง 10 คน (MIN, ALEX, JAY, APO, JISANG, OBO, CHEESE, MADDOC, OTTO, FRAME) บอกเล่าเรื่องราวของอาการคนคลั่งรักที่พร้อมจะเป็นคนทำทุกอย่างให้กับคนที่รักโดยไม่ปฏิเสธ และจะเป็นคนที่ Say “Yes” ให้กับเธอในทุกๆ เรื่อง แนวเพลงมาในสไตล์ Pop ที่มีจังหวะแบบ Boom Bap / Old School Hip-Hop โดยได้โปรดิวเซอร์ “โฟร์-ประทีป สิริอิสสระนันท์” และ “แต๊บ-ธนพล มหธร (Tabeazy)” ร่วมกับโปรดิวเซอร์ร่วม Doimountain นักแต่งเนื้อร้องทำนอง Okomo P และ Alexander Thomas Sypsomos และได้ SMEW มาแต่งเนื้อแร็ป',
      'ท่าเต้นได้ทีม ONAIR ACADEMY BY JIN CORPORATION ในแนว Trendy Pop ผสม Hip-Hop ที่เน้นความน่ารักและท่าท่อนฮุคที่เต้นตามได้ง่าย ส่วน Music Video ได้ผู้กำกับ “สอง-ศาศวัต เลิศฤทธิ์” นำแรงบันดาลใจจากภาพยนตร์ “Romeo + Juliet (1996)” ของ Baz Luhrmann มาปรับให้เข้ากับยุคปัจจุบัน โดยมี “วิว-เบญญาภา จีนประสม” นักแสดงหญิงจาก GMMTV มาร่วมแสดงเป็นนางเอกเอ็มวีคนแรกของวง',
    ],
    reference: 'https://www.workpointtoday.com/dice-yes-man-744255-2',
    photoAspect: '5/7',
    groupPhoto: {
      src: '/assets/aistudio/All_1f2cb324.jpg',
      alt: 'DICE - YES MAN',
    },
    photos: [
      { src: '/assets/aistudio/Min_7c0d02af.jpg', alt: 'MIN - YES MAN' },
      { src: '/assets/aistudio/Alex_67e1d75a.jpg', alt: 'ALEX - YES MAN' },
      { src: '/assets/aistudio/Jay_e20b8877.jpg', alt: 'JAY - YES MAN' },
      { src: '/assets/aistudio/Apo_8afbfeac.jpg', alt: 'APO - YES MAN' },
      { src: '/assets/aistudio/Jisang_bdbf4f15.jpg', alt: 'JISANG - YES MAN' },
      { src: '/assets/aistudio/Obo_45ce43c2.jpg', alt: 'OBO - YES MAN' },
      { src: '/assets/aistudio/Cheese_74006a84.jpg', alt: 'CHEESE - YES MAN' },
      { src: '/assets/aistudio/Maddoc_24d65e83.jpg', alt: 'MADDOC - YES MAN' },
      { src: '/assets/aistudio/Otto_02bf114d.jpg', alt: 'OTTO - YES MAN' },
      { src: '/assets/aistudio/Frame_17351048.jpg', alt: 'FRAME - YES MAN' },
    ],
  },
  {
    index: '05',
    title: 'พูดไม่ฟัง (Comeback No Comeback)',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2024',
    date: '23 พ.ย. 2567',
    genreOrType: 'Digital Single · Pop R&B 90s',
    paragraphs: [
      '“พูดไม่ฟัง (Comeback No Comeback)” เพลงช้าครั้งแรกของ DICE โปรดิวซ์โดย ‘แจ๊ป วีรณัฐ ทิพยมณฑล’ จากวง The Richman Toy และ PHAT55 เล่าเรื่องราวของคนที่เคยผ่านความเจ็บปวดในอดีต เมื่อคนรักเก่ากลับมาขอคืนดี คำตอบจึงชัดเจนและหนักแน่นว่าไม่มีวันเดินกลับไป ตัวเพลงมาในแนว Pop R&B กลิ่นอายยุค 90 ที่มีการร้องประสานกันของสมาชิกทั้ง 10 คน',
      'Concept ท่าเต้นเป็นแบบ Mixed Style Dance ผสม R&B โดยทีม THE KHOREO ร่วมกับสมาชิกวง MIN, OTTO และ JAY เข้ามามีส่วนร่วมในการออกแบบท่าเต้น ส่วน Music Video มาใน Concept ‘Heartless’ กำกับโดย “เอส ปฏิพล ทีฆายุวัฒน์” เล่าเรื่องผ่านแล็บวิทยาศาสตร์แบบ Futuristic ที่สมาชิกเข้ามาลบความทรงจำที่เจ็บปวด โดยมี ‘เจน’ รมิดา จีรนรภัทร (Janeeyeh) ร่วมแสดงในบทนักวิทยาศาสตร์คนรักของ JAY',
    ],
    reference: 'https://atime.live/hotwave/news/9951',
    photoAspect: '5/7',
    groupPhoto: {
      src: '/assets/aistudio/All_4f8d8763.jpg',
      alt: 'DICE - พูดไม่ฟัง (Comeback No Comeback)',
    },
    photos: [
      {
        src: '/assets/aistudio/Min_50992bed.jpg',
        alt: 'MIN - พูดไม่ฟัง (Comeback No Comeback)',
      },
      {
        src: '/assets/aistudio/Alex_e72309c7.jpg',
        alt: 'ALEX - พูดไม่ฟัง (Comeback No Comeback)',
      },
      {
        src: '/assets/aistudio/Jay_8397d88f.jpg',
        alt: 'JAY - พูดไม่ฟัง (Comeback No Comeback)',
      },
      {
        src: '/assets/aistudio/Apo_0850e34f.jpg',
        alt: 'APO - พูดไม่ฟัง (Comeback No Comeback)',
      },
      {
        src: '/assets/aistudio/Jisang_42a9d0ed.jpg',
        alt: 'JISANG - พูดไม่ฟัง (Comeback No Comeback)',
      },
      {
        src: '/assets/aistudio/Obo_6f436533.jpg',
        alt: 'OBO - พูดไม่ฟัง (Comeback No Comeback)',
      },
      {
        src: '/assets/aistudio/Cheese_7f7bf33b.jpg',
        alt: 'CHEESE - พูดไม่ฟัง (Comeback No Comeback)',
      },
      {
        src: '/assets/aistudio/Maddoc_a681ae79.jpg',
        alt: 'MADDOC - พูดไม่ฟัง (Comeback No Comeback)',
      },
      {
        src: '/assets/aistudio/Otto_faa97e92.jpg',
        alt: 'OTTO - พูดไม่ฟัง (Comeback No Comeback)',
      },
      {
        src: '/assets/aistudio/Frame_8ab138f0.jpg',
        alt: 'FRAME - พูดไม่ฟัง (Comeback No Comeback)',
      },
    ],
  },
  {
    index: '06',
    title: 'BANG!',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2025',
    date: '17 มี.ค. 2568',
    genreOrType: 'Digital Single · Old-School Hip-Hop / Dancehall',
    paragraphs: [
      '“BANG!” โปรดิวซ์โดย HYE (ฮาย Paper Planes) ที่กลับมาร่วมงานกับ DICE อีกครั้งหลังเพลงเดบิวต์ “Mona Lisa” มาพร้อม Concept ‘กระสุนความรัก’ ที่แม้จะสร้าง ‘ความเจ็บชั้นยอด’ แต่ก็เป็นสิ่งที่โหยหาอยู่เสมอ เนื้อหาพูดถึงความรักที่เต็มไปด้วยอารมณ์สุดขั้วในจังหวะ Old-School Hip-Hop',
      'ท่าเต้นออกแบบโดยทีม ‘D Maniac’ ใน Concept ‘Army’ โดยใช้พื้นฐาน Hip-Hop ผสม Dancehall และมีท่า ‘ปืน’ เป็นท่ามือซิกเนเจอร์ของเพลง ส่วน Music Video กำกับโดย ‘DIRECTOR NET’ ภายใต้ Concept ‘Mad Love’ เล่าเรื่องการหลบหนีและต่อต้านการถูกขับไล่ออกจากเมืองของสมาชิกทั้ง 10 คน',
    ],
    reference: 'https://mellowpop.mcot.net/article/4448/4448',
    photoAspect: '5/7',
    groupPhoto: {
      src: '/assets/aistudio/All_7b5ce80a.jpg',
      alt: 'DICE - BANG!',
      aspect: '1/1',
    },
    photos: [
      { src: '/assets/aistudio/Min_81d976a8.jpg', alt: 'MIN - BANG!' },
      { src: '/assets/aistudio/Alex_57460451.jpg', alt: 'ALEX - BANG!' },
      { src: '/assets/aistudio/Jay_85dbe595.jpg', alt: 'JAY - BANG!' },
      { src: '/assets/aistudio/Apo_3afeb50a.jpg', alt: 'APO - BANG!' },
      { src: '/assets/aistudio/Jisang_10a576db.jpg', alt: 'JISANG - BANG!' },
      { src: '/assets/aistudio/Obo_5cefbb08.jpg', alt: 'OBO - BANG!' },
      { src: '/assets/aistudio/Cheese_e444b96e.jpg', alt: 'CHEESE - BANG!' },
      { src: '/assets/aistudio/Maddoc_3733dc15.jpg', alt: 'MADDOC - BANG!' },
      { src: '/assets/aistudio/Otto_4e025b56.jpg', alt: 'OTTO - BANG!' },
      { src: '/assets/aistudio/Frame_95d36c06.jpg', alt: 'FRAME - BANG!' },
    ],
  },
  {
    index: '07',
    title: 'ยิ่งคบยิ่งไม่รัก (Why?)',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2025',
    date: '30 เม.ย. 2568',
    genreOrType: 'Digital Single · Pop R&B 90s',
    paragraphs: [
      'ในซิงเกิลนี้ DICE ได้ร่วมงานกับ “นต” Getsunova เป็นครั้งแรกในบทบาทโปรดิวเซอร์ ถ่ายทอดเรื่องราวของความสัมพันธ์ที่เคยสวยงาม เต็มไปด้วยความหวัง แต่เมื่อเวลาผ่านไปความรักค่อยๆ จางหาย แม้ทั้งคู่ยังคงอยู่ข้างกัน แต่ยิ่งอยู่กลับยิ่งไม่รู้จักกันมากกว่าตอนยังไม่รู้จักกันเลย ด้วยแนวเพลง Pop R&B กลิ่นอายยุค 90s และเสียง Synth Lead ที่ขับเคลื่อนอารมณ์เพลง',
      'ท่าเต้นออกแบบโดย ‘โซฟี่ อินทรคูสิน’ (stothesophie) โดยนำแรงบันดาลใจจากบอยแบนด์ยุค 90s และ 2000s เน้นการใช้มือสื่อความหมายของเนื้อร้อง ส่วน MV กำกับโดย ‘กิ๊ม ธนรัมร์ เปรมบุญ’ ถ่ายทอดเรื่องราวความรักในวัยเรียนสไตล์ Coming of Age นำแสดงโดย จีซัง สมาชิกวง DICE ร่วมกับ ‘แป้งจี่’',
    ],
    reference: 'https://www.komchadluek.net/entertainment/music/601508',
    photoAspect: '5/7',
    groupPhoto: {
      src: '/assets/aistudio/All_1f348ffa.jpg',
      alt: 'DICE - ยิ่งคบยิ่งไม่รัก (Why?)',
    },
    photos: [
      {
        src: '/assets/aistudio/Min_4f5b722b.jpg',
        alt: 'MIN - ยิ่งคบยิ่งไม่รัก (Why?)',
      },
      {
        src: '/assets/aistudio/Alex_7bae02bf.jpg',
        alt: 'ALEX - ยิ่งคบยิ่งไม่รัก (Why?)',
      },
      {
        src: '/assets/aistudio/Jay_b25fb324.jpg',
        alt: 'JAY - ยิ่งคบยิ่งไม่รัก (Why?)',
      },
      {
        src: '/assets/aistudio/Apo_5021f8b3.jpg',
        alt: 'APO - ยิ่งคบยิ่งไม่รัก (Why?)',
      },
      {
        src: '/assets/aistudio/Jisang_c5339656.jpg',
        alt: 'JISANG - ยิ่งคบยิ่งไม่รัก (Why?)',
      },
      {
        src: '/assets/aistudio/Obo_d3d7ee96.jpg',
        alt: 'OBO - ยิ่งคบยิ่งไม่รัก (Why?)',
      },
      {
        src: '/assets/aistudio/Cheese_9fec0863.jpg',
        alt: 'CHEESE - ยิ่งคบยิ่งไม่รัก (Why?)',
      },
      {
        src: '/assets/aistudio/Maddoc_94e3eb01.jpg',
        alt: 'MADDOC - ยิ่งคบยิ่งไม่รัก (Why?)',
      },
      {
        src: '/assets/aistudio/Otto_34a71c36.jpg',
        alt: 'OTTO - ยิ่งคบยิ่งไม่รัก (Why?)',
      },
      {
        src: '/assets/aistudio/Frame_7bac4b71.jpg',
        alt: 'FRAME - ยิ่งคบยิ่งไม่รัก (Why?)',
      },
    ],
  },
  {
    index: '08',
    title: 'อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2025',
    date: '11 มิ.ย. 2568',
    genreOrType: 'Digital Single · Pop',
    paragraphs: [
      'ซิงเกิลนี้มาพร้อมคอนเซปต์ “Pink In Love” สะท้อนความสดใส ซุกซน และเสน่ห์แบบหวานซ่อนเปรี้ยว ได้ “แอ้ม อัจฉริยา ดุลยไพบูลย์” ที่เคยร่วมงานกับ DICE ในฐานะ Music Director จากรายการ 789 SURVIVAL มารับหน้าที่โปรดิวเซอร์เต็มตัว โดยเพลงได้แรงบันดาลใจจากการ “แชร์เพลงในโซเชียล” เพื่อส่งข้อความถึงคนที่แอบชอบให้รับรู้',
      'ไฮไลต์ของท่าเต้นคือ “ท่าจับหูฟัง” เพื่อสื่อถึงความรู้สึกว่าเรากำลังฟังเพลงรักเพลงนี้อยู่ด้วยกัน ส่วน MV กำกับโดย “กิ๊ม ธนรัมร์ เปรมบุญ” ที่พาผู้ชมเข้าสู่บรรยากาศ Home Party ของ DICE ทั้ง 10 คน เพื่อส่งต่อความรู้สึกว่าเพลงรักนี้ตั้งใจส่งให้ “เธอ” เพียงคนเดียว',
    ],
    reference: 'https://www.workpointtoday.com/news-765271-2',
    photoAspect: '5/7',
    groupPhoto: {
      src: '/assets/aistudio/All_5ce5ba92.jpg',
      alt: 'DICE - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
    },
    photos: [
      {
        src: '/assets/aistudio/Min_30d9ab3a.jpg',
        alt: 'MIN - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
      },
      {
        src: '/assets/aistudio/Alex_5fb2cf05.jpg',
        alt: 'ALEX - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
      },
      {
        src: '/assets/aistudio/Jay_2d7ecb2a.jpg',
        alt: 'JAY - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
      },
      {
        src: '/assets/aistudio/Apo_67671fe6.jpg',
        alt: 'APO - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
      },
      {
        src: '/assets/aistudio/Jisang_0cbb5af7.jpg',
        alt: 'JISANG - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
      },
      {
        src: '/assets/aistudio/Obo_e4a37e17.jpg',
        alt: 'OBO - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
      },
      {
        src: '/assets/aistudio/Cheese_4927839d.jpg',
        alt: 'CHEESE - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
      },
      {
        src: '/assets/aistudio/Maddoc_5dea8923.jpg',
        alt: 'MADDOC - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
      },
      {
        src: '/assets/aistudio/Otto_0dd42ace.jpg',
        alt: 'OTTO - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
      },
      {
        src: '/assets/aistudio/Frame_32e4fe01.jpg',
        alt: 'FRAME - อยากแชร์เพลงรักทุกเพลงให้เธอ อยากแชร์เพลงรักให้เธอทุกวัน y(our) song',
      },
    ],
  },
  {
    index: '09',
    title: 'BILLIONAIRE',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2025',
    date: '27 ส.ค. 2568',
    genreOrType: 'Digital Single · Electronic Pop Retro',
    paragraphs: [
      'ซิงเกิลที่ 9 “BILLIONAIRE” เพลงปิดอัลบั้มแรกของ DICE โปรดิวซ์โดย โฟร์ ประทีป สิริอิสสระนันท์ มาในแนว Electronic Pop ผสมกลิ่นอาย Retro Sound ด้วยเครื่องดนตรีสดและ Synthesizer กับคอนเซปต์ “Your smile worth a million จะกี่พันล้านไม่เอา ฉันขอแค่มีเธอ”',
      'ด้าน Performance มาพร้อมท่าเต้นสไตล์ Hip-Hop ในท่อนฮุกที่เล่นกับคำว่า “BILLIONAIRE” เพื่อให้เต้นตามได้ง่าย ส่วนมิวสิกวิดีโอกำกับโดย แก๊ง ทีทัสส์ พรรวินท์วรกุล (GANG T.TASS) ในคอนเซปต์แก๊งสเตอร์ที่ออกปฏิบัติการชิงเงินล้าน แต่ยอมแพ้ให้กับ “พี่สาวสุดแสบ” ซึ่งรับบทโดย ลูกจัน ภาสิดี เพชรสุธี',
    ],
    reference: 'https://tmccountdown.com/3332',
    photoAspect: '5/7',
    groupPhoto: {
      src: '/assets/aistudio/All_94391b50.jpg',
      alt: 'DICE - BILLIONAIRE',
    },
    photos: [
      { src: '/assets/aistudio/Min_1b666a06.jpg', alt: 'MIN - BILLIONAIRE' },
      { src: '/assets/aistudio/Alex_7468f876.jpg', alt: 'ALEX - BILLIONAIRE' },
      { src: '/assets/aistudio/Jay_3ba8a2db.jpg', alt: 'JAY - BILLIONAIRE' },
      { src: '/assets/aistudio/Apo_2315da5d.jpg', alt: 'APO - BILLIONAIRE' },
      { src: '/assets/aistudio/Jisang_92626e42.jpg', alt: 'JISANG - BILLIONAIRE' },
      { src: '/assets/aistudio/Obo_1447312d.jpg', alt: 'OBO - BILLIONAIRE' },
      { src: '/assets/aistudio/Cheese_f52e2072.jpg', alt: 'CHEESE - BILLIONAIRE' },
      { src: '/assets/aistudio/Maddoc_2614a376.jpg', alt: 'MADDOC - BILLIONAIRE' },
      { src: '/assets/aistudio/Otto_30fa1115.jpg', alt: 'OTTO - BILLIONAIRE' },
      { src: '/assets/aistudio/Frame_612caf14.jpg', alt: 'FRAME - BILLIONAIRE' },
    ],
  },
  {
    index: '10',
    title: 'SWIPE UP',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2026',
    date: '14 ม.ค. 2569',
    genreOrType: 'Digital Single · EDM / Hip-Hop / Hyperpop',
    paragraphs: [
      'ซิงเกิลเปิดตัวจากอัลบั้ม 2 สะท้อน Attitude ที่เติบโตขึ้นของ DICE ผ่านคอนเซปต์ที่ว่านิ้วโป้งไม่ได้มีไว้แค่ยก Thumbs Up หรือ Thumbs Down หากไม่ชอบก็แค่ยกนิ้วแล้ว Swipe Up ผ่านไป เล่าเรื่องผ่านดนตรี Electronic Dance Music (EDM) ผสม Hip Hop และกลิ่นอาย Hyperpop พร้อมนำ Motif จากเพลงคลาสสิก “Moonlight Sonata (3rd Movement)” ของ Beethoven มาใส่ในท่อน Bridge โปรดิวซ์โดย ‘เมฆ สุขุม อิ่มเอิบสิน’ และ ‘โฟร์ ประทีป สิริอิสสระนันท์’ และแต่งเนื้อร้องโดย ‘จิน จิดาภา วัสโสทก’',
      'ท่าเต้นออกแบบโดย ‘SHURI’ (ชูริ) นักออกแบบท่าเต้นชาวญี่ปุ่นที่กลับมาร่วมงานอีกครั้งหลังเพลง “TRAP U” ส่วนมิวสิกวิดีโอกำกับโดย ‘ตั้ง ตะวันวาด’ ภายใต้คอนเซปต์ ‘ร้อยคน ร้อยความต้องการ’ ที่พูดถึงความคาดหวังของผู้คนต่อไอดอล แต่สุดท้ายศิลปินไม่อาจเป็นทุกอย่างให้กับทุกคนได้ จึงเลือกกลับมาเป็นตัวของตัวเอง',
    ],
    reference: 'https://tmccountdown.com/5462',
    photoAspect: '5/7',
    groupPhoto: {
      src: '/assets/aistudio/All_38bde090.jpg',
      alt: 'DICE - SWIPE UP',
    },
    photos: [
      { src: '/assets/aistudio/Min_fbdc5eb5.jpg', alt: 'MIN - SWIPE UP' },
      { src: '/assets/aistudio/Alex_e9d1f8d9.jpg', alt: 'ALEX - SWIPE UP' },
      { src: '/assets/aistudio/Jay_98e4f75f.jpg', alt: 'JAY - SWIPE UP' },
      { src: '/assets/aistudio/Apo_c3dc3c3e.jpg', alt: 'APO - SWIPE UP' },
      { src: '/assets/aistudio/Jisang_1a1cbfe1.jpg', alt: 'JISANG - SWIPE UP' },
      { src: '/assets/aistudio/Obo_737f7d5c.jpg', alt: 'OBO - SWIPE UP' },
      { src: '/assets/aistudio/Cheese_6b87da82.jpg', alt: 'CHEESE - SWIPE UP' },
      { src: '/assets/aistudio/Maddoc_199e227e.jpg', alt: 'MADDOC - SWIPE UP' },
      { src: '/assets/aistudio/Otto_33b5e207.jpg', alt: 'OTTO - SWIPE UP' },
      { src: '/assets/aistudio/Frame_e335015a.jpg', alt: 'FRAME - SWIPE UP' },
    ],
  },
  {
    index: '11',
    title: 'แค่อกยังไม่เท่าไหล่ (Not That Bad)',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2026',
    date: '25 ก.พ. 2569',
    genreOrType: 'Digital Single · Pop Rock',
    paragraphs: [
      '“แค่อกยังไม่เท่าไหล่ (Not That Bad)” เป็นก้าวใหม่ที่ DICE ทดลองแนวเพลง Pop Rock อย่างจริงจัง โปรดิวซ์ร่วมกันโดย TONHON และ MAIYARAP พร้อมคำร้องจาก MAIYARAP ไอเดียเริ่มต้นจากประโยควัยรุ่น “แค่ระดับอก ยังไม่เท่าไหล่” ซึ่งหมายถึง “แค่นี้จิ๊บ ๆ สบาย ๆ ยังไหว” และตีความซ้อนกับคำว่า “แค่อกหัก ยังไม่เท่าไหร่” สื่อถึงการเผชิญกับความรักพังๆ ความกดดัน หรือบาดแผลในชีวิต แต่สุดท้ายก็ยังเลือกยืนขึ้นและก้าวต่อไป',
      'ท่าเต้นมีพื้นฐานจากสไตล์ฮิปฮอปผสาน Emotional Elements เพื่อการแสดงออกที่เป็นผู้ใหญ่มากขึ้น ส่วนมิวสิกวิดีโอกำกับโดย ‘ปราชญ์ โรจนสินวิไล’ เล่าเรื่องหนึ่งในสมาชิก DICE ที่ติดอยู่ในฝันร้ายของจิตใต้สำนึก และเพื่อนๆ ในวงพยายามเข้าไปช่วยออกจากความเจ็บปวด สะท้อนมิตรภาพและการอยู่เคียงข้างกัน',
    ],
    reference: 'https://tmccountdown.com/5552',
    photoAspect: '5/7',
    groupPhoto: {
      src: '/assets/aistudio/All_943c50a3.jpg',
      alt: 'DICE - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
    },
    photos: [
      {
        src: '/assets/aistudio/Min_aacfbb52.jpg',
        alt: 'MIN - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
      },
      {
        src: '/assets/aistudio/Alex_1593bef6.jpg',
        alt: 'ALEX - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
      },
      {
        src: '/assets/aistudio/Jay_28364382.jpg',
        alt: 'JAY - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
      },
      {
        src: '/assets/aistudio/Apo_f4597ad0.jpg',
        alt: 'APO - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
      },
      {
        src: '/assets/aistudio/Jisang_e58a6ea3.jpg',
        alt: 'JISANG - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
      },
      {
        src: '/assets/aistudio/Obo_a4c086e7.jpg',
        alt: 'OBO - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
      },
      {
        src: '/assets/aistudio/Cheese_611a3c65.jpg',
        alt: 'CHEESE - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
      },
      {
        src: '/assets/aistudio/Maddoc_b050c347.jpg',
        alt: 'MADDOC - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
      },
      {
        src: '/assets/aistudio/Otto_f30da3d9.jpg',
        alt: 'OTTO - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
      },
      {
        src: '/assets/aistudio/Frame_d07bbf74.jpg',
        alt: 'FRAME - แค่อกยังไม่เท่าไหล่ (Not That Bad)',
      },
    ],
  },
  {
    index: '12',
    title: 'SEASON',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2026',
    date: '24 มี.ค. 2569',
    genreOrType: 'Anniversary Single · Pop',
    paragraphs: [
      '“SEASON” เพลงพิเศษจาก DICE ที่แต่งและโปรดิวซ์โดย JISANG เป็นการถ่ายทอดความผูกพัน การเติบโต และความทรงจำร่วมกันตลอดเส้นทางของสมาชิกทั้ง 10 คน และแฟนคลับ PRIZE ผ่านการเปรียบเทียบกับฤดูกาลและช่วงเวลาที่หมุนเปลี่ยนไป โดยมาในแนวป๊อปที่มีกลิ่นอายอบอุ่นและชวนคิดถึง ที่ไม่ว่ากี่ฤดู กี่เรื่องราว ที่ผ่านไป DICE และ PRIZE จะพบเจอมันไปด้วยกัน',
    ],
    reference: 'FB : DICE.SONRAY',
    groupPhoto: {
      src: '/assets/aistudio/All_5e6f9af8.jpg',
      alt: 'DICE - SEASON',
      aspect: '3/2',
    },
  },
  {
    index: '13',
    title: 'โซ๊ะ เดิ้น (SO DERN)',
    artistLabel: 'DICE',
    scope: 'full',
    year: '2026',
    date: '1 เม.ย. 2569',
    genreOrType: 'Digital Single · Thai EDM',
    paragraphs: [
      '“โซ๊ะ เดิ้น (SO DERN)” เพลงจังหวะ Thai EDM ผสมกลิ่นอายจังหวะโจ๊ะแบบไทยสำหรับเทศกาลสงกรานต์ พัฒนาจากเดโมทีม Vibe Jai Club โดยโปรดิวเซอร์ ‘ต้นหน ตันติเวชกุล’ และ ‘โฟร์ ประทีป สิริอิสสระนันท์’ คำว่า “โซ๊ะ เดิ้น” มาจากการผสมคำสแลง “โซ๊ะ” ของ Gen Z กับคำว่า “เดิ้น” ที่มีรากจากคำว่า Modern แต่งเนื้อร้องโดย ‘อัญรินทร์ ชัยอนันต์โสภณ’ เล่าเรื่องคนที่คิดว่าตัวเองเดิ้นแล้วแต่เมื่อไปปาร์ตี้กลับเจอคนที่เดิ้นยิ่งกว่า',
      'ท่าเต้นออกแบบโดยทีม ‘HARLEMSHAKE’ ผสมกิมมิคความเป็นไทยเข้ากับจังหวะสนุกของวง ส่วนมิวสิกวิดีโอกำกับโดย ‘DIRECTOR NET’ ในคอนเซปต์ ‘DERN ROAD ถนนคนเดิ้น’ ที่ DICE เดินทางมากับรถแห่และพบสถานการณ์ชวนสนุกต่างๆ ตลอดเส้นทาง',
    ],
    reference: 'https://spacebar.th/culture/dice-new-single-for-this-songkran-so-dern',
    photoAspect: '5/7',
    groupPhoto: {
      src: '/assets/aistudio/All_00dfa5c3.jpg',
      alt: 'DICE - โซ๊ะ เดิ้น (SO DERN)',
    },
    photos: [
      {
        src: '/assets/aistudio/Min_a697c540.jpg',
        alt: 'MIN - โซ๊ะ เดิ้น (SO DERN)',
      },
      {
        src: '/assets/aistudio/Alex_97526580.jpg',
        alt: 'ALEX - โซ๊ะ เดิ้น (SO DERN)',
      },
      {
        src: '/assets/aistudio/Jay_9e72c1d0.jpg',
        alt: 'JAY - โซ๊ะ เดิ้น (SO DERN)',
      },
      {
        src: '/assets/aistudio/Apo_4d98e7c7.jpg',
        alt: 'APO - โซ๊ะ เดิ้น (SO DERN)',
      },
      {
        src: '/assets/aistudio/Jisang_c5fe5470.jpg',
        alt: 'JISANG - โซ๊ะ เดิ้น (SO DERN)',
      },
      {
        src: '/assets/aistudio/Obo_03c2047d.jpg',
        alt: 'OBO - โซ๊ะ เดิ้น (SO DERN)',
      },
      {
        src: '/assets/aistudio/Cheese_ed1dfa79.jpg',
        alt: 'CHEESE - โซ๊ะ เดิ้น (SO DERN)',
      },
      {
        src: '/assets/aistudio/Maddoc_2c953d55.jpg',
        alt: 'MADDOC - โซ๊ะ เดิ้น (SO DERN)',
      },
      {
        src: '/assets/aistudio/Otto_6d09d08b.jpg',
        alt: 'OTTO - โซ๊ะ เดิ้น (SO DERN)',
      },
      {
        src: '/assets/aistudio/Frame_e4db94a8.jpg',
        alt: 'FRAME - โซ๊ะ เดิ้น (SO DERN)',
      },
    ],
  },
  {
    index: '14',
    title: 'ลองกอด (smoke)',
    artistLabel: 'DICEBLUE',
    scope: 'DICEBLUE',
    year: '2026',
    date: '22 ก.ค. 2569',
    genreOrType: 'Sub-unit Debut Single · R&B Trap',
    paragraphs: [
      'DICEBLUE (อเล็กซ์, เจย์, จีซัง, โอโบ, ชีส) ถ่ายทอดตัวตนผ่านคาแรกเตอร์ที่นิ่ง สุขุม เปรียบเสมือน Blue Flame หรือเปลวไฟสีน้ำเงินที่มีอุณหภูมิสูงร้อนแรงแต่แฝงความนิ่ง เพลงมาในแนว R&B Trap โปรดิวซ์โดย ต้นหน ตันติเวชกุล และเขียนเนื้อร้องทำนองโดย ตูน พีรพล จุลกลม จากวง Three Man Down ร่วมกับท่อนแร็ปที่เขียนโดย เจย์ และ ชีส เล่าเรื่องความสัมพันธ์ที่เริ่มจากช่วงเวลาชั่วคราวเพื่อเติมเต็มความเหงา แต่เมื่ออยากให้ความสัมพันธ์กลายเป็นเรื่องถาวรกลับสายเกินไป',
      'มิวสิกวิดีโอกำกับโดย MANGTO ภายใต้คอนเซปต์ ‘The Blueprint of a Broken Hug’ ร่องรอยของอ้อมกอดและความทรงจำที่ยังหลงเหลืออยู่ แม้ความสัมพันธ์จะจบลงแล้ว ส่วนท่าเต้นออกแบบโดย Taka HyperG สะท้อนความลังเลและความผูกพันผ่านการเคลื่อนไหวในแต่ละจังหวะ',
    ],
    reference: 'https://tmccountdown.com/6597',
    photoAspect: '4/5',
    groupPhoto: {
      src: '/assets/aistudio/All_6978e627.jpg',
      alt: 'DICEBLUE - ลองกอด (smoke)',
    },
    photos: [
      { src: '/assets/aistudio/Alex_e5ae611b.jpg', alt: 'ALEX - ลองกอด (smoke)' },
      { src: '/assets/aistudio/Jay_c2057a1c.jpg', alt: 'JAY - ลองกอด (smoke)' },
      { src: '/assets/aistudio/Jisang_14cca024.jpg', alt: 'JISANG - ลองกอด (smoke)' },
      { src: '/assets/aistudio/Obo_b8da0675.jpg', alt: 'OBO - ลองกอด (smoke)' },
      { src: '/assets/aistudio/Cheese_5bafba3a.jpg', alt: 'CHEESE - ลองกอด (smoke)' },
    ],
  },
  {
    index: '15',
    title: 'ล็อกเป้า (LOCK PAO)',
    artistLabel: 'DICERED',
    scope: 'DICERED',
    year: '2026',
    date: '26 ส.ค. 2569',
    genreOrType: 'Sub-unit Debut Single · Pop Dance',
    paragraphs: [
      'เดบิวต์ซิงเกิลของยูนิต DICERED (มิน, อาโป, แมดดอค, อ๊อตโต้, เฟรม) ที่เฉลิมฉลองตัวตนอันหลากหลายของศิลปินและทลายกรอบเพศแบบทวิลักษณ์ (Gender Binary) โดยเฉพาะการถ่ายทอดเรื่องราวผ่านมิวสิกวิดีโอความยาว 3.25 นาที ที่เลือกนำเสนอความลื่นไหลของอัตลักษณ์ทางเพศผ่านท่อนร้อง “ไม่รู้ว่าคนอื่นจ้องใคร ผมไม่สนใจ เพราะผมจ้องเล่นคุณ”',
      'เป้าหมายของเพลงไม่ได้จำกัดอยู่แค่เพศตรงข้ามเพียงอย่างเดียว จึงได้รับความสนใจในฐานะตัวแทนของอัตลักษณ์ไบเซ็กชวลและแพนเซ็กชวล (Bi Anthem) พร้อมการแสดงที่หยอกเย้าและท่าเต้นที่ผสมผสานความอ่อนช้อยกับความแข็งแกร่งอย่างลงตัว',
    ],
    reference: 'https://www.thenoizemag.com/dicered-lock-pao-single-review/',
    photoAspect: '4/5',
    photos: [
      { src: '/assets/aistudio/Min_58ef1689.jpg', alt: 'MIN - ล็อกเป้า (LOCK PAO)' },
      { src: '/assets/aistudio/Apo_746225ff.jpg', alt: 'APO - ล็อกเป้า (LOCK PAO)' },
      { src: '/assets/aistudio/Maddoc_855c60f8.jpg', alt: 'MADDOC - ล็อกเป้า (LOCK PAO)' },
      { src: '/assets/aistudio/Otto_13ce0701.jpg', alt: 'OTTO - ล็อกเป้า (LOCK PAO)' },
      { src: '/assets/aistudio/Frame_8f92e45d.jpg', alt: 'FRAME - ล็อกเป้า (LOCK PAO)' },
    ],
  },
  {
    index: '16',
    title: 'รอ SIS (TER)',
    artistLabel: 'DICEBLUE',
    scope: 'DICEBLUE',
    year: '2026',
    date: '8 ต.ค. 2569',
    genreOrType: 'Sub-unit Single · Pop R&B / Hip-Hop',
    paragraphs: [
      'ซิงเกิลที่ 2 ของยูนิต DICEBLUE ในแนวเพลงป๊อปอาร์แอนด์บีผสมกลิ่นอายฮิปฮอป จากฝีมือการแต่งของ Jeffy, Kakagoesbackhome และ 2Ectasy จากบ้าน SAUCE BKK เล่าถึงความรู้สึกของหนุ่มน้อยที่หมายตาพี่สาวคนหนึ่งและหวังว่าอีกฝ่ายจะรับรักตอบ โดยตั้งคำถามถึงโอกาสของความรักที่ไม่ได้จำกัดอยู่แค่อายุ',
      'มิวสิกวิดีโอกำกับและโปรดิวซ์โดย ย้ง ทรงยศ ใช้ทั้งกล้องหลักและ Handicam เพื่อถ่ายทอดบรรยากาศเป็นธรรมชาติ โดยมี แพต ชญานิษฐ์ รับบทพี่สาวผู้กำกับในกองถ่าย และสมาชิก DICEBLUE ทั้ง 5 คนรับบทน้องฝึกงานที่แอบชอบพี่สาวคนนี้',
    ],
    reference: 'https://thestandard.co/diceblue-single-raw-sis-ter/',
    photoAspect: '4/5',
    groupPhoto: {
      src: '/assets/aistudio/All_6fb21695.jpg',
      alt: 'DICEBLUE - รอ SIS (TER)',
    },
    photos: [
      { src: '/assets/aistudio/Alex_204be7b3.jpg', alt: 'ALEX - รอ SIS (TER)' },
      { src: '/assets/aistudio/Jay_9fd3e74e.jpg', alt: 'JAY - รอ SIS (TER)' },
      { src: '/assets/aistudio/Jisang_c32bd4cf.jpg', alt: 'JISANG - รอ SIS (TER)' },
      { src: '/assets/aistudio/Obo_2cd6bd50.jpg', alt: 'OBO - รอ SIS (TER)' },
      { src: '/assets/aistudio/Cheese_33f62d11.jpg', alt: 'CHEESE - รอ SIS (TER)' },
    ],
  },
  {
    index: '17',
    title: 'สอนที (Teach Me)',
    artistLabel: 'DICERED',
    scope: 'DICERED',
    year: '2026',
    date: '26 พ.ย. 2569',
    genreOrType: 'Sub-unit Single · Afrobeat Pop',
    paragraphs: [
      'ซิงเกิลจากยูนิต DICERED ในแนว Afrobeat ร่วม Featuring กับ GALCHANIE หยิบเอาความรู้สึก “เก่งทุกเรื่อง ยกเว้นเรื่องรัก” จากมุมของคนที่เจอความสัมพันธ์แบบเดิมๆ มาเล่าผ่านคำถาม “Can you teach me?” ด้วยบุคลิกขี้เล่น ขี้อ้อน และท้าทายให้เข้ามาสอนว่ารักที่ดีเป็นอย่างไร โดยมิวสิกวิดีโอมาในคอนเซปต์ Tropical เมืองร้อน',
      'ด้านการออกแบบท่าเต้น ในช่วง intro, verses และ dance break ออกแบบโดย efaithfeid เน้นการ Stretch และการใช้ลำตัวผสมผสานความลื่นไหลกับความแข็งแรงโดยไม่จำกัดกรอบ Feminine หรือ Masculine ส่วนท่อนฮุกออกแบบโดย earth_prompen ให้มีความเป็น Unisex เข้าถึงง่าย และผสมกลิ่นอายของ Afro Dance เข้าไปอย่างเป็นธรรมชาติ',
    ],
    reference: 'https://www.workpointtoday.com/news-822668-2',
    photoAspect: '4/5',
    groupPhoto: {
      src: '/assets/aistudio/all_b9161f0c.jpg',
      alt: 'DICERED - สอนที (Teach Me)',
    },
    photos: [
      { src: '/assets/aistudio/Min_f1ffbf3c.jpg', alt: 'MIN - สอนที (Teach Me)' },
      { src: '/assets/aistudio/Apo_22eab931.jpg', alt: 'APO - สอนที (Teach Me)' },
      { src: '/assets/aistudio/Maddoc_0c19a2df.jpg', alt: 'MADDOC - สอนที (Teach Me)' },
      { src: '/assets/aistudio/Otto_237121fa.jpg', alt: 'OTTO - สอนที (Teach Me)' },
      { src: '/assets/aistudio/Frame_eaa82430.jpg', alt: 'FRAME - สอนที (Teach Me)' },
    ],
  },
];
