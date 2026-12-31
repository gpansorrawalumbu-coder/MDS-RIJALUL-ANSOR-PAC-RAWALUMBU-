export const BARZANJI_AUDIO_SRC = '/assets/aistudio/MAULID__AL_Barzanji_b8428b34.mp3';
export const BARZANJI_AUDIO_FALLBACK_DURATION = 3086; // 51:26 (verified from ffprobe: 3085.992s)
export const BARZANJI_AUDIO_BYTES = 9258285; // ~8.8 MB (24 kbps mono optimized)
export const BARZANJI_AUDIO_FILE_LABEL = '8,8 MB • 51:26';

export interface BarzanjiAudioChapter {
  id: string;
  label: string;
  shortLabel: string;
  arabicHint?: string;
  startSec: number;
  timeLabel: string;
  digitalChapterId?: string;
  manuscriptPage?: number;
  isMahallulQiyam?: boolean;
  isDoa?: boolean;
  isQasidah?: boolean;
}

export const BARZANJI_AUDIO_CHAPTERS: BarzanjiAudioChapter[] = [
  {
    id: 'bz-ya-sayyidi',
    label: 'Yâ Sayyidî Yâ Rasûlallâh (Qasidah Pembuka)',
    shortLabel: 'Yâ Sayyidî',
    arabicHint: 'يَا سَيِّدِي يَا رَسُوْلَ اللهِ',
    startSec: 0,
    timeLabel: '00:00',
    manuscriptPage: 2,
    isQasidah: true,
  },
  {
    id: 'bz-innallaha',
    label: 'Innallâha wa Malâ’ikatahu (Ayat Shalawat)',
    shortLabel: 'Innallâha',
    arabicHint: 'إِنَّ اللهَ وَمَلَائِكَتَهُ يُصَلُّوْنَ عَلَى النَّبِيِّ',
    startSec: 102,
    timeLabel: '01:42',
    manuscriptPage: 1,
  },
  {
    id: 'bz-ya-robbi-sholli',
    label: 'Yâ Rabbi Shalli ‘Alâ Muhammad',
    shortLabel: 'Yâ Rabbi Shalli',
    arabicHint: 'يَا رَبِّ صَلِّ عَلَى مُحَمَّدْ',
    startSec: 131,
    timeLabel: '02:11',
    manuscriptPage: 1,
    isQasidah: true,
  },
  {
    id: 'bz-laqad-jaakum',
    label: 'Laqad Jâ’akum Rasûlun',
    shortLabel: 'Laqad Jâ’akum',
    arabicHint: 'لَقَدْ جَاءَكُمْ رَسُوْلٌ مِنْ أَنْفُسِكُمْ',
    startSec: 486,
    timeLabel: '08:06',
    manuscriptPage: 3,
  },
  {
    id: 'bz-aljannatu',
    label: 'Al-Jannatu wa Na‘îmuhâ (Iftitâh Maulid)',
    shortLabel: 'Iftitâh Maulid',
    arabicHint: 'اَلْجَنَّةُ وَنَعِيْمُهَا سَعْدٌ لِمَنْ يُصَلِّي',
    startSec: 539,
    timeLabel: '08:59',
    digitalChapterId: 'bab-1',
    manuscriptPage: 6,
  },
  {
    id: 'bz-rawi-1',
    label: 'Rawi 1: Abtadi’ul Imlâ’ (Pembuka)',
    shortLabel: 'Rawi 1: Abtadi’ul',
    arabicHint: 'أَبْتَدِئُ الْإِمْلَاءَ بِاسْمِ الذَّاتِ الْعَلِيَّةِ',
    startSec: 552,
    timeLabel: '09:12',
    digitalChapterId: 'bab-1',
    manuscriptPage: 6,
  },
  {
    id: 'bz-aththir-1',
    label: '‘Aththirillâhumma Qabrahul Karîm (1)',
    shortLabel: '‘Aththir (1)',
    arabicHint: 'عَطِّرِ اللّٰهُمَّ قَبْرَهُ الْكَرِيْمَ',
    startSec: 676,
    timeLabel: '11:16',
    digitalChapterId: 'bab-1',
    manuscriptPage: 6,
  },
  {
    id: 'bz-rawi-2',
    label: 'Rawi 2: Wa Ba‘du fa Aqûlu (Nasab Mulia)',
    shortLabel: 'Rawi 2: Nasab',
    arabicHint: 'وَبَعْدُ فَأَقُوْلُ هُوَ سَيِّدُنَا مُحَمَّدٌ',
    startSec: 699,
    timeLabel: '11:39',
    digitalChapterId: 'bab-2',
    manuscriptPage: 7,
  },
  {
    id: 'bz-aththir-2',
    label: '‘Aththirillâhumma Qabrahul Karîm (2)',
    shortLabel: '‘Aththir (2)',
    arabicHint: 'عَطِّرِ اللّٰهُمَّ قَبْرَهُ الْكَرِيْمَ',
    startSec: 916,
    timeLabel: '15:16',
    digitalChapterId: 'bab-2',
    manuscriptPage: 9,
  },
  {
    id: 'bz-nasabun',
    label: 'Nasabun Tahsibul ‘Ulâ bihulâhu',
    shortLabel: 'Nasabun Tahsibul',
    arabicHint: 'نَسَبٌ تَحْسِبُ الْعُلَا بِحُلَاهُ',
    startSec: 935,
    timeLabel: '15:35',
    digitalChapterId: 'bab-2',
    manuscriptPage: 9,
    isQasidah: true,
  },
  {
    id: 'bz-aththir-3',
    label: '‘Aththirillâhumma Qabrahul Karîm (3)',
    shortLabel: '‘Aththir (3)',
    arabicHint: 'عَطِّرِ اللّٰهُمَّ قَبْرَهُ الْكَرِيْمَ',
    startSec: 1037,
    timeLabel: '17:17',
    digitalChapterId: 'bab-2',
    manuscriptPage: 9,
  },
  {
    id: 'bz-rawi-3',
    label: 'Rawi 3: Wa Lammâ Arâdallâhu (Kehamilan)',
    shortLabel: 'Rawi 3: Kehamilan',
    arabicHint: 'وَلَمَّا أَرَادَ اللهُ تَعَالَى إِبْرَازَ حَقِيْقَتِهِ',
    startSec: 1061,
    timeLabel: '17:41',
    digitalChapterId: 'bab-3',
    manuscriptPage: 10,
  },
  {
    id: 'bz-aththir-4',
    label: '‘Aththirillâhumma Qabrahul Karîm (4)',
    shortLabel: '‘Aththir (4)',
    arabicHint: 'عَطِّرِ اللّٰهُمَّ قَبْرَهُ الْكَرِيْمَ',
    startSec: 1215,
    timeLabel: '20:15',
    digitalChapterId: 'bab-3',
    manuscriptPage: 10,
  },
  {
    id: 'bz-ilahi-lastu',
    label: 'Ilâhî Lastu lil Firdausi Ahlâ (Syair I‘tirâf)',
    shortLabel: 'Ilâhî Lastu',
    arabicHint: 'إِلٰهِيْ لَسْتُ لِلْفِرْدَوْسِ أَهْلًا',
    startSec: 1232,
    timeLabel: '20:32',
    digitalChapterId: 'bab-3',
    manuscriptPage: 10,
    isQasidah: true,
  },
  {
    id: 'bz-sholatullah',
    label: 'Shalâtullâh Mâ Lâhat Kawâkib',
    shortLabel: 'Shalâtullâh',
    arabicHint: 'صَلَاةُ اللهِ مَا لَاحَتْ كَوَاكِبْ',
    startSec: 1300,
    timeLabel: '21:40',
    digitalChapterId: 'bab-3',
    manuscriptPage: 10,
    isQasidah: true,
  },
  {
    id: 'bz-allahumma-sholli',
    label: 'Allâhumma Shalli wa Sallim wa Bârik ‘Alaih',
    shortLabel: 'Shalawat Tarji’',
    arabicHint: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    startSec: 1637,
    timeLabel: '27:17',
    digitalChapterId: 'bab-4',
    manuscriptPage: 11,
  },
  {
    id: 'bz-rawi-4',
    label: 'Rawi 4: Wa Lammâ Tamma Syahrân (Detik Kelahiran)',
    shortLabel: 'Rawi 4: Kelahiran',
    arabicHint: 'وَلَمَّا تَمَّ مِنْ حَمْلِهِ شَهْرَانِ',
    startSec: 1645,
    timeLabel: '27:25',
    digitalChapterId: 'bab-4',
    manuscriptPage: 11,
  },
  {
    id: 'bz-shallallahu',
    label: 'Shallallâhu ‘Alâ Muhammad',
    shortLabel: 'Shallallâhu ‘Alâ',
    arabicHint: 'صَلَّى اللهُ عَلَى مُحَمَّدْ',
    startSec: 1733,
    timeLabel: '28:53',
    digitalChapterId: 'bab-5',
    manuscriptPage: 12,
    isQasidah: true,
  },
  {
    id: 'bz-mahallul-qiyam',
    label: 'Mahallul Qiyam: Yâ Nabî Salâm ‘Alaika',
    shortLabel: 'Mahallul Qiyam',
    arabicHint: 'مَحَلُّ الْقِيَامِ — يَا نَبِيْ سَلَامٌ عَلَيْكَ',
    startSec: 1749,
    timeLabel: '29:09',
    digitalChapterId: 'mahallul-qiyam',
    manuscriptPage: 5,
    isMahallulQiyam: true,
    isQasidah: true,
  },
  {
    id: 'bz-asyraqal',
    label: 'Asyraqal Badru ‘Alainâ (Mahallul Qiyam)',
    shortLabel: 'Asyraqal Badru',
    arabicHint: 'أَشْرَقَ الْبَدْرُ عَلَيْنَا',
    startSec: 1811,
    timeLabel: '30:11',
    digitalChapterId: 'mahallul-qiyam',
    manuscriptPage: 5,
    isMahallulQiyam: true,
    isQasidah: true,
  },
  {
    id: 'bz-penutup-qiyam',
    label: 'Allâhumma Shalli wa Sallim (Penutup Qiyam)',
    shortLabel: 'Penutup Qiyam',
    arabicHint: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    startSec: 2749,
    timeLabel: '45:49',
    digitalChapterId: 'bab-19-doa',
    manuscriptPage: 38,
  },
  {
    id: 'bz-doa-penutup',
    label: 'Doa Penutup Al-Barzanji (Yâ Bâsithal Yadaini)',
    shortLabel: 'Doa Penutup',
    arabicHint: 'اَللّٰهُمَّ يَا بَاسِطَ الْيَدَيْنِ بِالْعَطِيَّةِ',
    startSec: 2759,
    timeLabel: '45:59',
    digitalChapterId: 'bab-19-doa',
    manuscriptPage: 38,
    isDoa: true,
  },
  {
    id: 'bz-subhana',
    label: 'Subhâna Rabbika & Al-Fâtihah (Penutup)',
    shortLabel: 'Penutup & Fâtihah',
    arabicHint: 'سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ',
    startSec: 3073,
    timeLabel: '51:13',
    digitalChapterId: 'bab-19-doa',
    manuscriptPage: 41,
    isDoa: true,
  },
];

