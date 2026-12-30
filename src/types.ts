export type ActiveTab = 'beranda' | 'bacaan' | 'tahlil' | 'kitab' | 'jadwal' | 'pengaturan';

export interface BacaanItem {
  id: string;
  title: string;
  arabicTitle: string;
  category: 'Hadlorot' | 'Sholawat' | 'Ratib' | 'Istighotsah' | 'Doa';
  author?: string;
  description: string;
  sections: {
    title?: string;
    arabic: string;
    latin: string;
    translation: string;
    counterMax?: number;
  }[];
}

export interface YasinVerse {
  number: number;
  arabic: string;
  latin: string;
  translation: string;
}

export interface TahlilSection {
  number: number;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  recommendedRepeat?: number;
  note?: string;
}

export interface KitabChapter {
  id?: string;
  nomorPasal?: string;
  title: string;
  summary: string;
  content: string;
  poinUtama?: string[];
  catatanAplikasi?: string;
  dalil?: string;
}

export interface KitabItem {
  id: string;
  title: string;
  arabicTitle: string;
  author: string;
  category: 'Fiqih' | 'Aqidah' | 'Akhlak' | 'Aswaja' | 'Sirah';
  summary: string;
  chapters: KitabChapter[];
}

export interface JadwalMedia {
  type: 'image' | 'video';
  url: string;
  name?: string;
  size?: number;
}

export interface JadwalItem {
  id: string;
  title: string;
  category: 'Rutinan' | 'Kajian' | 'PHBI' | 'Ranting';
  date: string;
  time: string;
  location: string;
  address: string;
  khodim: string;
  notes?: string;
  isUpcoming: boolean;
  media?: JadwalMedia;
  createdAt?: number;
}
