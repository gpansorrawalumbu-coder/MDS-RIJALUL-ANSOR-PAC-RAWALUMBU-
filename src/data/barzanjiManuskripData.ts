export interface ManuscriptSection {
  id: string;
  title: string;
  arabicTitle: string;
  pdfPage: number; // 1-indexed (1..41)
  bookPage: number; // Original printed page number in kitab (2..5, 38..74)
  group: 'dibai' | 'barzanji';
  badge?: string;
}

export const MANUSCRIPT_META = {
  title: 'Maulid Al-Barzanji (Manuskrip Asli)',
  arabicTitle: 'مَوْلِدُ الْبَرْزَنْجِيْ نَثْرًا',
  subtitle: 'Scan Naskah Kitab Asli Lengkap (41 Halaman)',
  author: "As-Sayyid Ja'far bin Hasan bin Abdul Karim Al-Barzanji",
  totalPages: 41,
  coverImage: '/assets/aistudio/1797603168886_fd16c87c.jpg',
  pagesBasePath: '/assets/manuskrip-barzanji',
};

export function getManuscriptPageImage(pdfPage: number): string {
  const safePage = Math.max(1, Math.min(MANUSCRIPT_META.totalPages, pdfPage));
  const padded = String(safePage).padStart(2, '0');
  return `${MANUSCRIPT_META.pagesBasePath}/page_${padded}.jpg`;
}

// Map 1-indexed PDF page number -> printed page number on the original manuscript
export function getOriginalBookPage(pdfPage: number): number {
  if (pdfPage <= 4) return pdfPage + 1; // PDF 1..4 => Book 2..5 (Diba'i opening)
  return pdfPage + 33; // PDF 5 => Book 38 (Qiyam Diba'i), PDF 6..41 => Book 39..74 (Barzanji Natsran)
}

export function toArabicDigits(num: number): string {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num)
    .split('')
    .map((ch) => digits[Number(ch)] ?? ch)
    .join('');
}

