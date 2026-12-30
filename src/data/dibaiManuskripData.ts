export interface DibaiManuscriptSection {
  id: string;
  group: 'pembuka' | 'inti' | 'penutup';
  title: string;
  arabicTitle: string;
  pdfPage: number; // 1..38
  bookPage: number; // 1 (sampul) or 2..38 (kitab asli)
  badge?: string;
}

export const DIBAI_MANUSCRIPT_META = {
  title: "Maulid Ad-Diba’i (Versi Manuskrip Asli)",
  shortTitle: "Maulid Ad-Diba’i",
  arabicTitle: 'مَوْلِدُ الدِّيْبَعِيِّ',
  author: "Al-Imam Al-Jalil Abdurrahman Ad-Diba’i (w. 944 H)",
  publisher: 'Majmu‘ah Al-Mawalid — Salsabil Indonesia',
  totalPages: 38,
  coverImage: '/assets/aistudio/1797778211411_f7e45be4.png',
};

export function getDibaiPageImage(pdfPage: number): string {
  const clamped = Math.max(1, Math.min(DIBAI_MANUSCRIPT_META.totalPages, pdfPage));
  const padded = String(clamped).padStart(2, '0');
  return `/assets/manuskrip-dibai/page_${padded}.jpg`;
}

/**
 * Exact page mapping verified directly from the scanned kitab:
 * - PDF page 1: Sampul Majmu'ah Al-Mawalid
 * - PDF pages 2..38: Printed kitab pages ٢..٣٨ (1:1 mapping)
 */
export function getDibaiBookPage(pdfPage: number): number {
  return Math.max(1, Math.min(DIBAI_MANUSCRIPT_META.totalPages, pdfPage));
}

export function toArabicDigits(num: number): string {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num)
    .split('')
    .map((ch) => {
      const code = ch.charCodeAt(0) - 48;
      return code >= 0 && code <= 9 ? digits[code] : ch;
    })
    .join('');
}

