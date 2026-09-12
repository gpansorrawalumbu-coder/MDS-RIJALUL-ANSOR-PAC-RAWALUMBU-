import { BacaanItem, YasinVerse, TahlilSection, KitabItem, JadwalItem } from '../types';
import { RISALAH_ASWAJA_KITAB } from './risalahAswajaData';
import { FATHUL_QORIB_KITAB } from './fathulQoribData';

export const BACAAN_MDS_DATA: BacaanItem[] = [
  {
    id: 'bagian-1-hadlorot-an-nahdliyyah',
    title: 'BAGIAN 1: HADLOROT AN-NAHDLIYYAH (Tawasul Lengkap)',
    arabicTitle: 'حَضَرَاتُ النَّهْضِيَّةِ (التَّوَسُّلُ الْكَامِلُ)',
    category: 'Hadlorot',
    author: "PCNU Kota Bekasi — JATMAN Kota Bekasi | Idarah Syu'biyyah",
    description: 'Tawasul lengkap kepada Nabi Muhammad ﷺ, para nabi, rasul, sahabat, ulama, auliya, serta muassis Nahdlatul Ulama.',
    sections: [
      {
        title: 'Mukaddimah & Hamdalah',
        arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ\n\nالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ، حَمْدًا يُوَافِيْ نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ. يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِيْ لِجَلَالِ وَجْهِكَ الْكَرِيْمِ وَعَظِيْمِ سُلْطَانِكَ.\n\nوَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَأَصْحَابِهِ وَسَلِّمْ تَسْلِيْمًا كَثِيْرًا. أَمَّا بَعْدُ',
        latin: "Bismillâhir-rahmânir-rahîm. Alhamdulillâhi Robbil-'âlamîn, hamdan yuwâfî ni'amahû wa yukâfi-u mazîdah. Yâ Robbanâ lakal-hamdu kamâ yambaghî li-jalâli wajhikal-karîmi wa 'azhîmi sulthônik. Wash-sholâtu was-salâmu 'alâ sayyidinâ Muhammadin wa 'alâ âlihî wa ashhâbihî wa sallim taslîman katsîrô. Ammâ ba'du.",
        translation: "Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah Tuhan semesta alam, pujian yang mencukupi seluruh nikmat-Nya dan sebanding dengan tambahan karunia-Nya. Wahai Tuhan kami, bagi-Mu segala puji sebagaimana layaknya bagi keagungan Dzat-Mu yang mulia dan kebesaran kekuasaan-Mu."
      },
      {
        title: 'التَّوَسُّلُ الْأَوَّلُ — Kepada Nabi Muhammad ﷺ',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، وَإِلَى جَمِيْعِ أَزْوَاجِهِ وَآبَائِهِ وَأُمَّهَاتِهِ وَأَوْلَادِهِ وَذُرِّيَّاتِهِ وَأَهْلِ بَيْتِهِ الطَّاهِرِيْنَ، الْفَاتِحَةُ',
        latin: "Ilâ hadhratin-Nabiyyil-Musthafâ sayyidinâ Muhammadin shallallâhu 'alaihi wa sallam, wa ilâ jamî'i azwâjihî wa âbâ-ihî wa ummahâtihî wa awlâdihî wa dzurriyyâtihî wa ahli baitihith-thôhirîn, Al-Fâtihah.",
        translation: "Kepada haribaan Nabi yang terpilih, junjungan kami Nabi Muhammad ﷺ, dan kepada seluruh istri-istri beliau, ayah-ayah beliau, ibu-ibu beliau, putra-putri beliau, keturunan beliau, serta segenap ahlul baitnya yang suci, Al-Fatihah."
      },
      {
        title: 'التَّوَسُّلُ الثَّانِي — Kepada Para Nabi, Rasul, Wali, & Ulama',
        arabic: 'ثُمَّ إِلَى جَمِيْعِ أَرْوَاحِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ وَالْعُلَمَاءِ الْعَامِلِيْنَ وَالْفُقَهَاءِ وَالْمُحَدِّثِيْنَ وَالْقُرَّاءِ وَالْمُفَسِّرِيْنَ\n\nوَجَمِيْعِ الْمَلَائِكَةِ الْمُقَرَّبِيْنَ وَالْمُصْطَفِيْنَ فِي الدِّيْنِ الْمُخْلِصِيْنَ وَتَابِعِيْهِمْ بِإِحْسَانٍ إِلَى يَوْمِ الدِّيْنِ',
        latin: "Tsumma ilâ jamî'i arwâhi ikhwânihî minal-ambiyâ-i wal-mursalîn, wal-awliyâ-i wash-syuhadâ-i wash-shôlihîn, wash-shohâbati wat-tâbi'în, wal-'ulamâ-il-'âmilîn, wal-fuqohâ-i wal-muhadditsîn, wal-qurrâ-i wal-mufassirîn...",
        translation: "Kemudian kepada seluruh arwah saudara-saudara beliau dari kalangan para nabi, rasul, para wali, syuhada, shalihin, para sahabat, tabi'in, para ulama yang mengamalkan ilmunya..."
      },
      {
        title: 'التَّوَسُّلُ الثَّالِثُ — Kepada Khulafaur Rasyidin & 4 Imam Mazhab',
        arabic: 'وَنَخُصُّ حُصُوْصًا إِلَى أَرْوَاحِ الْخُلَفَاءِ الرَّاشِدِيْنَ: سَيِّدِنَا أَبِيْ بَكْرٍ الصِّدِّيْقِ، وَسَيِّدِنَا عُمَرَ بْنِ الْخَطَّابِ، وَسَيِّدِنَا عُثْمَانَ بْنِ عَفَّانَ، وَسَيِّدِنَا عَلِيَّ بْنِ أَبِيْ طَالِبٍ\n\nوَإِلَى أَرْوَاحِ الْأَئِمَّةِ الْأَرْبَعَةِ: الْإِمَامِ أَبِيْ حَنِيْفَةَ النُّعْمَانِ بْنِ ثَابِتٍ، وَالْإِمَامِ مَالِكِ بْنِ أَنَسٍ، وَالْإِمَامِ مُحَمَّدِ بْنِ إِدْرِيْسَ الشَّافِعِيِّ، وَالْإِمَامِ أَحْمَدَ بْنِ مُحَمَّدِ بْنِ حَنْبَلٍ، رَضِيَ اللهُ عَنْهُمْ أَجْمَعِيْنَ',
        latin: "Wa nakhushshu khushûshon ilâ arwâhil-khulafâ-ir-râsyidîn: sayyidinâ Abî Bakrish-Shiddîq, wa sayyidinâ 'Umarobnil-Khoththôb, wa sayyidinâ 'Utsmânabni 'Affân, wa sayyidinâ 'Aliyyibni Abî Thôlib...",
        translation: "Dan kami khususkan teristimewa kepada arwah Khulafaur Rasyidin... Serta kepada arwah Empat Imam Madzhab..."
      },
      {
        title: 'التَّوَسُّلُ الرَّابِعُ — Kepada Imam Ahlussunnah & Syekh Tarekat',
        arabic: 'وَإِلَى أَرْوَاحِ الشَّيْخِ أَبِي الْحَسَنِ الْأَشْعَرِيِّ، وَالشَّيْخِ أَبِيْ مَنْصُوْرٍ الْمَاتُرِيْدِيِّ\n\nوَإِلَى أَرْوَاحِ مَشَايِخِ الطَّرِيقَةِ: الشَّيْخِ أَبِي الْقَاسِمِ الْجُنَيْدِ الْبَغْدَادِيِّ، وَالشَّيْخِ أَبِيْ حَامِدٍ الْغَزَّالِيِّ، وَسَلْطَانِ الْأَوْلِيَاءِ الشَّيْخِ عَبْدِ الْقَادِرِ الْجَيْلَانِيِّ، وَالشَّيْخِ أَبِيْ يَزِيْدَ الْبِسْطَامِيِّ، وَالشَّيْخِ يُوْسُفَ الْهَمَدَانِيِّ، وَالشَّيْخِ مُحَمَّدْ بَهَاءِ الدِّيْنِ النَّقْشَبَنْدِيِّ، وَالشَّيْخِ أَحْمَدَ بْنِ عَلِيٍّ الرِّفَاعِيِّ، وَالشَّيْخِ إِبْرَاهِيْمَ الدَّسُوْقِيِّ، وَسَائِرِ الْمَشَايِخِ وَالْأَصْحَابِ وَالذُّرِّيَّاتِ وَالْأَزْوَاجِ وَالْأَقَارِبِ، قَدَّسَ اللهُ أَسْرَارَهُمْ وَنَفَعَنَا اللهُ بِعُلُوْمِهِمْ وَأَنْوَارِهِمْ وَأَمَدَنَا بِأَسْرَارِهِمْ وَتَفَحُّاتِهِمْ وَفَيُوْضَاتِهِمْ، وَأَعَادَ عَلَيْنَا مِنْ بَرَكَاتِهِمْ وَكَرَامَاتِهِمْ شَيْئًا لَنَا وَلَهُمُ الْفَاتِحَةُ',
        latin: "Wa ilâ arwâhisy-Syaikh Abil-Hasan Al-Asy'arî, wasy-Syaikh Abî Manshûr Al-Mâturîdî, wa ilâ arwâhi masyâyikhith-thorîqoh...",
        translation: "Dan kepada arwah Syaikh Abul Hasan Al-Asy'ari, Syaikh Abu Manshur Al-Maturidi, dan segenap Masyayikh Thariqah..."
      },
      {
        title: 'التَّوَسُّلُ الْخَامِسُ — Kepada Para Wali Allah di Berbagai Negeri',
        arabic: 'ثُمَّ إِلَى جَمِيْعِ أَرْوَاحِ أَوْلِيَاءِ اللهِ تَعَالَى مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا، فِي بَرِّهَا وَبَحْرِهَا، خُصُوْصًا جَمِيْعَ أَرْوَاحِ أَوْلِيَاءِ اللهِ فِي جَزِيْرَةِ الْعَرَبِ وَمِصْرَ وَالشَّامِ وَالْعِرَاقِ وَالْهِنْدِ وَالْبِنْدِ وَالْجَاوَةِ وَسَائِرِ الْبُلْدَانِ، الْفَاتِحَةُ',
        latin: "Tsumma ilâ jamî'i arwâhi awliyâ-illâhi ta'âlâ mim-masyâriqil-ardhi ilâ maghôribihâ...",
        translation: "Kemudian kepada seluruh arwah wali-wali Allah Ta'ala dari belahan bumi timur hingga barat, di darat maupun di laut..."
      },
      {
        title: 'التَّوَسُّلُ السَّادِسُ — Kepada Pendiri NU, Para Ulama, & Kiai NU',
        arabic: 'ثُمَّ إِلَى جَمِيْعِ أَرْوَاحِ مُؤَسِّسِيْ جَمْعِيَّةِ نَهْضَةِ الْعُلَمَاءِ وَمَشَايِخِهَا وَعُلَمَائِهَا وَالْمُنْتَسِبِيْنَ لَهَا مِنَ الْأَوَّلِيْنَ وَالْآخِرِيْنَ\n\nوَنَخُصُّ حُصُوْصًا إِلَى رُوْحِ الْمُؤَسِّسِ الْأَوَّلِ سَيِّدِنَا الْحَاجِّ مُحَمَّدْ هَاشِمْ أَشْعَرِيْ، وَالْحَاجِّ عَبْدِ الْوَهَّابْ حَسْبُ اللهِ، وَالْحَاجِّ شَرِيْفْ شَنْسُوْرِيْ، وَالْحَاجِّ أَسْعَدْ شَمْسُ الْعَارِفِيْنَ، وَالْحَاجِّ رَمْلِيْ تَمِيْمٍ، وَسَائِرِ الْكِيَاهِيْ وَالْعُلَمَاءِ الْعَامِلِيْنَ، قَدَّسَ اللهُ أَسْرَارَهُمْ وَنَفَعَنَا اللهُ بِعُلُوْمِهِمْ وَأَنْوَارِهِمْ وَأَمَدَنَا بِأَسْرَارِهِمْ وَتَفَحُّاتِهِمْ وَفَيُوْضَاتِهِمْ، وَأَعَادَ عَلَيْنَا مِنْ بَرَكَاتِهِمْ وَكَرَامَاتِهِمْ شَيْئًا لَنَا وَلَهُمُ الْفَاتِحَةُ',
        latin: "Tsumma ilâ jamî'i arwâhi mu-assisî Jam'iyyati Nahdlatil-'Ulamâ' wa masyâyikhihâ wa 'ulamâ-ihâ...",
        translation: "Kemudian kepada seluruh arwah pendiri Jam'iyyah Nahdlatul Ulama, para masyayikh, para ulama, dan mereka yang bernasab padanya..."
      },
      {
        title: 'التَّوَسُّلُ السَّابِعُ — Kepada Orang Tua, Keluarga, & Guru',
        arabic: 'ثُمَّ إِلَى آبَائِنَا وَأُمَّهَاتِنَا وَإِخْوَانِنَا وَأَخَوَاتِنَا وَأَزْوَاجِنَا وَأَوْلَادِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا وَأَخْوَالِنَا وَخَالَاتِنَا وَأَعْمَامِنَا وَعَمَّاتِنَا وَمَشَايِخِنَا وَأَسَاتِذَتِنَا وَمُعَلِّمِيْنَا فِي الدِّيْنِ\n\nوَإِلَى جَمِيْعِ أَرْوَاحِ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ الْأَحْيَاءِ مِنْهُمْ وَالْأَمْوَاتِ، شَيْءٌ لِلَّهِ لَهُمُ الْفَاتِحَةُ',
        latin: "Tsumma ilâ âbâ-inâ wa ummahâtinâ wa ikhwâninâ wa akhawâtinâ...",
        translation: "Kemudian kepada bapak-bapak kami, ibu-ibu kami, saudara-saudara lelaki dan perempuan kami, pasangan kami, anak-cucu kami..."
      },
      {
        title: 'شَلَاوَاتٌ وَاسْتِغْفَارٌ (٣×)',
        arabic: 'اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ (٣×)\n\nأَسْتَغْفِرُ اللهَ الْعَظِيْمَ الَّذِيْ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ وَأَتُوْبُ إِلَيْهِ (٣×)',
        latin: "Allâhumma sholli 'alâ sayyidinâ Muhammadin wa 'alâ âli sayyidinâ Muhammad (3x).\n\nAstaghfirullâhal-'azhîm alladzî lâ ilâha illâ huwal-hayyul-qoyyûmu wa atûbu ilaih (3x).",
        translation: "Ya Allah, limpahkanlah sholawat kepada junjungan kami Nabi Muhammad dan kepada keluarga junjungan kami Nabi Muhammad (3x).\n\nAku memohon ampun kepada Allah Yang Maha Agung, yang tiada Tuhan selain Dia Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya (3x).",
        counterMax: 3
      }
    ]
  },
  {
    id: 'bagian-2-istighotsah-kh-hasyim-asyari',
    title: "BAGIAN 2: ISTIGHOTSAH HADROTUS SYEIKH KH. HASYIM ASY'ARI",
    arabicTitle: 'اِسْتِغَاثَةُ حَضْرَةِ الشَّيْخِ كِيَاهِيْ هَاشِمْ أَشْعَرِيْ',
    category: 'Istighotsah',
    author: "Hadrotus Syeikh KH. M. Hasyim Asy'ari",
    description: "Asma'ul Husna dan rangkaian wirid doa istighotsah munajat pertolongan kepada Allah SWT.",
    sections: [
      {
        title: 'أَسْمَاءُ الْحُسْنَى — Dibaca 1 kali secara berurutan',
        arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ\n\nالرَّحْمَنُ، الرَّحِيْمُ، الْمَلِكُ، الْقُدُّوْسُ، السَّلَامُ، الْمُؤْمِنُ، الْمُهَيْمِنُ، الْعَزِيْزُ، الْجَبَّارُ، الْمُتَكَبِّرُ، الْخَالِقُ، الْبَارِئُ، الْمُصَوِّرُ، الْغَفَّارُ، الْقَهَّارُ، الْوَهَّابُ، الرَّزَّاقُ، الْفَتَّاحُ، الْعَلِيْمُ، الْقَابِضُ، الْبَاسِطُ، الْخَافِضُ، الرَّافِعُ، الْمُعِزُّ، الْمُذِلُّ، السَّمِيْعُ، الْبَصِيْرُ، الْحَكَمُ، الْعَدْلُ، اللَّطِيْفُ، الْخَبِيْرُ، الْحَلِيْمُ، الْعَظِيْمُ، الْغَفُوْرُ، الشَّكُوْرُ، الْعَلِيُّ، الْكَبِيْرُ، الْحَفِيْظُ، الْمُقِيْتُ، الْحَسِيْبُ، الْجَلِيْلُ، الْكَرِيْمُ، الرَّقِيْبُ، الْمُجِيْبُ، الْوَاسِعُ، الْحَكِيْمُ، الْوَدُوْدُ، الْمَجِيْدُ، الْبَاعِثُ، الشَّهِيْدُ، الْحَقُّ، الْوَكِيْلُ، الْقَوِيُّ، الْمَتِيْنُ، الْوَلِيُّ، الْحَمِيْدُ، الْمُحْصِي، الْمُبْدِئُ، الْمُعِيْدُ، الْمُحْيِيْ، الْمُمِيْتُ، الْحَيُّ، الْقَيُّوْمُ، الْوَاجِدُ، الْمَاجِدُ، الْوَاحِدُ، الْأَحَدُ، الصَّمَدُ، الْقَادِرُ، الْمُقْدِرُ، الْمُقَدِّمُ، الْمُؤَخِّرُ، الْأَوَّلُ، الْآخِرُ، الظَّاهِرُ، الْبَاطِنُ، الْوَالِي، الْمُتَعَالِي، التَّوَّابُ، الْمُنْتَقِمُ، الْعَفُوُّ، الرَّؤُوْفُ، مَالِكُ الْمُلْكِ، ذُو الْجَلَالِ وَالْإِكْرَامِ، الْمُقْسِطُ، الْجَامِعُ، الْغَنِيُّ، الْمُغْنِيْ، الْمَانِعُ، الضَّارُّ، النَّافِعُ، النُّوْرُ، الْهَادِيْ، الْبَدِيْعُ، الْبَاقِيْ، الْوَارِثُ، الرَّشِيْدُ، الصَّبُوْرُ',
        latin: "Bismillâhir-rahmânir-rahîm. Ar-Rahmânu, Ar-Rahîmu, Al-Maliku, Al-Quddûsu, As-Salâmu...",
        translation: "99 Nama-Nama Allah yang Maha Indah (Asma'ul Husna), dibaca berurutan 1 kali untuk membuka pintu mustajab doa."
      },
      {
        title: '١. أَسْتَغْفِرُ اللهَ الْعَظِيْمَ (٣×)',
        arabic: 'أَسْتَغْفِرُ اللهَ الْعَظِيْمَ الَّذِيْ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ وَأَتُوْبُ إِلَيْهِ (٣×)',
        latin: "Astaghfirullâhal-'azhîm alladzî lâ ilâha illâ huwal-hayyul-qoyyûmu wa atûbu ilaih (3x).",
        translation: "Aku memohon ampun kepada Allah Yang Maha Agung, yang tiada Tuhan selain Dia Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya (3x).",
        counterMax: 3
      },
      {
        title: '٢. لَا إِلَهَ إِلَّا اللهُ الْمَلِكُ الْقُدُّوْسُ (١١×)',
        arabic: 'لَا إِلَهَ إِلَّا اللهُ الْمَلِكُ الْقُدُّوْسُ (١١×)',
        latin: "Lâ ilâha illallâhul-malikul-quddûs (11x).",
        translation: "Tiada Tuhan selain Allah, Maharaja Yang Maha Suci (11x).",
        counterMax: 11
      },
      {
        title: '٣. يَا اللهُ يَا حَيُّ يَا قَيُّوْمُ (١١×)',
        arabic: 'يَا اللهُ يَا حَيُّ يَا قَيُّوْمُ، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ (١١×)',
        latin: "Yâ Allâhu yâ Hayyu yâ Qoyyûm, yâ Dzal-jalâli wal-ikrôm (11x).",
        translation: "Wahai Allah, wahai Dzat Yang Maha Hidup lagi Maha Berdiri Sendiri, wahai Dzat Pemilik Keagungan dan Kemuliaan (11x).",
        counterMax: 11
      },
      {
        title: '٤. بِسْمِ اللهِ بِعَوْنِ اللهِ، اللهُ يَا حَفِيْظُ (١١×)',
        arabic: 'بِسْمِ اللهِ بِعَوْنِ اللهِ، اللهُ يَا حَفِيْظُ (١١×)',
        latin: "Bismillâhi bi'awnillâh, Allâhu yâ Hafîzh (11x).",
        translation: "Dengan nama Allah, dengan pertolongan Allah, Allah wahai Dzat Yang Maha Menjaga (11x).",
        counterMax: 11
      },
      {
        title: '٥. إِلَهَنَا يَا سَيِّدَنَا (١١×)',
        arabic: 'إِلَهَنَا يَا سَيِّدَنَا أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِيْنَ — الظَّالِمِيْنَ — الْمُنَافِقِيْنَ (١١×)',
        latin: "Ilâhanâ yâ Sayyidanâ Anta mawlânâ fanshurnâ 'alal-qowmil-kâfirîn — azh-zhôlimîn — al-munâfiqîn (11x).",
        translation: "Wahai Tuhan kami, wahai Tuan kami, Engkaulah Penolong kami, maka tolonglah kami atas kaum kafir, kaum zalim, dan kaum munafik (11x).",
        counterMax: 11
      },
      {
        title: '٦. يَا حَنَّانُ، يَا مَنَّانُ، يَا دَيَّانُ (٩×)',
        arabic: 'يَا حَنَّانُ، يَا مَنَّانُ، يَا دَيَّانُ (٩×)',
        latin: "Yâ Hannân, yâ Mannân, yâ Dayyân (9x).",
        translation: "Wahai Dzat Yang Maha Pengasih, wahai Dzat Yang Maha Pemberi Karunia, wahai Dzat Yang Maha Membalas Kebajikan (9x).",
        counterMax: 9
      },
      {
        title: '٧. السَّلَامُ عَلَيْكُمْ يَا رِجَالَ الْغَيْبِ (٣×)',
        arabic: 'السَّلَامُ عَلَيْكُمْ يَا رِجَالَ الْغَيْبِ، يَا أَيُّهَا الْمَلَائِكَةُ الْمُقَرَّبُوْنَ، يَا خُدَّامَ الْقُرْآنِ وَالْإِسْلَامِ وَالْمُسْلِمِيْنَ، أَعِيْنُوْنَا وَانْصُرُوْنَا (٣×)',
        latin: "As-salâmu 'alaikum yâ rijâlal-ghoib, yâ ayyuhal-malâ-ikatul-muqorrobûn, yâ khuddâmal-Qur'âni wal-Islâmi wal-muslimîn, a'înûnâ wanshurnâ (3x).",
        translation: "Keselamatan semoga tercurah kepada kalian wahai para Rijalul Ghaib, wahai para malaikat yang didekatkan kepada Allah, wahai para pelayan Al-Qur'an, Islam, dan kaum muslimin, bantulah kami dan tolonglah kami (3x).",
        counterMax: 3
      },
      {
        title: '٨. لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ (٣×) & Doa Sapu Jagad',
        arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ (٣×)\n\nرَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
        latin: "Lâ hawla walâ quwwata illâ billâhil-'aliyyil-'azhîm (3x).\n\nRobbanâ âtinâ fid-dunyâ hasanah, wa fil-âkhiroti hasanah, wa qinâ 'adzâban-nâr.",
        translation: "Tiada daya dan kekuatan kecuali dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung (3x).\n\nWahai Tuhan kami, berikanlah kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami dari siksa neraka.",
        counterMax: 3
      }
    ]
  },
  {
    id: 'bagian-3-istighotsah-kh-romli-tamim',
    title: 'BAGIAN 3: ISTIGHOTSAH KH. ROMLI TAMIM',
    arabicTitle: 'اِسْتِغَاثَةُ كِيَاهِيْ رَمْلِيْ تَمِيْمٍ',
    category: 'Istighotsah',
    author: 'KH. Romli Tamim Rejoso Peterongan Jombang',
    description: 'Istighotsah An-Nahdliyyah masyhur karya KH. Romli Tamim, benteng perlindungan mukmin (Hishnul Mukmin) dan munajat keselamatan umat.',
    sections: [
      {
        title: 'Pembuka Hamdalah Nikmat Islam (٣×)',
        arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ\n\nالْحَمْدُ لِلَّهِ الَّذِيْ أَنْعَمَ عَلَيْنَا بِنِعَمِهِ وَهَدَانَا إِلَى دِيْنِ الْإِسْلَامِ (٣×)',
        latin: "Bismillâhir-rahmânir-rahîm. Alhamdulillâhil-ladzî an'ama 'alainâ bi-ni'amihî wa hadânâ ilâ dînil-Islâm (3x).",
        translation: "Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah yang telah melimpahkan anugerah nikmat-Nya kepada kita dan menunjuki kita kepada agama Islam (3x).",
        counterMax: 3
      },
      {
        title: 'الْبَسْمَلَةُ مَعَ الْقَصْدِ (٣×)',
        arabic: 'بِسْمِ اللهِ مَا شَاءَ اللهُ، لَا يَسُوْقُ الْخَيْرَ إِلَّا اللهُ (٣×)\n\nبِسْمِ اللهِ مَا شَاءَ اللهُ، لَا يَصْرِفُ السُّوْءَ إِلَّا اللهُ (٣×)\n\nبِسْمِ اللهِ مَا شَاءَ اللهُ، مَا كَانَ مِنْ نِعْمَةٍ فَمِنَ اللهِ (٣×)\n\nبِسْمِ اللهِ مَا شَاءَ اللهُ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ (٣×)',
        latin: "Bismillâhi mâ syâ-allâh, lâ yasûqul-khoiro illallâh (3x).\nBismillâhi mâ syâ-allâh, lâ yashrifus-sû-a illallâh (3x).\nBismillâhi mâ syâ-allâh, mâ kâna min ni'matin fa-minallâh (3x).\nBismillâhi mâ syâ-allâh, lâ hawla walâ quwwata illâ billâhil-'aliyyil-'azhîm (3x).",
        translation: "Dengan nama Allah, atas kehendak Allah, tidak ada yang mendatangkan kebaikan selain Allah (3x)...",
        counterMax: 3
      },
      {
        title: 'ثُمَّ يُقْرَأُ — Munajat Pembuka (٣×)',
        arabic: 'يَا رَحْمَٰنُ يَا رَحِيْمُ (٣×)\n\nأَسْتَغْفِرُ اللهَ الْعَظِيْمَ إِنَّهُ كَانَ غَفَّارًا (٣×)\n\nاَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ، قَدْ ضَاقَتْ حِيْلَتِيْ فَأَدْرِكْنِيْ يَا رَسُوْلَ اللهِ (٣×)',
        latin: "Yâ Rahmânu yâ Rahîm (3x).\nAstaghfirullâhal-'azhîm, innahû kâna Ghoffârô (3x).\nAllâhumma sholli 'alâ sayyidinâ Muhammad, qod dhôqot hîlatî fa-adriknî yâ Rosûlallâh (3x).",
        translation: "Wahai Dzat Yang Maha Pengasih, wahai Dzat Yang Maha Penyayang (3x). Aku memohon ampunan kepada Allah Yang Maha Agung... Ya Allah limpahkan sholawat kepada Nabi Muhammad...",
        counterMax: 3
      },
      {
        title: 'حِصْنُ الْمُؤْمِنِ — Benteng Perlindungan Orang Mukmin',
        arabic: 'حَصَنْتُ نَفْسِيْ وَأَهْلِيْ وَأَوْلَادِيْ وَجَمِيْعَ الْمُسْلِمِيْنَ بِالْحَيِّ الْقَيُّوْمِ الَّذِيْ لَا يَنَامُ وَلَا يَنْبَغِيْ لَهُ النَّوْمُ أَبَدًا، وَدَفَعْتُ عَنِّيْ وَعَنْهُمُ الْأَشْرَارَ بِسُلْطَانِ اللهِ الْقَاهِرِ عَلَى كُلِّ شَيْءٍ، وَاسْتَسْلَمْتُ نَفْسِيْ وَأَمْرِيْ إِلَى اللهِ خَالِقِ كُلِّ شَيْءٍ',
        latin: "Hashshontu nafsî wa ahlî wa awlâdî wa jamî'al-muslimîna bil-Hayyil-Qoyyûmil-ladzî lâ yanâmu wa lâ yambaghî lahun-nawmu abadâ...",
        translation: "Aku membentengi diriku, keluargaku, anak-anakku, dan seluruh kaum muslimin dengan perlindungan Dzat Yang Maha Hidup lagi Maha Berdiri Sendiri yang tidak pernah tidur..."
      },
      {
        title: 'الْمُنَاجَاةُ — Doa Keadilan & Keselamatan Umat',
        arabic: 'سَأَلْتُكَ يَا غَفَّارُ عَفْوًا وَتَوْبَةً، سَأَلْتُكَ يَا قَهَّارُ خُذْ بِيَدِيْ مِمَّنْ يُرِيْدُ لِيْ سُوْءًا وَأَذًى\n\nيَا جَبَّارُ يَا قَهَّارُ يَا ذَا الْبَطْشِ الشَّدِيْدِ، انْتَصِرْ لَنَا مِمَّنْ ظَلَمَنَا وَأَرَادَ بِنَا سُوْءًا، وَأَحْقِنْ دِمَاءَنَا وَدِمَاءَ الْمُسْلِمِيْنَ',
        latin: "Sa-altuka yâ Ghoffâru 'afwan wa taubah, sa-altuka yâ Qohhâru khudz biyadî mim-may-yurîdu lî sû-an wa adzâ...",
        translation: "Aku memohon kepada-Mu wahai Dzat Maha Pengampun maaf dan taubat... Wahai Dzat Yang Maha Perkasa, tolonglah kami menghadapi orang yang menzalimi kami..."
      },
      {
        title: 'Penutup Hauqalah & Sholawat (٣×)',
        arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ (٣×)\n\nرَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ\n\nوَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَأَصْحَابِهِ وَسَلِّمَ، وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ',
        latin: "Lâ hawla walâ quwwata illâ billâhil-'aliyyil-'azhîm (3x).\nRobbanâ âtinâ fid-dunyâ hasanah, wa fil-âkhiroti hasanah, wa qinâ 'adzâban-nâr.\nWa shollallâhu 'alâ sayyidinâ Muhammadin wa 'alâ âlihî wa ashhâbihî wa sallam, wal-hamdulillâhi Robbil-'âlamîn.",
        translation: "Tiada daya dan tiada kekuatan kecuali dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung (3x). Wahai Tuhan kami, berikanlah kami kebaikan di dunia dan kebaikan di akhirat... Dan segala puji bagi Allah Tuhan semesta alam.",
        counterMax: 3
      }
    ]
  },
  {
    id: 'bagian-4-rotib-syaikhona-kholil',
    title: 'Rotib Syaikhona Kholil Bangkalan',
    arabicTitle: 'رَاتِبُ شَيْخِنَا خَلِيْل بَنْجْكَالَانْ',
    category: 'Ratib',
    author: 'KH. Muhammad Kholil bin Yasin — Kepang, Bangkalan',
    description: 'Rotib wirid istighfar, dzikir pengagungan Arsy, tasbih semesta, shalawat penyingkap perkara, doa safar & ma\'rifat karya Mahaguru Ulama Syaikhona Kholil Bangkalan.',
    sections: [
      {
        title: 'الْمُقَدِّمَةُ — Pembuka & Hamdalah',
        arabic: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ\n\nأَعُوْذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ\n\nالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ، حَمْدًا كَثِيْرًا طَيِّبًا مُبَارَكًا فِيْهِ، يُحِبُّ اللهُ أَنْ يُحْمَدَ بِهَا وَيَرْضَى لِمَنْ حَمِدَهُ بِهَا. وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ خَيْرِتِهِ مِنْ خَلْقِهِ، وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ تَسْلِيْمًا كَثِيْرًا. أَمَّا بَعْدُ',
        latin: "Bismillâhir-rahmânir-rahîm. A'ûdzu billâhi minasy-syaithônir-rojîm. Alhamdulillâhi Robbil-'âlamîn, hamdan katsîron thoyyiban mubârokan fîh, yuhibbullâhu an yuhmada bihâ wa yardhâ liman hamidahû bihâ. Wash-sholâtu was-salâmu 'alâ sayyidinâ Muhammadin khoirotihî min kholqih, wa 'alâ âlihî wa shohbihî wa sallim taslîman katsîrô. Ammâ ba'du.",
        translation: "Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Aku berlindung kepada Allah dari godaan setan yang terkutuk. Segala puji bagi Allah Tuhan semesta alam, pujian yang banyak, baik, lagi penuh keberkahan, yang Allah cintai pujian tersebut dan meridhai orang yang memuji-Nya dengannya. Shalawat dan salam semoga tercurah limpahkan kepada junjungan kami Nabi Muhammad, makhluk pilihan terbaik-Nya, serta keluarga dan para sahabatnya, dengan keselamatan yang melimpah ruah. Amma ba'du."
      },
      {
        title: '📿 أَوَّلًا: الِاسْتِغْفَارُ — ١. أَسْتَغْفِرُ اللهَ الْعَظِيْمَ (٣×)',
        arabic: 'أَسْتَغْفِرُ اللهَ الْعَظِيْمَ الَّذِيْ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ وَأَتُوْبُ إِلَيْهِ (٣×)',
        latin: "Astaghfirullâhal-'azhîm alladzî lâ ilâha illâ huwal-hayyul-qoyyûmu wa atûbu ilaih (3x).",
        translation: "Aku memohon ampunan kepada Allah Yang Maha Agung, yang tiada Tuhan selain Dia Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya (3x).",
        counterMax: 3
      },
      {
        title: '٢. التَّسْبِيْحُ وَالتَّحْمِيْدُ وَالتَّهْلِيْلُ وَالْحَوْقَلَةُ (٣×)',
        arabic: 'سُبْحَانَ اللهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ (٣×)',
        latin: "Subhânallâhi wal-hamdulillâhi walâ ilâha illallâhu wallâhu akbar, walâ hawla walâ quwwata illâ billâhil-'aliyyil-'azhîm (3x).",
        translation: "Maha Suci Allah, segala puji bagi Allah, tiada Tuhan selain Allah, dan Allah Maha Besar, serta tiada daya dan upaya kecuali dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung (3x).",
        counterMax: 3
      },
      {
        title: '٣. تَهْلِيْلُ رَبِّ الْعَرْشِ الْعَظِيْمِ (٣×)',
        arabic: 'لَا إِلَهَ إِلَّا اللهُ رَبُّ الْعَرْشِ الْعَظِيْمِ (٣×)',
        latin: "Lâ ilâha illallâhu Robbul-'arsyil-'azhîm (3x).",
        translation: "Tiada Tuhan selain Allah, Tuhan Pemilik Singgasana yang Maha Agung (3x).",
        counterMax: 3
      },
      {
        title: '٤. تَهْلِيْلُ رَبِّ السَّمَاوَاتِ وَالْأَرْضِ (٣×)',
        arabic: 'لَا إِلَهَ إِلَّا اللهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيْمِ (٣×)',
        latin: "Lâ ilâha illallâhu Robbus-samâwâti wa Robbul-ardhi wa Robbul-'arsyil-karîm (3x).",
        translation: "Tiada Tuhan selain Allah, Tuhan Penguasa langit-langit, Tuhan Penguasa bumi, dan Tuhan Pemilik Singgasana yang Mulia (3x).",
        counterMax: 3
      },
      {
        title: '٥. تَسْبِيْحُ السَّمَاوَاتِ السَّبْعِ (٣×)',
        arabic: 'سُبْحَانَ اللهِ رَبِّ السَّمَاوَاتِ السَّبْعِ وَرَبِّ الْعَرْشِ الْعَظِيْمِ (٣×)',
        latin: "Subhânallâhi Robbis-samâwâtis-sab'i wa Robbil-'arsyil-'azhîm (3x).",
        translation: "Maha Suci Allah Tuhan Penguasa tujuh lapis langit dan Tuhan Pemilik Singgasana yang Maha Agung (3x).",
        counterMax: 3
      },
      {
        title: '٦. تَسْبِيْحُ رَبِّ الْخَلَائِقِ كُلِّهَا (٣×)',
        arabic: 'سُبْحَانَ اللهِ رَبِّ الْخَلَائِقِ كُلِّهَا (٣×)',
        latin: "Subhânallâhi Robbil-kholâ-iqi kullihâ (3x).",
        translation: "Maha Suci Allah Tuhan Pencipta seluruh makhluk ciptaan-Nya (3x).",
        counterMax: 3
      },
      {
        title: '٧. سُبْحَانَ اللهِ وَبِحَمْدِهِ سُبْحَانَ اللهِ الْعَظِيْمِ (٣٣×)',
        arabic: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ سُبْحَانَ اللهِ الْعَظِيْمِ (٣٣×)',
        latin: "Subhânallâhi wa bihamdihî subhânallâhil-'azhîm (33x).",
        translation: "Maha Suci Allah dengan memuji-Nya, Maha Suci Allah Yang Maha Agung (33x).",
        counterMax: 33
      },
      {
        title: '٨. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ (٣٣×)',
        arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ (٣٣×)',
        latin: "Alhamdulillâhi Robbil-'âlamîn (33x).",
        translation: "Segala puji bagi Allah Tuhan semesta alam (33x).",
        counterMax: 33
      },
      {
        title: '٩. اللهُ أَكْبَرُ (٣٣×)',
        arabic: 'اللهُ أَكْبَرُ (٣٣×)',
        latin: "Allâhu akbar (33x).",
        translation: "Allah Maha Besar (33x).",
        counterMax: 33
      },
      {
        title: '١٠. تَهْلِيْلُ التَّوْحِيْدِ (١٠×)',
        arabic: 'لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ (١٠×)',
        latin: "Lâ ilâha illallâhu wahdahû lâ syarîka lah, lahul-mulku wa lahul-hamdu wa huwa 'alâ kulli syai-in qodîr (10x).",
        translation: "Tiada Tuhan selain Allah Yang Maha Esa, tiada sekutu bagi-Nya. Bagi-Nya segala kerajaan dan bagi-Nya segala puji, dan Dia Maha Kuasa atas segala sesuatu (10x).",
        counterMax: 10
      },
      {
        title: '١١. حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ (٧×)',
        arabic: 'حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ، نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيْرُ (٧×)',
        latin: "Hasbunallâhu wa ni'mal-wakîl, ni'mal-mawlâ wa ni'man-nashîr (7x).",
        translation: "Cukuplah Allah bagi kami dan Dia adalah sebaik-baik Pelindung, sebaik-baik Penolong dan sebaik-baik Pembela (7x).",
        counterMax: 7
      },
      {
        title: '١٢. الْحَوْقَلَةُ (٧×)',
        arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ (٧×)',
        latin: "Lâ hawla walâ quwwata illâ billâhil-'aliyyil-'azhîm (7x).",
        translation: "Tiada daya dan tiada upaya kecuali dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung (7x).",
        counterMax: 7
      },
      {
        title: '📿 ثَانِيًا: الصَّلَاةُ عَلَى النَّبِيِّ ﷺ — Shalawat Penyingkap Segala Perkara & Hajat',
        arabic: 'اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُجَلِّيْ لَنَا بِهَا الْأُمُوْرَ، وَتَكْشِفُ لَنَا بِهَا الْغُرُوْرَ، وَتَقْضِيْ لَنَا بِهَا الْحَاجَاتِ، وَتُنَجِّيْنَا بِهَا مِنَ الْكُرُبَاتِ وَالْآفَاتِ، وَتُطَهِّرُنَا بِهَا مِنَ السَّيِّئَاتِ، وَتَرْفَعُ لَنَا بِهَا الدَّرَجَاتِ، وَتُبَيِّنُ لَنَا بِهَا الْخَيْرَاتِ، وَتَغْفِرُ لَنَا بِهَا الذَّنُوْبَ وَالْخَطِيْئَاتِ، وَتُوَفِّقُنَا بِهَا لِمَرْضَاتِ رَبِّنَا، وَتُجِيْرُنَا بِهَا مِنْ عَذَابِ النَّارِ، وَتَجْعَلُنَا بِهَا مِنْ عِبَادِكَ الصَّالِحِيْنَ الَّذِيْنَ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُوْنَ',
        latin: "Allâhumma sholli 'alâ sayyidinâ Muhammadin sholâtan tujallî lanâ bihal-umûr, wa taksyifu lanâ bihal-ghurûr, wa taqdhî lanâ bihal-hâjât, wa tunajjînâ bihâ minal-kurubâti wal-âfât, wa tuthohhirunâ bihâ minas-sayyi-ât, wa tarfa'u lanâ bihad-darojât, wa tubayyinu lanâ bihal-khoirôt, wa taghfiru lanâ bihadz-dzunûba wal-khothî-ât, wa tuwaffiqunâ bihâ li-mardhâti Robbinâ, wa tujîrunâ bihâ min 'adzâbin-nâr, wa taj'alunâ bihâ min 'ibâdikas-shôlihînal-ladzîna lâ khowfun 'alaihim walâ hum yahzanûn.",
        translation: "Ya Allah limpahkanlah shalawat kepada junjungan kami Nabi Muhammad, shalawat yang dengannya Engkau menyingkapkan terang segala urusan kami, menghilangkan tipu daya dari kami, memenuhi hajat-hajat kami, menyelamatkan kami dari kesulitan dan marabahaya, menyucikan kami dari kesalahan, mengangkat derajat kami, menampakkan kebaikan-kebaikan bagi kami, mengampuni dosa dan kekeliruan kami, memberi taufiq menuju keridhaan Tuhan kami, menyelamatkan kami dari siksa neraka, dan menjadikan kami tergolong hamba-hamba-Mu yang saleh yang tiada rasa takut atas mereka dan tiada bersedih hati."
      },
      {
        title: 'Shalawat Ahli Ilmu Lahir & Batin',
        arabic: 'اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تَجْعَلُنَا بِهَا مِنْ أَهْلِ الْعِلْمِ ظَاهِرًا وَبَاطِنًا، وَتَحْشُرُنَا بِعِبَادِكَ الصَّالِحِيْنَ فِي دُنْيَانَا وَأُخْرَانَا، وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ',
        latin: "Allâhumma sholli 'alâ sayyidinâ Muhammadin sholâtan taj'alunâ bihâ min ahlil-'ilmi zhôhiron wa bâthinâ, wa tahsyurunâ bi-'ibâdikas-shôlihîna fî dunyânâ wa ukhrônâ, wa 'alâ âlihî wa shohbihî wa sallim.",
        translation: "Ya Allah limpahkanlah shalawat kepada junjungan kami Nabi Muhammad, shalawat yang dengannya Engkau menjadikan kami tergolong ahli ilmu baik lahir maupun batin, menghimpun kami bersama hamba-hamba-Mu yang saleh di dunia dan akhirat kami, serta kepada keluarga dan sahabatnya dan berikanlah keselamatan."
      },
      {
        title: '📿 ثَالِثًا: الدُّعَاءُ — Doa Kemudahan, Ziarah Haramain & Ma\'rifat',
        arabic: 'اَللَّهُمَّ يَسِّرْ وَلَا تُعَسِّرْ، وَأَتِمِّ بِالْخَيْرِ فِي الدُّنْيَا وَالْآخِرَةِ\n\nاَللَّهُمَّ يَسِّرْ لَنَا وَبَلِّغْنَا زِيَارَةَ مَكَّةَ وَالْمَدِيْنَةَ وَالْمَسْجِدِ الْحَرَامِ، وَارْزُقْنَا السَّلَامَةَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، بِجَاهِ سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ\n\nاَللَّهُمَّ يَا رَحْمٰنُ يَا رَحِيْمُ، أَكْرِمْنَا بِمَعْرِفَتِكَ وَمَعْرِفَةِ نَبِيِّكَ سَيِّدِنَا مُحَمَّدٍ، وَأَكْرِمْنَا بِمُتَابَعَتِهِ، وَاجْعَلْنَا مِنْ أَحْبَابِهِ وَأَصْحَابِهِ وَأَتْبَاعِهِ، وَتَوَفَّنَا عَلَى دِيْنِهِ، وَاحْشُرْنَا فِي زُمْرَتِهِ، وَأَوْرِدْنَا حَوْضَهُ، وَاسْقِنَا مِنْ كَوْثَرِهِ، وَأَدْخِلْنَا الْجَنَّةَ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِيْنَ\n\nاَللَّهُمَّ افْتَحْ عَلَيْنَا حِكْمَتَكَ وَانْشُرْ عَلَيْنَا رَحْمَتَكَ مِنْ خَزَائِنِ رَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِيْنَ',
        latin: "Allâhumma yassir walâ tu'assir, wa atimm bil-khoiri fid-dunyâ wal-âkhiroh.\n\nAllâhumma yassir lanâ wa ballighnâ ziyârota Makkata wal-Madînata wal-Masjidil-Harôm, warzuqnâs-salâmata wal-'âfiyata fid-dunyâ wal-âkhiroh, bi-jâhi sayyidinâ Muhammadin shallallâhu 'alaihi wa sallam.\n\nAllâhumma yâ Rahmânu yâ Rahîm, akrimnâ bi-ma'rifatik wa ma'rifati Nabiyyika sayyidinâ Muhammad, wa akrimnâ bi-mutâba'atih, waj'alnâ min ahbâbihî wa ashhâbihî wa atbâ'ih, wa tawaffanâ 'alâ dînih, wahsyurnâ fî zumratih, wa awridnâ hawdhoh, wasqinâ min kawtsarih, wa adkhilnal-jannata bi-rohmatika yâ Arhamar-Rôhimîn.\n\nAllâhummaftah 'alainâ hikmatak wansyur 'alainâ rohmatak min khozâ-ini rohmatika yâ Arhamar-Rôhimîn.",
        translation: "Ya Allah mudahkanlah dan jangan Engkau persulit, dan sempurnakanlah dengan kebaikan di dunia dan di akhirat. Ya Allah mudahkanlah bagi kami dan sampaikanlah kami untuk menziarahi Makkah, Madinah, dan Masjidil Haram, serta anugerahkanlah kami keselamatan dan kesehatan di dunia dan akhirat, dengan kemuliaan junjungan kami Nabi Muhammad ﷺ. Ya Allah wahai Yang Maha Pengasih lagi Maha Penyayang, muliakanlah kami dengan mengenal-Mu dan mengenal Nabi-Mu junjungan kami Nabi Muhammad... Dan masukkanlah kami ke surga dengan rahmat-Mu wahai Dzat Yang Maha Pengasih dari segala yang mengasihi."
      },
      {
        title: 'Penutup & Fatihah lil Muallif Syaikhona Kholil',
        arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ\n\nسُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ، وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ، وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ\n\nبِسْمِ اللهِ الْفَاتِحَةُ لِوَجْهِ اللهِ الْكَرِيْمِ، وَلِرَسُوْلِهِ سَيِّدِنَا مُحَمَّدٍ، وَلِمُؤَلِّفِ هَذَا الرَّوْتِبِ سَيِّدِنَا الشَّيْخِ مُحَمَّدْ خَلِيْلِ بْنِ يَاسِيْنَ، وَلِجَمِيْعِ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ، الْفَاتِحَةُ',
        latin: "Robbanâ âtinâ fid-dunyâ hasanah, wa fil-âkhiroti hasanah, wa qinâ 'adzâban-nâr.\n\nSubhâna Robbika Robbil-'izzati 'ammâ yashifûn, wa salâmun 'alal-mursalîn, wal-hamdulillâhi Robbil-'âlamîn.\n\nBismillâhil-Fâtihah li-wajhillâhil-karîm, wa li-Rosûlihî sayyidinâ Muhammad, wa li-mu-allifi hâdzar-rôtibi sayyidinas-Syaikh Muhammad Kholîlibni Yâsîn, wa li-jamî'il-muslimîna wal-muslimât, Al-Fâtihah.",
        translation: "Wahai Tuhan kami, berikanlah kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami dari siksa neraka. Maha Suci Tuhanmu Pemilik Kemuliaan dari apa yang mereka sifatkan, keselamatan semoga tercurah kepada para Rasul, dan segala puji bagi Allah Tuhan semesta alam. Dengan nama Allah, Al-Fatihah demi Dzat Allah Yang Maha Mulia, dan bagi Rasul-Nya junjungan kami Nabi Muhammad, dan bagi penyusun Ratib ini junjungan kami Syaikh Muhammad Kholil bin Yasin, serta bagi seluruh kaum muslimin dan muslimat, Al-Fatihah."
      }
    ]
  }
];

