import type { TtsStylePreset, TtsTrackItem } from '../context/TextToSpeechContext';
import { BARZANJI_NU_ONLINE_DATA, type BarzanjiNuChapter } from '../data/barzanjiNuOnlineData';
import { DIBAI_DIGITAL_CHAPTERS, type DibaiDigitalChapter } from '../data/dibaiDigitalData';

export function getMaulidStylePresetForBarzanji(ch: BarzanjiNuChapter): TtsStylePreset {
  const idLower = ch.id.toLowerCase();
  const titleLower = ch.title.toLowerCase();
  if (idLower.includes('mahallul') || titleLower.includes('mahallul qiy')) {
    return 'mahallul_qiyam';
  }
  if (idLower.includes('doa') || titleLower.includes('allâhumma yâ bâsithal')) {
    return 'doa';
  }
  if (titleLower.includes('qasidah') || titleLower.includes('sholawat')) {
    return 'maulid_qasidah';
  }
  return 'maulid_natsar';
}

export function getMaulidStylePresetForDibai(ch: DibaiDigitalChapter): TtsStylePreset {
  if (ch.isMahallulQiyam) return 'mahallul_qiyam';
  if (ch.isQasidah) return 'maulid_qasidah';
  if (ch.title.toLowerCase().includes('doa penutup')) return 'doa';
  return 'maulid_natsar';
}

export function getMaulidStyleLabel(preset?: TtsStylePreset): string {
  switch (preset) {
    case 'mahallul_qiyam':
      return 'Lantunan Mahallul Qiyam';
    case 'maulid_qasidah':
      return 'Lantunan Qasidah';
    case 'doa':
      return 'Lantunan Doa';
    case 'maulid_natsar':
      return 'Lantunan Maulid Natsar';
    default:
      return 'Audio Bacaan';
  }
}

export function barzanjiChapterToTts(ch: BarzanjiNuChapter): TtsTrackItem {
  const stylePreset = getMaulidStylePresetForBarzanji(ch);
  return {
    id: `barzanji-${ch.id}`,
    title: `Al-Barzanji: ${ch.title}`,
    subtitle: `${getMaulidStyleLabel(stylePreset)} • Bab ${ch.number}/${BARZANJI_NU_ONLINE_DATA.length}`,
    arabic: ch.arabic,
    latin: ch.latin,
    translation: ch.translation,
    stylePreset,
  };
}

export function dibaiChapterToTts(ch: DibaiDigitalChapter): TtsTrackItem {
  const stylePreset = getMaulidStylePresetForDibai(ch);
  return {
    id: ch.id,
    title: `Ad-Diba'i: ${ch.title}`,
    subtitle: `${getMaulidStyleLabel(stylePreset)} • Bagian ${ch.number}/${DIBAI_DIGITAL_CHAPTERS.length}`,
    arabic: ch.arabic,
    latin: ch.latin,
    translation: ch.translation,
    stylePreset,
  };
}

export function getDibaiManuscriptAudioItem(pdfPage: number): {
  item: TtsTrackItem;
  playlist: TtsTrackItem[];
  index: number;
} {
  const playlist = DIBAI_DIGITAL_CHAPTERS.map(dibaiChapterToTts);
  let matchedIndex = 0;

  if (pdfPage >= 38) {
    // Page 38 in scanned Ad-Diba'i manuscript is Mahallul Qiyam (Thala'al Badru 'Alaina)
    const qiyamIdx = DIBAI_DIGITAL_CHAPTERS.findIndex((c) => c.isMahallulQiyam);
    matchedIndex = qiyamIdx >= 0 ? qiyamIdx : 0;
  } else {
    // Match the latest chapter whose manuscriptPage <= pdfPage (ignoring special page 38)
    for (let i = 0; i < DIBAI_DIGITAL_CHAPTERS.length; i++) {
      const ch = DIBAI_DIGITAL_CHAPTERS[i];
      if (ch.isMahallulQiyam) continue;
      if (ch.manuscriptPage <= pdfPage) {
        matchedIndex = i;
      }
    }
  }

  return {
    item: playlist[matchedIndex],
    playlist,
    index: matchedIndex,
  };
}

export function getBarzanjiManuscriptAudioItem(pdfPage: number): {
  item: TtsTrackItem;
  playlist: TtsTrackItem[];
  index: number;
} {
  // Pages 1..5 in scanned Barzanji manuscript are Ad-Diba'i opening & Mahallul Qiyam
  if (pdfPage <= 5) {
    const dibaiPlaylist = DIBAI_DIGITAL_CHAPTERS.map(dibaiChapterToTts);
    let idx = 0;
    if (pdfPage === 1) idx = 0; // Ya Rabbi Shalli
    else if (pdfPage === 2) idx = 1; // Ya Rasulallah
    else if (pdfPage === 3) idx = 2; // Laqad Ja'akum
    else if (pdfPage === 4) idx = 3; // Alhamdulillahil Qawiyyi
    else {
      const qiyamIdx = DIBAI_DIGITAL_CHAPTERS.findIndex((c) => c.isMahallulQiyam);
      idx = qiyamIdx >= 0 ? qiyamIdx : 0;
    }
    return {
      item: dibaiPlaylist[idx],
      playlist: dibaiPlaylist,
      index: idx,
    };
  }

  // Pages 6..41 map to Barzanji chapters (Bab 1..19 Doa)
  const barzanjiPlaylist = BARZANJI_NU_ONLINE_DATA.map(barzanjiChapterToTts);
  const pageToBabIndex: Array<{ startPage: number; babId: string }> = [
    { startPage: 6, babId: 'bab-1' },
    { startPage: 7, babId: 'bab-2' },
    { startPage: 10, babId: 'bab-3' },
    { startPage: 11, babId: 'bab-4' },
    { startPage: 12, babId: 'bab-5' },
    { startPage: 13, babId: 'mahallul-qiyam' },
    { startPage: 14, babId: 'bab-6' },
    { startPage: 16, babId: 'bab-7' },
    { startPage: 17, babId: 'bab-8' },
    { startPage: 19, babId: 'bab-9' },
    { startPage: 21, babId: 'bab-10' },
    { startPage: 23, babId: 'bab-11' },
    { startPage: 25, babId: 'bab-12' },
    { startPage: 26, babId: 'bab-13' },
    { startPage: 29, babId: 'bab-14' },
    { startPage: 31, babId: 'bab-15' },
    { startPage: 32, babId: 'bab-16' },
    { startPage: 34, babId: 'bab-17' },
    { startPage: 36, babId: 'bab-18' },
    { startPage: 38, babId: 'bab-19-doa' },
  ];

  let matchedBabId = 'bab-1';
  for (const entry of pageToBabIndex) {
    if (entry.startPage <= pdfPage) {
      matchedBabId = entry.babId;
    } else {
      break;
    }
  }

  const foundIdx = BARZANJI_NU_ONLINE_DATA.findIndex((b) => b.id === matchedBabId);
  const index = foundIdx >= 0 ? foundIdx : 0;

  return {
    item: barzanjiPlaylist[index],
    playlist: barzanjiPlaylist,
    index,
  };
}