export const MANUSCRIPT_SECTIONS: ManuscriptSection[] = [
  // Pembuka: Maulid Ad-Diba'i (Hlm. 2–5 & 38)
  {
    id: 'ms-dibai-1',
    title: "Yâ Rabbi Shalli ‘alâ Muhammad",
    arabicTitle: 'يَا رَبِّ صَلِّ عَلَى مُحَمَّدْ (يُقْرَأُ قَبْلَ الْمَوْلِدِ)',
    pdfPage: 1,
    bookPage: 2,
    group: 'dibai',
    badge: 'Pembuka',
  },
  {
    id: 'ms-dibai-2',
    title: "Yâ Rasûlallâh Salâmun ‘Alaik",
    arabicTitle: 'يَا رَسُوْلَ اللهِ سَلَامٌ عَلَيْكَ',
    pdfPage: 2,
    bookPage: 3,
    group: 'dibai',
  },
  {
    id: 'ms-dibai-3',
    title: "Lanjutan Qasidah & Laqad Jâ'akum",
    arabicTitle: 'لَقَدْ جَاءَكُمْ رَسُوْلٌ مِنْ أَنْفُسِكُمْ',
    pdfPage: 3,
    bookPage: 4,
    group: 'dibai',
  },
  {
    id: 'ms-dibai-4',
    title: 'Pembukaan Diba’i (Alhamdulillâhil Qawiyyi)',
    arabicTitle: 'اَلْحَمْدُ لِلّٰهِ الْقَوِيِّ الْغَالِبِ',
    pdfPage: 4,
    bookPage: 5,
    group: 'dibai',
  },
  {
    id: 'ms-dibai-qiyam',
    title: "Mahallul Qiyam Diba’i (Thala‘al Badru ‘Alainâ)",
    arabicTitle: 'طَلَعَ الْبَدْرُ عَلَيْنَا (يُقْرَأُ عِنْدَ الْقِيَامِ)',
    pdfPage: 5,
    bookPage: 38,
    group: 'dibai',
    badge: 'Qiyam',
  },

  // Kitab Utama: Maulid Al-Barzanji Natsran (Hlm. 39–74)
  {
    id: 'ms-bz-1',
    title: "1. Abtadi’ul Imlâ’ (Pembukaan Barzanji)",
    arabicTitle: 'مَوْلِدُ الْبَرْزَنْجِي نَثْرًا — أَبْتَدِئُ الْإِمْلَاءَ',
    pdfPage: 6,
    bookPage: 39,
    group: 'barzanji',
    badge: 'Awal',
  },
  {
    id: 'ms-bz-2',
    title: '2. Wa Ba’du Fa Aqûlu (Nasab Mulia Nabi ﷺ)',
    arabicTitle: 'وَبَعْدُ فَأَقُوْلُ هُوَ سَيِّدُنَا مُحَمَّدٌ',
    pdfPage: 7,
    bookPage: 40,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-3',
    title: '3. Wa Lammâ Arâdallâhu (Kandungan Sayyidah Aminah)',
    arabicTitle: 'وَلَمَّا أَرَادَ اللهُ تَعَالَى إِبْرَازَ حَقِيْقَتِهِ',
    pdfPage: 10,
    bookPage: 43,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-4',
    title: '4. Wa Lammâ Tamma Syahrâni (Wafat Abdullah)',
    arabicTitle: 'وَلَمَّا تَمَّ مِنْ حَمْلِهِ شَهْرَانِ',
    pdfPage: 11,
    bookPage: 44,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-5',
    title: '5. Hadlara Ummahu (Kelahiran Nabi ﷺ & Qiyam)',
    arabicTitle: 'حَضَرَ أُمَّهُ لَيْلَةَ مَوْلِدِهِ آسِيَةُ وَمَرْيَمُ',
    pdfPage: 12,
    bookPage: 45,
    group: 'barzanji',
    badge: 'Maulid',
  },
  {
    id: 'ms-bz-6',
    title: '6. Wa Zhahara ‘Inda Wilâdatihi (Mukjizat Kelahiran)',
    arabicTitle: 'وَظَهَرَ عِنْدَ وِلَادَتِهِ خَوَارِقُ وَغَرَائِبُ غَيْبِيَّةٌ',
    pdfPage: 14,
    bookPage: 47,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-7',
    title: '7. Wa Ardla’athu Ummuhu (Penyusuan & Halimah)',
    arabicTitle: 'وَأَرْضَعَتْهُ أُمُّهُ أَيَّامًا ثُمَّ ثُوَيْبَةُ',
    pdfPage: 16,
    bookPage: 49,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-8',
    title: '8. Wa Kâna Yasyibbu (Masa Kecil & Belah Dada)',
    arabicTitle: 'وَكَانَ يَشِبُّ فِي الْيَوْمِ شَبَابَ الصَّبِيِّ فِي الشَّهْرِ',
    pdfPage: 17,
    bookPage: 50,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-9',
    title: '9. Wa Lammâ Balagha Arba’a Sinîn (Wafat Ibu)',
    arabicTitle: 'وَلَمَّا بَلَغَ أَرْبَعَ سِنِيْنَ',
    pdfPage: 19,
    bookPage: 52,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-10',
    title: '10. Perjalanan Dagang & Rahib Nasthura (25 Thn)',
    arabicTitle: 'وَلَمَّا بَلَغَ خَمْسًا وَعِشْرِيْنَ سَنَةً',
    pdfPage: 21,
    bookPage: 54,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-11',
    title: '11. Pernikahan & Renovasi Ka’bah (35 Thn)',
    arabicTitle: 'وَلَمَّا بَلَغَ خَمْسًا وَثَلَاثِيْنَ سَنَةً',
    pdfPage: 23,
    bookPage: 56,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-12',
    title: '12. Bi’tsah / Diangkat Menjadi Rasul (40 Thn)',
    arabicTitle: 'وَلَمَّا كَمُلَ لَهُ أَرْبَعُوْنَ سَنَةً',
    pdfPage: 25,
    bookPage: 58,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-13',
    title: '13. Awwalu Man Âmana (Sahabat Pertama Beriman)',
    arabicTitle: 'وَأَوَّلُ مَنْ آمَنَ بِهِ مِنَ الرِّجَالِ أَبُوْ بَكْرٍ',
    pdfPage: 26,
    bookPage: 59,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-14',
    title: '14. Tsumma Usriya Birûhihi (Isra’ & Mi’raj)',
    arabicTitle: 'ثُمَّ أُسْرِيَ بِرُوْحِهِ وَجَسَدِهِ يَقَظَةً',
    pdfPage: 29,
    bookPage: 62,
    group: 'barzanji',
    badge: "Isra' Mi'raj",
  },
  {
    id: 'ms-bz-15',
    title: '15. Dakwah Kabilah & Bai’at Aqabah',
    arabicTitle: 'ثُمَّ عَرَضَ نَفْسَهُ عَلَى الْقَبَائِلِ',
    pdfPage: 31,
    bookPage: 64,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-16',
    title: '16. Hijrah, Gua Tsur & Ummu Ma’bad',
    arabicTitle: 'وَمَرَّ بِقُدَيْدٍ عَلَى أُمِّ مَعْبَدٍ',
    pdfPage: 32,
    bookPage: 65,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-17',
    title: '17. Wa Kâna Akmala Nâsi (Sifat Fisik Nabi ﷺ)',
    arabicTitle: 'وَكَانَ أَكْمَلَ النَّاسِ خَلْقًا وَخُلُقًا',
    pdfPage: 34,
    bookPage: 67,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-18',
    title: '18. Wa Kâna Syadîdal Hayâ’ (Akhlak Mulia Nabi ﷺ)',
    arabicTitle: 'وَكَانَ شَدِيْدَ الْحَيَاءِ وَالتَّوَاضُعِ',
    pdfPage: 36,
    bookPage: 69,
    group: 'barzanji',
  },
  {
    id: 'ms-bz-doa',
    title: 'Doa Penutup (Allâhumma Yâ Bâsithal Yadaini)',
    arabicTitle: 'اَللّٰهُمَّ يَا بَاسِطَ الْيَدَيْنِ بِالْعَطِيَّةِ',
    pdfPage: 38,
    bookPage: 71,
    group: 'barzanji',
    badge: 'Doa',
  },
];

export function getActiveSectionForPage(pdfPage: number): ManuscriptSection {
  let active = MANUSCRIPT_SECTIONS[0];
  for (const sec of MANUSCRIPT_SECTIONS) {
    if (sec.pdfPage <= pdfPage) {
      active = sec;
    } else {
      break;
    }
  }
  return active;
}