export { SURAT_YASIN_VERSES, SURAT_YASIN_BASMALAH } from './yasinData';

export const DOA_SETELAH_YASIN = {
  title: 'Doa Setelah Membaca Surat Yasin',
  arabicTitle: 'دُعَاءُ بَعْدَ قِرَاءَةِ سُوْرَةِ يٰسٓ',
  arabic: `بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ
اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ، حَمْدَ الشَّاكِرِيْنَ، حَمْدَ النَّاعِمِيْنَ، حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ. يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ الْكَرِيْمِ وَعَظِيْمِ سُلْطَانِكَ.

اَللّٰهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِيْنَا بِهَا مِنْ جَمِيْعِ الْأَهْوَالِ وَالْآفَاتِ، وَتَقْضِي لَنَا بِهَا جَمِيْعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيْعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيْعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ.

اَللّٰهُمَّ إِنَّا نَسْتَحْفِظُكَ وَنَسْتَوْدِعُكَ أَدْيَانَنَا وَأَنْفُسَنَا وَأَهْلَنَا وَأَوْلَادَنَا وَأَمْوَالَنَا وَكُلَّ شَيْءٍ أَعْطَيْتَنَا. اَللّٰهُمَّ اجْعَلْنَا فِي كَنَفِكَ وَأَمَانِكَ وَجِوَارِكَ وَعِيَاذِكَ مِنْ كُلِّ شَيْطَانٍ مَرِيْدٍ، وَجَبَّارٍ عَنِيْدٍ، وَذِي عَيْنٍ، وَذِي بَغْيٍ، وَمِنْ شَرِّ كُلِّ ذِي شَرٍّ، إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ.

اَللّٰهُمَّ جَمِّلْنَا بِالْعَافِيَةِ وَالسَّلَامَةِ، وَحَقِّقْنَا بِالتَّقْوَى وَالْإِسْتِقَامَةِ، وَأَعِذْنَا مِنْ مُوْجِبَاتِ النَّدَامَةِ فِي الْحَالِ وَالْمَآلِ، إِنَّكَ سَمِيْعُ الدُّعَاءِ.

وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِيْنَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ.`,
  latin: `Bismillâhir-rohmânir-rohîm. Alhamdulillâhi Robbil-\'âlamîn, hamdan syâkirîn hamdan nâ\'imîn, hamday-yuwâfî ni\'amahû wa yukâfi-u mazîdah. Yâ Robbanâ lakal-hamdu kamâ yambaghî lijalâli wajhikal-karîmi wa \'azhîmi sulthônik.
Allâhumma sholli wa sallim \'alâ Sayyidinâ Muhammad, sholâtan tunjînâ bihâ min jamî\'il-ahwâli wal-âfât, wa taqdhî lanâ bihâ jamî\'al-hâjât, wa tuthohhirunâ bihâ min jamî\'is-sayyi-ât, wa tarfa\'unâ bihâ \'indaka a\'lad-darojât, wa tuballighunâ bihâ aqshol-ghôyât min jamî\'il-khoirôti fil-hayâti wa ba\'dal-mamât.
Allâhumma innâ nastahfidhuka wa nastaudi\'uka adyânanâ wa anfusanâ wa ahlanâ wa aulâdanâ wa amwâlanâ wa kulla syai-in a\'thaitanâ. Allâhummaj\'alnâ fî kanafik wa amânik wa jiwârik wa \'iyâdzik min kulli syaithônim-marîd, wa jabbârin \'anîd, wa dzî \'ain, wa dzî baghy, wa min syarri kulli dzî syarr, innaka \'alâ kulli syai-in Qodîr...`,
  translation: `Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah Tuhan semesta alam, pujian orang-orang yang bersyukur, pujian yang sepadan dengan nikmat-nikmat-Nya dan melimpah. Ya Tuhan kami, bagi-Mu segala puji sebagaimana layaknya bagi keagungan wajah-Mu dan kebesaran kekuasaan-Mu. Ya Allah limpahkanlah shalawat dan salam kepada junjungan kami Nabi Muhammad, shalawat yang menyelamatkan kami dari segala marabahaya, memenuhi segala hajat kami, menyucikan kami dari kesalahan, dan mengangkat derajat kami di sisi-Mu. Ya Allah, kami mohon penjagaan dan menitipkan kepada-Mu agama kami, jiwa kami, keluarga kami, anak-anak kami, harta kami, dan segala yang telah Engkau karuniakan kepada kami...`
};

