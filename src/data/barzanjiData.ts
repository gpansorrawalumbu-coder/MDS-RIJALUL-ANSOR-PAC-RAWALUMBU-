import { HadlorotBagian } from './hadlorotIstighotsahData';
import { BARZANJI_PART_1 } from './barzanjiPart1';
import { BARZANJI_PART_2 } from './barzanjiPart2';
import { BARZANJI_PART_3 } from './barzanjiPart3';

// Aggregating Muqaddimah + 18 Chapters + Mahallul Qiyam + Doa Maulid Al-Barzanji (Total 21 Bagian)
export const ALL_BARZANJI_SECTIONS = [
  ...BARZANJI_PART_1,
  ...BARZANJI_PART_2,
  ...BARZANJI_PART_3
];

export const MAULID_AL_BARZANJI_BAGIAN: HadlorotBagian = {
  id: 'bagian-5',
  number: 5,
  shortTitle: 'Maulid Al-Barzanji (Lengkap 18 Bab)',
  fullTitle: 'BAGIAN 5: MAULID AL-BARZANJI — MUKADDIMAH, 18 BAB, MAHALLUL QIYAM & DOA',
  subtitle: "Karya: As-Sayyid Ja'far bin Hasan bin Abdul Karim Al-Barzanji (Sumber: Kitab Maulid Al-Barzanji & Nahdlatul Ulama)",
  sections: ALL_BARZANJI_SECTIONS
};
