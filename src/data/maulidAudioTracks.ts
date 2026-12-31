import {
  DIBAI_AUDIO_SRC,
  DIBAI_AUDIO_FALLBACK_DURATION,
  DIBAI_AUDIO_BYTES,
  DIBAI_AUDIO_FILE_LABEL,
  DIBAI_AUDIO_CHAPTERS,
  getDibaiAudioChapterAtTime,
  formatAudioTime,
} from './dibaiAudioData';
import {
  BARZANJI_AUDIO_SRC,
  BARZANJI_AUDIO_FALLBACK_DURATION,
  BARZANJI_AUDIO_BYTES,
  BARZANJI_AUDIO_FILE_LABEL,
  BARZANJI_AUDIO_CHAPTERS,
  getBarzanjiAudioChapterAtTime,
} from './barzanjiAudioData';

export type MaulidTrackId = 'barzanji' | 'dibai';

export interface MaulidAudioChapter {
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

export interface MaulidAudioTrack {
  id: MaulidTrackId;
  title: string;
  shortTitle: string;
  subtitle: string;
  src: string;
  fallbackDuration: number;
  sizeBytes: number;
  fileLabel: string;
  chapters: MaulidAudioChapter[];
  getChapterAtTime: (seconds: number) => MaulidAudioChapter;
  majelisNote?: string;
}

export const MAULID_AUDIO_TRACKS: Record<MaulidTrackId, MaulidAudioTrack> = {
  barzanji: {
    id: 'barzanji',
    title: 'Maulid Al-Barzanji Lengkap (Majelis)',
    shortTitle: 'Al-Barzanji',
    subtitle: 'Rekaman Asli Majelis • Rawi 1–4, Qiyam & Doa',
    src: BARZANJI_AUDIO_SRC,
    fallbackDuration: BARZANJI_AUDIO_FALLBACK_DURATION,
    sizeBytes: BARZANJI_AUDIO_BYTES,
    fileLabel: BARZANJI_AUDIO_FILE_LABEL,
    chapters: BARZANJI_AUDIO_CHAPTERS,
    getChapterAtTime: getBarzanjiAudioChapterAtTime,
    majelisNote: 'Rekaman majelis mencakup Qasidah Pembuka, Rawi 1–4, Mahallul Qiyam & Doa Penutup.',
  },
  dibai: {
    id: 'dibai',
    title: "Maulid Ad-Diba’i Lengkap (Majelis)",
    shortTitle: "Ad-Diba’i",
    subtitle: 'Rekaman Asli Majelis • Pembuka, Hadits, Qiyam & Doa',
    src: DIBAI_AUDIO_SRC,
    fallbackDuration: DIBAI_AUDIO_FALLBACK_DURATION,
    sizeBytes: DIBAI_AUDIO_BYTES,
    fileLabel: DIBAI_AUDIO_FILE_LABEL,
    chapters: DIBAI_AUDIO_CHAPTERS,
    getChapterAtTime: getDibaiAudioChapterAtTime,
  },
};

export { formatAudioTime };