export const DOA_KHUSUSON_ARWAH = {
  title: 'Doa Khususon Ahli Kubur (Tahlil NU)',
  arabicTitle: 'دُعَاءُ خُصُوْصًا لِأَهْلِ الْقُبُوْرِ',
  arabic: `اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ.
اَللّٰهُمَّ أَنْزِلِ الرَّحْمَةَ وَالْمَغْفِرَةَ عَلَى أَهْلِ الْقُبُوْرِ مِنْ أَهْلِ لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَسُوْلُ اللهِ.
اَللّٰهُمَّ أَرِنَا الْحَقَّ حَقًّا وَارْزُقْنَا اتِّبَاعَهُ، وَأَرِنَا الْبَاطِلَ بَاطِلًا وَارْزُقْنَا اجْتِنَابَهُ.
رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.
سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ، وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ.`,
  latin: `Allâhummaghfir lahum warhamhum wa \'âfihim wa\'fu \'anhum. Allâhumma anzilir-rohmata wal-maghfirota \'alâ ahlil-qubûri min ahli Lâ ilâha illallâhu Muhammadur-Rosûlullâh. Allâhumma arinal-haqqo haqqow-warzuqnattibâ\'ah, wa arinal-bâthila bâthilaw-warzuqnajtinâbah. Robbanâ âtinâ fiddunyâ hasanah wa fil-âkhiroti hasanataw-wa qinâ \'adzâban-nâr. Subhâna Robbika Robbil-\'izzati \'ammâ yashifûn, wa salâmun \'alal-mursalîn, wal-hamdulillâhi Robbil-\'âlamîn.`,
  translation: `Ya Allah ampunilah mereka, rahmatilah mereka, berikanlah keselamatan dan maafkanlah kesalahan mereka. Ya Allah turunkanlah rahmat dan ampunan bagi ahli kubur yang beriman kepada Lâ ilâha illallâh Muhammadur Rasûlullâh. Ya Tuhan kami, berikanlah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari siksa api neraka.`
};