export function getBarzanjiAudioChapterAtTime(seconds: number): BarzanjiAudioChapter {
  let active = BARZANJI_AUDIO_CHAPTERS[0];
  for (const ch of BARZANJI_AUDIO_CHAPTERS) {
    if (ch.startSec <= seconds + 0.5) {
      active = ch;
    } else {
      break;
    }
  }
  return active;
}

export function getBarzanjiAudioChapterForDigital(digitalChapterId: string): {
  chapter: BarzanjiAudioChapter;
  isExactMatch: boolean;
} {
  if (digitalChapterId === 'bab-1') return { chapter: BARZANJI_AUDIO_CHAPTERS[5], isExactMatch: true }; // Rawi 1
  if (digitalChapterId === 'bab-2') return { chapter: BARZANJI_AUDIO_CHAPTERS[7], isExactMatch: true }; // Rawi 2
  if (digitalChapterId === 'bab-3') return { chapter: BARZANJI_AUDIO_CHAPTERS[11], isExactMatch: true }; // Rawi 3
  if (digitalChapterId === 'bab-4') return { chapter: BARZANJI_AUDIO_CHAPTERS[16], isExactMatch: true }; // Rawi 4
  if (digitalChapterId === 'bab-5') return { chapter: BARZANJI_AUDIO_CHAPTERS[17], isExactMatch: true }; // Kelahiran
  if (digitalChapterId === 'bab-6') return { chapter: BARZANJI_AUDIO_CHAPTERS[17], isExactMatch: true }; // Kelahiran
  if (digitalChapterId === 'mahallul-qiyam') return { chapter: BARZANJI_AUDIO_CHAPTERS[18], isExactMatch: true }; // Qiyam
  if (digitalChapterId === 'bab-19-doa') return { chapter: BARZANJI_AUDIO_CHAPTERS[21], isExactMatch: true }; // Doa Penutup

  // Later sirah chapters (bab-7..bab-18) are typically skipped in majelis summary readings
  return { chapter: BARZANJI_AUDIO_CHAPTERS[18], isExactMatch: false };
}