export const DIBAI_MANUSCRIPT_SECTIONS: DibaiManuscriptSection[] = [
  // Pembuka
  {
    id: 'dibai-sampul',
    group: 'pembuka',
    title: 'Sampul Kitab Majmu‘ah Al-Mawalid',
    arabicTitle: 'مَجْمُوْعَةُ الْمَوَالِدِ — سَلْسَبِيْلَ إِنْدُوْنِيْسِيَا',
    pdfPage: 1,
    bookPage: 1,
    badge: 'Sampul',
  },
  {
    id: 'dibai-yarabbi',
    group: 'pembuka',
    title: 'Sholawat Pembuka: Yâ Rabbi Shalli ‘Alâ Muhammad',
    arabicTitle: 'يَا رَبِّ صَلِّ عَلَى مُحَمَّدْ (يُقْرَأُ قَبْلَ الْمَوْلِدِ)',
    pdfPage: 2,
    bookPage: 2,
    badge: 'Pembuka',
  },
  {
    id: 'dibai-yarasulallah',
    group: 'pembuka',
    title: 'Sholawat Pembuka II: Yâ Rasûlallâh Salâmun ‘Alaik',
    arabicTitle: 'يَا رَسُوْلَ اللهِ سَلَامٌ عَلَيْكَ',
    pdfPage: 3,
    bookPage: 3,
  },
  {
    id: 'dibai-laqadjaakum',
    group: 'pembuka',
    title: 'Ayat Pembuka: Laqad Jâ’akum Rasûlun',
    arabicTitle: 'لَقَدْ جَاءَكُمْ رَسُوْلٌ مِنْ أَنْفُسِكُمْ',
    pdfPage: 4,
    bookPage: 4,
  },

  // Inti Maulid Ad-Diba'i
  {
    id: 'dibai-alhamdulillah',
    group: 'inti',
    title: '1. Alhamdulillâhil Qawiyyil Ghâlib',
    arabicTitle: 'اَلْحَمْدُ لِلّٰهِ الْقَوِيِّ الْغَالِبِ',
    pdfPage: 5,
    bookPage: 5,
    badge: 'Mulai Maulid',
  },
  {
    id: 'dibai-fitartibi',
    group: 'inti',
    title: '2. Fî Tartîbi Tarkîbi Hâdzihil Qawâlib',
    arabicTitle: 'فِيْ تَرْتِيْبِ تَرْكِيْبِ هٰذِهِ الْقَوَالِبِ',
    pdfPage: 6,
    bookPage: 6,
  },
  {
    id: 'dibai-qila-adam',
    group: 'inti',
    title: '3. Nur Muhammad & Qîla Huwa Âdam / Nûh / Ibrâhîm',
    arabicTitle: 'قِيْلَ هُوَ آدَمُ • قِيْلَ هُوَ نُوْحٌ • قِيْلَ هُوَ إِبْرَاهِيْمُ',
    pdfPage: 7,
    bookPage: 7,
  },
  {
    id: 'dibai-qila-musa',
    group: 'inti',
    title: '4. Qîla Huwa Mûsâ / ‘Îsâ & Nasab Mulia ﷺ',
    arabicTitle: 'قِيْلَ هُوَ مُوْسَى • قِيْلَ هُوَ عِيْسَى',
    pdfPage: 8,
    bookPage: 8,
  },
  {
    id: 'dibai-shifat-nabi',
    group: 'inti',
    title: '5. Sifat Fisik & Mukjizat Baginda Nabi ﷺ',
    arabicTitle: 'فَجْرِيُّ الْجَبِيْنِ لَيْلِيُّ الذَّوَائِبِ',
    pdfPage: 9,
    bookPage: 9,
  },
  {
    id: 'dibai-shalatullah',
    group: 'inti',
    title: '6. Isrâ’ Mi‘râj & Shalâtullâhi Mâ Lâhat Kawâkib',
    arabicTitle: 'صَلَاةُ اللهِ مَا لَاحَتْ كَوَاكِبْ',
    pdfPage: 10,
    bookPage: 10,
    badge: 'Qasidah',
  },
  {
    id: 'dibai-hada-hadi',
    group: 'inti',
    title: '7. Qasidah: Hadâ Hâdis Surâ bismil Habâ’ib',
    arabicTitle: 'حَدٰى حَادِي السُّرٰى بِاسْمِ الْحَبَائِبْ',
    pdfPage: 11,
    bookPage: 11,
    badge: 'Qasidah',
  },
  {
    id: 'dibai-fasubhana',
    group: 'inti',
    title: '8. Fasubhâna Man Khashshahu ﷺ',
    arabicTitle: 'فَسُبْحَانَ مَنْ خَصَّهُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ',
    pdfPage: 13,
    bookPage: 13,
  },
  {
    id: 'dibai-awwalu-ma',
    group: 'inti',
    title: '9. Awwalu Mâ Nastaftihu (Pengantar Dua Hadits)',
    arabicTitle: 'أَوَّلُ مَا نَسْتَفْتِحُ بِإِيْرَادِ حَدِيْثَيْنِ',
    pdfPage: 14,
    bookPage: 14,
  },
  {
    id: 'dibai-hadits-1',
    group: 'inti',
    title: '10. Al-Hadîtsul Awwal (Riwayat Ibnu ‘Abbâs r.a.)',
    arabicTitle: 'الْحَدِيْثُ الْأَوَّلُ',
    pdfPage: 15,
    bookPage: 15,
  },
  {
    id: 'dibai-hadits-2',
    group: 'inti',
    title: '11. Al-Hadîtsuts Tsânî (Riwayat Ka‘bul Ahbâr)',
    arabicTitle: 'الْحَدِيْثُ الثَّانِي',
    pdfPage: 16,
    bookPage: 16,
  },
  {
    id: 'dibai-ahdhiru',
    group: 'inti',
    title: '12. Ahdhirû Qulûbakum (Hadirkanlah Hati Kalian)',
    arabicTitle: 'أَحْضِرُوْا قُلُوْبَكُمْ يَا مَعْشَرَ ذَوِي الْأَلْبَابِ',
    pdfPage: 19,
    bookPage: 19,
  },
  {
    id: 'dibai-fahtazza',
    group: 'inti',
    title: '13. Fahtazzal ‘Arsyu Tharabaw Wastibsyârâ',
    arabicTitle: 'فَاهْتَزَّ الْعَرْشُ طَرَبًا وَاسْتِبْشَارًا',
    pdfPage: 20,
    bookPage: 20,
  },
  {
    id: 'dibai-mahallul-qiyam-mark',
    group: 'inti',
    title: '14. Kelahiran Nabi ﷺ & Mahallul Qiyam',
    arabicTitle: 'وَضَعَتِ الْحَبِيْبَ (مَحَلُّ الْقِيَامِ)',
    pdfPage: 21,
    bookPage: 21,
    badge: 'Mahallul Qiyam',
  },
  {
    id: 'dibai-halimah',
    group: 'inti',
    title: '15. Pengasuhan Sayyidah Halîmah As-Sa‘diyyah',
    arabicTitle: 'مِنَ السَّعَادَةِ لِحَلِيْمَةَ بِنْتِ أَبِيْ ذُؤَيْبٍ',
    pdfPage: 23,
    bookPage: 23,
  },
  {
    id: 'dibai-syaqqul-bathn',
    group: 'inti',
    title: '16. Peristiwa Pembelahan Dada (Syaqqul Bathn)',
    arabicTitle: 'فَبَيْنَمَا هُوَ ذَاتَ يَوْمٍ • وَشَقُّوْا بَطْنَهُ',
    pdfPage: 24,
    bookPage: 24,
  },
  {
    id: 'dibai-malaikat',
    group: 'inti',
    title: '17. Kabar Gembira Para Malaikat & Kisah Kâhin',
    arabicTitle: 'فَقَالَتِ الْمَلَائِكَةُ يَا حَبِيْبَ الرَّحْمٰنِ',
    pdfPage: 25,
    bookPage: 25,
  },
  {
    id: 'dibai-akhlak',
    group: 'inti',
    title: '18. Akhlak & Budi Pekerti Mulia Nabi ﷺ',
    arabicTitle: 'وَكَانَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَحْسَنَ النَّاسِ خَلْقًا وَخُلُقًا',
    pdfPage: 28,
    bookPage: 28,
  },
  {
    id: 'dibai-waqila-qamar',
    group: 'inti',
    title: '19. Wajhuhul Qamar & Keistimewaan Lima Perkara',
    arabicTitle: 'وَقِيْلَ لِبَعْضِهِمْ كَأَنَّ وَجْهَهُ الْقَمَرُ',
    pdfPage: 31,
    bookPage: 31,
  },
  {
    id: 'dibai-ya-badratim',
    group: 'inti',
    title: '20. Qasidah: Yâ Badratimmin Hâza Kulla Kamâli',
    arabicTitle: 'يَا بَدْرَ تِمٍّ حَازَ كُلَّ كَمَالِ',
    pdfPage: 33,
    bookPage: 33,
    badge: 'Qasidah',
  },

  // Penutup
  {
    id: 'dibai-doa-penutup',
    group: 'penutup',
    title: 'Doa Penutup Maulid Ad-Diba’i',
    arabicTitle: 'دُعَاءُ مَوْلِدِ الدِّيْبَعِيِّ',
    pdfPage: 34,
    bookPage: 34,
    badge: 'Doa',
  },
  {
    id: 'dibai-subhana-rabbika',
    group: 'penutup',
    title: 'Penutup Doa (Subhâna Rabbika)',
    arabicTitle: 'سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ',
    pdfPage: 37,
    bookPage: 37,
  },
  {
    id: 'dibai-thalaal-badru',
    group: 'penutup',
    title: 'Mahallul Qiyam: Thala‘al Badru ‘Alainâ',
    arabicTitle: 'يُقْرَأُ عِنْدَ الْقِيَامِ — طَلَعَ الْبَدْرُ عَلَيْنَا',
    pdfPage: 38,
    bookPage: 38,
    badge: 'Mahallul Qiyam',
  },
];

export function getActiveDibaiSectionForPage(pdfPage: number): DibaiManuscriptSection {
  let active = DIBAI_MANUSCRIPT_SECTIONS[0];
  for (const sec of DIBAI_MANUSCRIPT_SECTIONS) {
    if (sec.pdfPage <= pdfPage) {
      active = sec;
    } else {
      break;
    }
  }
  return active;
}