export const TAHLIL_SECTIONS: TahlilSection[] = [
  {
    number: 1,
    title: 'Pengantar Al-Fatihah Hadlarah',
    arabic: 'إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَآلِهِ وَأَزْوَاجِهِ وَذُرِّيَّاتِهِ وَأَهْلِ بَيْتِهِ الْكِرَامِ، الْفَاتِحَة...',
    latin: 'Ilâ hadhratin-nabiyyil-mushthofâ Muhammadin shollallâhu \'alaihi wasallama wa âlihî wa azwâjihî wa dzurriyyâtihî wa ahli baitihil-kirôm, Al-Fâtihah...',
    translation: 'Kepada yang mulia Nabi pilihan Muhammad SAW, segenap keluarga, istri-istri, keturunan, dan ahli baitnya yang mulia, (bacalah) Al-Fatihah...'
  },
  {
    number: 2,
    title: 'Hadlarah Para Ulama, Auliya & Muassis NU',
    arabic: 'ثُمَّ إِلَى أَرْوَاحِ سَادَاتِنَا الْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ، وَخُصُوْصًا مُؤَسِّسِي جَمْعِيَّةِ نَهْضَةِ الْعُلَمَاءِ حَضْرَةَ الشَّيْخِ كِيَاهِيْ هَاشِمْ أَشْعَرِيْ، وَمَشَايِخِ كَرَامَاتِ سِلِسِلَةِ عُلَمَاءِ جَاوَا وَبِلَادِنَا إِنْدُوْنِيْسِيَا، الْفَاتِحَة...',
    latin: 'Tsumma ilâ arwâhi sâdâtinal-auliyâ-i wasy-syuhadâ-i wash-shôlihîn, wa khushûshan mu-assisî jam\'iyyati Nahdlatil \'Ulamâ Hadhratisy-Syaikh Kiai Hasyim Asy\'ari...',
    translation: 'Kemudian kepada arwah para wali, syuhada, dan shalihin, terkhusus para muassis (pendiri) jam\'iyyah Nahdlatul Ulama Hadratussyaikh KH Hasyim Asy\'ari dan para masyayikh...'
  },
  {
    number: 3,
    title: 'Surat Al-Ikhlas (3x)',
    arabic: 'قُلْ هُوَ اللهُ أَحَدٌ ۞ اللهُ الصَّمَدُ ۞ لَمْ يَلِدْ وَلَمْ يُولَدْ ۞ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    latin: 'Qul huwallâhu ahad. Allâhush-shomad. Lam yalid walam yûlad. Walam yakul-lahû kufuwan ahad (3x)',
    translation: 'Katakanlah: Dialah Allah, Yang Maha Esa. Allah adalah tempat bergantung segala sesuatu. Dia tidak beranak dan tidak pula diperanakkan. Dan tidak ada seorang pun yang setara dengan Dia.',
    recommendedRepeat: 3
  },
  {
    number: 4,
    title: 'Tahlil & Takbir',
    arabic: 'لَا إِلَهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ',
    latin: 'Lâ ilâha illallâhu wallâhu Akbar walillâhil-hamd',
    translation: 'Tiada Tuhan melainkan Allah, Allah Maha Besar dan bagi Allah segala puji.'
  },
  {
    number: 5,
    title: 'Surat Al-Falaq',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۞ مِن شَرِّ مَا خَلَقَ ۞ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۞ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۞ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    latin: 'Qul a\'ûdzu birobbil-falaq. Min syarri mâ kholaq. Wa min syarri ghôsiqin idzâ waqob. Wa min syarrin-naffâtsâti fil-\'uqod. Wa min syarri hâsidin idzâ hasad.',
    translation: 'Katakanlah: Aku berlindung kepada Tuhan Yang Menguasai subuh, dari kejahatan makhluk-Nya...'
  },
  {
    number: 6,
    title: 'Surat An-Nas',
    arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۞ مَلِكِ النَّاسِ ۞ إِلَهِ النَّاسِ ۞ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۞ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۞ مِنَ الْجِنَّةِ وَالنَّاسِ',
    latin: 'Qul a\'ûdzu birobbin-nâs. Malikin-nâs. Ilâhin-nâs. Min syarril-waswâsil-khonnâs. Alladzî yuwaswisu fî shudûrin-nâs. Minal-jinnati wan-nâs.',
    translation: 'Katakanlah: Aku berlindung kepada Tuhan (yang memelihara dan menguasai) manusia...'
  },
  {
    number: 7,
    title: 'Surat Al-Baqarah: 1-5',
    arabic: 'الٓمٓ ۞ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ ۞ الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ...',
    latin: 'Alif Lâm Mîm. Dzâlikal-kitâbu lâ roiba fîhi hudal-lil-muttaqîn...',
    translation: 'Alif Lam Mim. Kitab (Al-Qur\'an) ini tidak ada keraguan padanya; petunjuk bagi mereka yang bertakwa...'
  },
  {
    number: 8,
    title: 'Ayat Kursi',
    arabic: 'اللهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ...',
    latin: 'Allâhu lâ ilâha illâ huwal-Hayyul-Qoyyûm...',
    translation: 'Allah, tidak ada Tuhan melainkan Dia yang hidup kekal lagi senantiasa mengurus makhluk-Nya...'
  },
  {
    number: 9,
    title: 'Inti Kalimat Tahlil (33x / 100x)',
    arabic: 'لَا إِلَهَ إِلَّا اللهُ',
    latin: 'Lâ ilâha illallâh (33x / 100x)',
    translation: 'Tiada Tuhan selain Allah.',
    recommendedRepeat: 33
  },
  {
    number: 10,
    title: 'Doa Arwah / Doa Tahlil Lengkap',
    arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ حَمْدَ الشَّاكِرِيْنَ حَمْدَ النَّاعِمِيْنَ... اللَّهُمَّ اجْعَلْ وَأَوْصِلْ ثَوَابَ مَا قَرَأْنَاهُ مِنْ كِتَابِكَ الْعَزِيْزِ وَمَا هَلَّلْنَاهُ وَمَا سَبَّحْنَاهُ وَمَا اسْتَغْفَرْنَاهُ وَمَا صَلَّيْنَاهُ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ هَدِيَّةً وَاصِلَةً وَرَحْمَةً نَازِلَةً وَبَرَكَةً شَامِلَةً إِلَى أَرْوَاحِ مَنِ اجْتَمَعْنَا هَهُنَا بِسَبَبِهِمْ...',
    latin: 'Alhamdulillâhi Robbil-\'âlamîn, hamdan syâkirîn hamdan nâ\'imîn... Allâhummaj\'al wa aushil tsawâba mâ qoro\'nâhu min kitâbikal-\'azîz wa mâ hallalnâhu wa mâ sabbahnâhu...',
    translation: 'Segala puji bagi Allah Tuhan semesta alam... Ya Allah, jadikanlah dan sampaikanlah pahala bacaan Al-Qur\'an kami, tahlil kami, tasbih kami, istighfar kami, serta shalawat kami kepada junjungan Nabi Muhammad SAW sebagai hadiah yang sampai, rahmat yang turun, dan berkah yang melimpah kepada arwah orang-orang yang kami berkumpul di sini kerananya...'
  }
];

