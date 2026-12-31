export const DIBAI_AUDIO_SRC = '/assets/aistudio/MAULID_Ad_diba_i__95562a59.mp3';
export const DIBAI_AUDIO_FALLBACK_DURATION = 3365; // 56:05 (verified from MP3 metadata)
export const DIBAI_AUDIO_BYTES = 10096077; // ~9.6 MB (24 kbps mono optimized)
export const DIBAI_AUDIO_FILE_LABEL = '9,6 MB • 56:05';

export interface DibaiAudioChapter {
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

export const DIBAI_AUDIO_CHAPTERS: DibaiAudioChapter[] = [
  {
    id: 'aud-pembuka-ya-rasulallah',
    label: "Yâ Rasûlallâh Salâmun ‘Alaik (Pembuka)",
    shortLabel: "Yâ Rasûlallâh",
    arabicHint: 'يَا رَسُوْلَ اللهِ سَلَامٌ عَلَيْكَ',
    startSec: 0,
    timeLabel: '00:00',
    digitalChapterId: 'dibai-dig-2',
    manuscriptPage: 3,
    isQasidah: true,
  },
  {
    id: 'aud-alfatihah',
    label: 'Al-Fâtihah',
    shortLabel: 'Al-Fâtihah',
    arabicHint: 'اَلْفَاتِحَةُ',
    startSec: 126,
    timeLabel: '02:06',
    manuscriptPage: 2,
  },
  {
    id: 'aud-ya-robbi-sholli',
    label: "Yâ Rabbi Shalli ‘Alâ Muhammad",
    shortLabel: "Yâ Rabbi Shalli",
    arabicHint: 'يَا رَبِّ صَلِّ عَلَى مُحَمَّدْ',
    startSec: 147,
    timeLabel: '02:27',
    digitalChapterId: 'dibai-dig-1',
    manuscriptPage: 2,
    isQasidah: true,
  },
  {
    id: 'aud-allahumma-sholli',
    label: "Allâhumma Shalli wa Sallim (Pembuka Maulid)",
    shortLabel: "Pembuka Maulid",
    arabicHint: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    startSec: 462,
    timeLabel: '07:42',
    digitalChapterId: 'dibai-dig-4',
    manuscriptPage: 5,
  },
  {
    id: 'aud-yubatsu-tihamah',
    label: "Yub‘atsu min Tihâmah (Fajriyyul Jabîn)",
    shortLabel: "Fajriyyul Jabîn",
    arabicHint: 'فَجْرِيُّ الْجَبِيْنِ لَيْلِيُّ الذَّوَائِبِ',
    startSec: 477,
    timeLabel: '07:57',
    digitalChapterId: 'dibai-dig-5',
    manuscriptPage: 9,
  },
  {
    id: 'aud-sholatullah',
    label: "Shalâtullâh Mâ Lâhat Kawâkib",
    shortLabel: "Shalâtullâh",
    arabicHint: 'صَلَاةُ اللهِ مَا لَاحَتْ كَوَاكِبْ',
    startSec: 664,
    timeLabel: '11:04',
    digitalChapterId: 'dibai-dig-6',
    manuscriptPage: 10,
    isQasidah: true,
  },
  {
    id: 'aud-fasubhana',
    label: "Fasubhâna Man Khashshahu ﷺ",
    shortLabel: "Fasubhâna Man",
    arabicHint: 'فَسُبْحَانَ مَنْ خَصَّهُ',
    startSec: 1096,
    timeLabel: '18:16',
    manuscriptPage: 13,
  },
  {
    id: 'aud-hadits-1',
    label: "Al-Hadîtsul Awwal (Ibnu ‘Abbâs r.a.)",
    shortLabel: "Hadits Pertama",
    arabicHint: 'الْحَدِيْثُ الْأَوَّلُ',
    startSec: 1168,
    timeLabel: '19:28',
    digitalChapterId: 'dibai-dig-7',
    manuscriptPage: 14,
  },
  {
    id: 'aud-hadits-2',
    label: "Al-Hadîtsuts Tsânî (Ka‘bul Ahbâr)",
    shortLabel: "Hadits Kedua",
    arabicHint: 'الْحَدِيْثُ الثَّانِي',
    startSec: 1358,
    timeLabel: '22:38',
    digitalChapterId: 'dibai-dig-8',
    manuscriptPage: 16,
  },
  {
    id: 'aud-ahdhiru',
    label: "Ahdhirû Qulûbakum (Yâ Jibrîlu Nâdi)",
    shortLabel: "Ahdhirû Qulûbakum",
    arabicHint: 'أَحْضِرُوْا قُلُوْبَكُمْ',
    startSec: 1610,
    timeLabel: '26:50',
    digitalChapterId: 'dibai-dig-9',
    manuscriptPage: 19,
  },
  {
    id: 'aud-mahallul-qiyam',
    label: "Mahallul Qiyam (Yâ Nabî Salâm ‘Alaika)",
    shortLabel: "Mahallul Qiyam",
    arabicHint: 'مَحَلُّ الْقِيَامِ — يَا نَبِيْ سَلَامٌ عَلَيْكَ',
    startSec: 1810,
    timeLabel: '30:10',
    digitalChapterId: 'dibai-dig-10',
    manuscriptPage: 21,
    isMahallulQiyam: true,
    isQasidah: true,
  },
  {
    id: 'aud-halimah',
    label: "Wa Wulida ﷺ & Pengasuhan Halîmah",
    shortLabel: "Kisah Halîmah",
    arabicHint: 'مِنَ السَّعَادَةِ لِحَلِيْمَةَ',
    startSec: 2605,
    timeLabel: '43:25',
    digitalChapterId: 'dibai-dig-11',
    manuscriptPage: 23,
  },
  {
    id: 'aud-sifat-nabi',
    label: "Sifat Nabi ﷺ & Qasidah Yâ Badratimmin",
    shortLabel: "Yâ Badratimmin",
    arabicHint: 'يَا بَدْرَ تِمٍّ حَازَ كُلَّ كَمَالِ',
    startSec: 2820,
    timeLabel: '47:00',
    digitalChapterId: 'dibai-dig-12',
    manuscriptPage: 28,
    isQasidah: true,
  },
  {
    id: 'aud-doa-penutup',
    label: "Doa Penutup Maulid Ad-Diba’i",
    shortLabel: "Doa Penutup",
    arabicHint: 'دُعَاءُ مَوْلِدِ الدِّيْبَعِيِّ',
    startSec: 3061,
    timeLabel: '51:01',
    digitalChapterId: 'dibai-dig-14',
    manuscriptPage: 34,
    isDoa: true,
  },
  {
    id: 'aud-penutup-ya-rasulallah',
    label: "Yâ Rasûlallâh Salâmun ‘Alaik (Penutup)",
    shortLabel: "Penutup",
    arabicHint: 'يَا رَسُوْلَ اللهِ سَلَامٌ عَلَيْكَ',
    startSec: 3283,
    timeLabel: '54:43',
    manuscriptPage: 38,
    isQasidah: true,
  },
];

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getDibaiAudioChapterAtTime(seconds: number): DibaiAudioChapter {
  let active = DIBAI_AUDIO_CHAPTERS[0];
  for (const ch of DIBAI_AUDIO_CHAPTERS) {
    if (ch.startSec <= seconds + 0.5) {
      active = ch;
    } else {
      break;
    }
  }
  return active;
}

export function getDibaiAudioChapterForDigital(digitalChapterId: string): DibaiAudioChapter {
  if (digitalChapterId === 'dibai-dig-3') {
    return DIBAI_AUDIO_CHAPTERS[3]; // Pembuka Maulid
  }
  if (digitalChapterId === 'dibai-dig-13') {
    return DIBAI_AUDIO_CHAPTERS[12]; // Sifat Nabi & Ya Badratimmin
  }
  return (
    DIBAI_AUDIO_CHAPTERS.find((c) => c.digitalChapterId === digitalChapterId) ||
    DIBAI_AUDIO_CHAPTERS[0]
  );
}

export function getDibaiAudioChapterForManuscriptPage(pdfPage: number): DibaiAudioChapter {
  if (pdfPage <= 2) return DIBAI_AUDIO_CHAPTERS[2]; // Ya Robbi Sholli
  if (pdfPage === 3) return DIBAI_AUDIO_CHAPTERS[0]; // Ya Rasulallah
  if (pdfPage <= 5) return DIBAI_AUDIO_CHAPTERS[3]; // Allahumma Sholli / Pembuka
  if (pdfPage <= 9) return DIBAI_AUDIO_CHAPTERS[4]; // Fajriyyul Jabiin
  if (pdfPage <= 12) return DIBAI_AUDIO_CHAPTERS[5]; // Sholatullah
  if (pdfPage === 13) return DIBAI_AUDIO_CHAPTERS[6]; // Fa Subhana
  if (pdfPage <= 15) return DIBAI_AUDIO_CHAPTERS[7]; // Hadits 1
  if (pdfPage <= 18) return DIBAI_AUDIO_CHAPTERS[8]; // Hadits 2
  if (pdfPage <= 20) return DIBAI_AUDIO_CHAPTERS[9]; // Ahdhiru Qulubakum
  if (pdfPage <= 22) return DIBAI_AUDIO_CHAPTERS[10]; // Mahallul Qiyam
  if (pdfPage <= 27) return DIBAI_AUDIO_CHAPTERS[11]; // Halimah
  if (pdfPage <= 33) return DIBAI_AUDIO_CHAPTERS[12]; // Sifat Nabi & Ya Badratimmin
  if (pdfPage <= 37) return DIBAI_AUDIO_CHAPTERS[13]; // Doa Penutup
  return DIBAI_AUDIO_CHAPTERS[14]; // Penutup
}