export function getBarzanjiAudioChapterForManuscriptPage(pdfPage: number): BarzanjiAudioChapter {
  if (pdfPage <= 1) return BARZANJI_AUDIO_CHAPTERS[2]; // Ya Rabbi Shalli
  if (pdfPage === 2) return BARZANJI_AUDIO_CHAPTERS[0]; // Ya Sayyidi Ya Rasulallah
  if (pdfPage === 3) return BARZANJI_AUDIO_CHAPTERS[3]; // Laqad Ja'akum
  if (pdfPage === 4) return BARZANJI_AUDIO_CHAPTERS[4]; // Iftitah
  if (pdfPage === 5) return BARZANJI_AUDIO_CHAPTERS[18]; // Mahallul Qiyam
  if (pdfPage === 6) return BARZANJI_AUDIO_CHAPTERS[5]; // Rawi 1
  if (pdfPage <= 9) return BARZANJI_AUDIO_CHAPTERS[7]; // Rawi 2
  if (pdfPage === 10) return BARZANJI_AUDIO_CHAPTERS[11]; // Rawi 3
  if (pdfPage === 11) return BARZANJI_AUDIO_CHAPTERS[16]; // Rawi 4
  if (pdfPage <= 15) return BARZANJI_AUDIO_CHAPTERS[17]; // Shallallahu / Kelahiran
  if (pdfPage <= 37) return BARZANJI_AUDIO_CHAPTERS[18]; // Mahallul Qiyam (audio majelis)
  return BARZANJI_AUDIO_CHAPTERS[21]; // Doa Penutup
}