export const BEDAH_KITAB_DATA: KitabItem[] = [
  RISALAH_ASWAJA_KITAB,
  FATHUL_QORIB_KITAB,
  {
    id: 'talim-mutaallim',
    title: 'Kitab Ta\'limul Muta\'allim',
    arabicTitle: 'تَعْلِيْمُ الْمُتَعَلِّمِ طَرِيْقَ التَّعَلُّمِ',
    author: 'Al-Imam Az-Zarnuji',
    category: 'Akhlak',
    summary: 'Panduan adab menuntut ilmu, menghormati guru/kiai, tata cara bermajelis, dan keberkahan ilmu yang bermanfaat.',
    chapters: [
      {
        title: 'Adab Mengagungkan Guru dan Ahli Ilmu',
        summary: 'Kunci futuh dan berkahnya ilmu terletak pada ta\'dhim kepada guru.',
        content: 'Diterangkan bahwa seorang murid tidak akan memperoleh ilmu dan tidak pula merasakan manfaatnya kecuali dengan mengagungkan ilmu itu sendiri, para ahlinya, dan menghormati gurunya.',
        dalil: 'مَا وَصَلَ مَنْ وَصَلَ إِلَّا بِالْحُرْمَةِ - Tidaklah seseorang sampai pada derajat mulia kecuali dengan menjaga rasa hormat (adab).'
      },
      {
        title: 'Ketekunan & Istiqomah Bermajelis',
        summary: 'Keutamaan istiqomah dalam menghadiri majelis ilmu dan dzikir.',
        content: 'Istiqomah lebih mulia dari seribu karomah. Menghadiri majelis dzikir Rijalul Ansor secara konsisten setiap pekan akan membersihkan noda hati dan mendatangkan ketenangan keluarga.'
      }
    ]
  },
  {
    id: 'hujjah-amaliyah-nu',
    title: 'Hujjah Amaliyah Tradisi NU & Ansor',
    arabicTitle: 'حُجَّةُ أَهْلِ السُّنَّةِ فِي التَّقَالِيْدِ النَّهْضِيَّةِ',
    author: 'Tim Bahtsul Masail Nahdlatul Ulama',
    category: 'Aqidah',
    summary: 'Kumpulan dalil-dalil shahih Al-Qur\'an dan As-Sunnah tentang Tahlilan, Ziarah Kubur, Tawassul, Maulid Nabi, dan Qunut Subuh.',
    chapters: [
      {
        title: 'Dalil Sampainya Pahala Bacaan untuk Mayit',
        summary: 'Kajian hadits dan ijma\' ulama tentang kirim doa dan tahlil.',
        content: 'Imam Ahmad bin Hanbal, Imam Syafi\'i, dan jumhur ulama sepakat bahwa sedekah, doa, dan bacaan Al-Qur\'an yang dihadiahkan kepada orang yang telah wafat akan sampai pahalanya dan meringankan kuburnya.',
        dalil: 'اقْرَءُوا عَلَى مَوْتَاكُمْ يس - Bacakanlah surat Yasin kepada orang-orang yang meninggal di antara kalian (HR. Abu Dawud).'
      },
      {
        title: 'Dalil Keutamaan Bersholawat dengan Suara Merdu & Bersama',
        summary: 'Landasan majelis dzikir bersuara dan berkumpul dalam kebaikan.',
        content: 'Rasulullah SAW bersabda bahwa ketika sekelompok kaum berkumpul mengingat Allah, malaikat akan menaungi mereka dengan sayapnya dan rahmat dilimpahkan atas mereka.',
        dalil: 'إِذَا مَرَرْتُمْ بِرِيَاضِ الْجَنَّةِ فَارْتَعُوا، قَالُوا: وَمَا رِيَاضُ الْجَنَّةِ؟ قَالَ: حِلَقُ الذِّكْرِ'
      }
    ]
  },
  {
    id: 'kitab-maulid-al-barzanji',
    title: "Kitab Maulid Al-Barzanji ('Iqd Al-Jauhar)",
    arabicTitle: 'عِقْدُ الْجَوْهَرِ فِي مَوْلِدِ النَّبِيِّ الْأَزْهَرِ',
    author: "As-Sayyid Ja'far bin Hasan bin Abdul Karim Al-Barzanji",
    category: 'Sirah',
    summary: "Karya sastra prosa liris agung memuat sejarah sirah nabawiyyah dari nasab suci, detik kelahiran, masa persusuan, risalah kenabian, mukjizat hingga budi pekerti luhur Baginda Rasulullah ﷺ.",
    chapters: [
      {
        title: "Biografi Muallif: As-Sayyid Ja'far Al-Barzanji",
        summary: "Mengenal Mufti Madzhab Syafi'i di Kota Madinah Al-Munawwarah.",
        content: "As-Sayyid Ja'far bin Hasan bin Abdul Karim Al-Barzanji Al-Hasani dilahirkan di Madinah Al-Munawwarah pada tahun 1128 H (1716 M). Beliau adalah mufti terkemuka kalangan Syafi'iyyah di Madinah dan khatib di Masjid Nabawi. Nasab beliau bersambung mulia hingga cucu Baginda Nabi, Sayyidina Hasan bin Ali RA.",
        dalil: "مَنْ عَظَّمَ مَوْلِدِي كُنْتُ شَفِيعًا لَهُ يَوْمَ الْقِيَامَةِ — Barangsiapa mengagungkan hari kelahiranku, niscaya aku menjadi pemberi syafa'at baginya di hari kiamat."
      },
      {
        title: "Karakteristik & Struktur 18 Bab Maulid Al-Barzanji",
        summary: "Kombinasi natsar (prosa bersajak) dan sya'ir bertabur rahasia sirah.",
        content: "Kitab ini dinamai 'Iqd al-Jauhar fî Mawlid an-Nabiyyil Azhar (Untaian Permata pada Kelahiran Nabi yang Gemilang). Terdiri atas Muqaddimah Qasidah, 18 Bab natsar yang ditutup dengan washilah 'Aththirillahumma, Mahallul Qiyam (berdiri khusyuk saat menyambut detik kelahiran), dan diakhiri dengan Doa Penutup Khatam Maulid yang sarat munajat keberkahan dunia akhirat.",
        dalil: "عَطِّرِ اللّٰهُمَّ قَبْرَهُ الْكَرِيْمَ، بِعَرْفٍ شَذِيٍّ مِنْ صَلَاةٍ وَتَسْلِيْمٍ"
      },
      {
        title: "Keutamaan Tradisi Pembacaan Maulid & Mahallul Qiyam di NU",
        summary: "Hujjah berdiri (Mahallul Qiyam) dan pembacaan maulid dalam tradisi Nahdliyyin.",
        content: "Para ulama Ahlussunnah Wal Jama'ah menegaskan bahwa Mahallul Qiyam adalah wujud ta'dhim, hormat, dan rasa cinta mendalam kepada Rasulullah ﷺ saat membayangkan kehadiran dan keluhuran budi beliau. Amalan ini diprakarsai oleh ulama besar Al-Imam Taqiyuddin As-Subki dan disepakati kebaikannya oleh para auliya dan habaib lintas generasi.",
        dalil: "قَالُوا نَعَمْ فَاسْتَحْسَنُوا ذَلِكَ وَكَانَ ذَلِكَ دَلِيلاً عَلَى مَحَبَّتِهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ"
      }
    ]
  }
];

export const JADWAL_MDS_DATA: JadwalItem[] = [
  {
    id: 'jadwal-1',
    title: 'Rutinan MDS Rijalul Ansor PAC Rawalumbu - Bojong Rawalumbu',
    category: 'Rutinan',
    date: 'Kamis Malam Jumat, 17 September 2026',
    time: '19.30 WIB (Ba\'da Isya) s.d Selesai',
    location: 'Masjid Jami\' Al-Ikhlas',
    address: 'Jl. Raya Narogong Km. 5, Bojong Rawalumbu, Kec. Rawalumbu, Kota Bekasi',
    khodim: 'Ust. M. Ridwan, S.Pd.I (Ketua MDS Rijalul Ansor PAC Rawalumbu)',
    notes: 'Kajian Kitab Risalah Aswaja & Pembacaan Ratib Al-Haddad. Disediakan konsumsi berkah majelis.',
    isUpcoming: true
  },
  {
    id: 'jadwal-2',
    title: 'Dzikir & Sholawat Keliling Ranting Sepanjang Jaya',
    category: 'Ranting',
    date: 'Ahad Pagi, 20 September 2026',
    time: '06.30 WIB s.d Selesai',
    location: 'Musholla Nurul Huda',
    address: 'Jl. Pramuka Raya No. 42, Sepanjang Jaya, Rawalumbu',
    khodim: 'Kyai Ahmad Fauzi (Mustasyar MWC NU Rawalumbu)',
    notes: 'Istighotsah Kubro & Sarapan Berkah bersama Warga Nahdliyin.',
    isUpcoming: true
  },
  {
    id: 'jadwal-3',
    title: 'Bedah Kitab Ta\'limul Muta\'allim & Kaderisasi Ansor',
    category: 'Kajian',
    date: 'Kamis Malam Jumat, 24 September 2026',
    time: '20.00 WIB s.d Selesai',
    location: 'Gedung MWC NU Rawalumbu',
    address: 'Komplek Kemang Pratama, Bojong Rawalumbu',
    khodim: 'Gus Hafidz Al-Makki & Sahabat Ansor Rawalumbu',
    notes: 'Wajib diikuti seluruh pengurus PAC dan PR GP Ansor se-Kecamatan Rawalumbu.',
    isUpcoming: true
  },
  {
    id: 'jadwal-4',
    title: 'Peringatan Maulid Nabi Muhammad SAW & Harlah MDS',
    category: 'PHBI',
    date: 'Sabtu Malam Ahad, 03 Oktober 2026',
    time: '19.30 WIB s.d 23.30 WIB',
    location: 'Halaman Masjid Raya Pengasinan',
    address: 'Jl. Pengasinan Tengah, Kel. Pengasinan, Rawalumbu',
    khodim: 'Habib Ali Zaenal Abidin Al-Hamid & Hadroh MDS Rijalul Ansor',
    notes: 'Gema 10.000 Sholawat Rijalul Ansor bersama ribuan jamaah se-Kota Bekasi.',
    isUpcoming: true
  },
  {
    id: 'jadwal-5',
    title: 'Rutinan MDS Ranting Bojong Menteng',
    category: 'Ranting',
    date: 'Jumat Malam Sabtu, 09 Oktober 2026',
    time: '19.45 WIB s.d Selesai',
    location: 'Masjid Baiturrahim',
    address: 'Kelurahan Bojong Menteng, Rawalumbu, Kota Bekasi',
    khodim: 'Ust. Nurul Huda & Sahabat Banser Rawalumbu',
    notes: 'Tahlil akbar dan ziarah kubur sesepuh ulama Rawalumbu.',
    isUpcoming: false
  }
];

export const PROFILE_INFO = {
  namaAplikasi: 'BUKU SAKU MDS RIJALUL ANSOR',
  subjudul: 'Majelis Dzikir Dan Sholawat “RIJALUL ANSOR”',
  organisasi: 'Pimpinan Anak Cabang Gerakan Pemuda Ansor Kecamatan Rawalumbu',
  kota: 'Kota Bekasi, Jawa Barat',
  email: 'gpansor.rawalumbu@gmail.com',
  visi: 'Membentengi tradisi Ahlussunnah Wal Jama\'ah An-Nahdliyyah, memperkuat keilmuan, dan mengokohkan persatuan pemuda menjaga NKRI.',
  ranting: [
    'Pimpinan Ranting GP Ansor Bojong Rawalumbu',
    'Pimpinan Ranting GP Ansor Pengasinan',
    'Pimpinan Ranting GP Ansor Sepanjang Jaya',
    'Pimpinan Ranting GP Ansor Bojong Menteng'
  ]
};
