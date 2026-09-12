import { MAULID_AL_BARZANJI_BAGIAN } from './barzanjiData';

export interface HadlorotSection {
  id: string;
  title?: string;
  arabic: string;
  latin?: string;
  translation?: string;
  repeat?: string; // e.g. "٣×", "١١×", "٩×"
  counterMax?: number;
}

export interface HadlorotBagian {
  id: string;
  number: number;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
  pageInfo?: string;
  adabNotice?: string;
  sections: HadlorotSection[];
}

export const HADLOROT_ISTIGHOTSAH_META = {
  title: 'HADLOROT & ISTIGHOSAH AN-NAHDLIYYAH',
  subtitle: "IDARAH SYU'BIYYAH JATMAN KOTA BEKASI",
  organization: 'PCNU KOTA BEKASI — JATMAN KOTA BEKASI',
  source: "Idarah Syu'biyyah JATMAN Kota Bekasi",
  fullSource: "PCNU KOTA BEKASI & JATMAN KOTA BEKASI | Dokumen Resmi Idarah Syu'biyyah Hadlorot & Istighosah An-Nahdliyyah",
  adabNotice: 'SELESAI DIBACA MOHON DISIMPAN YANG RAPIH'
};

export const HADLOROT_BAGIAN_DATA: HadlorotBagian[] = [
  {
    id: 'bagian-1',
    number: 1,
    shortTitle: 'Hadlorot',
    fullTitle: 'BAGIAN 1: HADLOROT AN-NAHDLIYYAH',
    subtitle: 'صِيْغَةُ الْحَضْرَةِ — Tawasul Lengkap',
    pageInfo: 'Halaman 2 - 5',
    adabNotice: 'SELESAI DIBACA MOHON DISIMPAN YANG RAPIH',
    sections: [
      {
        id: 'h1-rasulullah-ahlulbait',
        title: '١. حَضْرَةُ النَّبِيِّ الْمُصْطَفَى ﷺ وَآلِ بَيْتِهِ الْكِرَامِ',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، وَإِلَى جَمِيْعِ أَرْوَاحِ آبَائِهِ وَأُمَّهَاتِهِ وَأَزْوَاجِهِ وَأَوْلَادِهِ وَذُرِّيَّاتِهِ وَأَهْلِ بَيْتِهِ الطَّاهِرِيْنَ أَجْمَعِيْنَ شَيْءٌ لِلَّهِ لَنَا وَ لَهُمُ الْفَاتِحَةُ.....',
        latin: "Ilâ hadhratin-Nabiyyil-Musthafâ sayyidinâ wa mawlânâ Muhammadin shallallâhu 'alaihi wa sallama, wa ilâ jamî'i arwâhi âbâ-ihî wa ummahâtihî wa azwâjihî wa awlâdihî wa dzurriyyâtihî wa ahli baitihith-thâhirîna ajma'îna, syai-un lillâhi lanâ wa lahumul-Fâtihah.....",
        translation: "Kepada haribaan Nabi yang terpilih, junjungan dan tuan kami Nabi Muhammad ﷺ, dan kepada seluruh arwah para ayah beliau, ibu-ibu beliau, istri-istri beliau, putra-putri beliau, keturunan-keturunan beliau, serta segenap ahlul bait beliau yang suci semuanya, sesuatu karena Allah untuk kami dan bagi mereka, Al-Fatihah.....",
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h1-anbiya-shahabat-aimmah-auliya',
        title: '٢. إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ، الْخُلَفَاءِ الرَّاشِدِيْنَ، الْأَئِمَّةِ، وَأَوْلِيَاءِ الطَّرِيْقَةِ الْمُعْتَبَرَةِ',
        arabic: `ثُمَّ إِلَى جَمِيْعِ أَرْوَاحِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِيْنَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِيْنَ وَالصَّحَابَةِ وَالتَّابِعِيْنَ وَالْعُلَمَاءِ الْعَامِلِيْنَ وَالْفُقَهَاءِ وَالْمُحَدِّثِيْنَ وَالْقُرَّاءِ وَالْمُفَسِّرِيْنَ وَالسَّادَاتِ الصُّوْفِيَّةِ الْمُحَقِّقِيْنَ وَجَمِيْعِ سِلْسِلَةِ الطَّرِيْقَةِ الْمُعْتَبَرَةِ وَجَمِيْعِ الْمَلَائِكَةِ الْمُقَرَّبِيْنَ وَالْمُصَنِّفِيْنَ فِي الدِّيْنِ الْمُخْلِصِيْنَ وَتَابِعِيْهِمْ بِإِحْسَانٍ إِلَى يَوْمِ الدِّيْنِ

وَنَخُصُّ خُصُوْصًا إِلَى أَرْوَاحِ الْخُلَفَاءِ الرَّاشِدِيْنَ سَيِّدِنَا أَبِي بَكْرِالصِّدِّيْقِ وَسَيِّدِنَا عُمَرَ بْنِ الْخَطَّابِ وَسَيِّدِنَا عُثْمَانَ بْنِ عَفَّانَ وَسَيِّدِنَا عَلِيِّ بْنِ أَبِيْ طَالِبٍ

وَإِلَى جَمِيْعِ أَرْوَاحِ الْأَئِمَّةِ الْمُجْتَهِدِيْنَ الشَّيْخِ أَبِيْ حَنِيْفَةَ النُّعْمَانِ بْنِ ثَابِتٍ وَالشَّيْخِ أَبِيْ عَبْدِ اللهِ مَالِكِ بْنِ أَنَسٍ وَالشَّيْخِ مُحَمَّدِ بْنِ إِدْرِيْسَ الشَّافِعِيِّ وَالشَّيْخِ أَحْمَدَ بْنِ مُحَمَّدِ بْنِ حَنْبَلٍ

وَإِلَى أَرْوَاحِ الشَّيْخِ أَبِي الْحَسَنِ الْأَشْعَرِيِّ وَالشَّيْخِ أَبِيْ مَنْصُوْرِ الْمَاتُرِيْدِيِّ

وَإِلَى أَرْوَاحِ الشَّيْخِ أَبِي الْقَاسِمِ الْجُنَيْدِ الْبَغْدَادِيِّ وَالشَّيْخِ أَبِيْ حَامِدٍ الْغَزَالِيِّ

وَإِلَى رُوْحِ سُلْطَانِ الْأَوْلِيَاءِ الشَّيْخِ عَبْدِ الْقَادِرِ الْجَيْلَانِيِّ وَالشَّيْخِ أَبِيْ الْحَسَنِ الشَّاذِلِيِّ وَالشَّيْخِ مَعْرُوْفٍ الْكَرْخِيِّ وَالشَّيْخِ سَرِيِّ السَّقَطِيِّ وَالشَّيْخِ حَسَنِ الْبَصْرِيِّ وَالشَّيْخِ أَبِيْ يَزِيْدِ الْبِسْطَامِيِّ وَالشَّيْخِ يُوْسُفَ الْهَمَدَانِيِّ وَالشَّيْخِ مُحَمَّدٍ بَهَاءِ الدِّيْنِ النَّقْشَبَنْدِيِّ وَالشَّيْخِ أَحْمَدَ بْنِ عَلِيِّ الرِّفَاعِيِّ وَالشَّيْخِ أَحْمَدَ بْنِ عَلِيِّ الْبَدَوِيِّ وَالشَّيْخِ إِبْرَاهِيْمَ بْنِ عَبْدِ الْعَزِيْزِ الدَّسُوْقِيِّ

وَمَشَايِخِهِمْ وَأُصُوْلِهِمْ وَفُرُوْعِهِمْ وَأَزْوَاجِهِمْ وَأَقَارِبِهِمْ قَدَّسَ اللهُ أَسْرَارَهُمْ وَنَفَعَنَا اللهُ بِعُلُوْمِهِمْ وَأَنْوَارِهِمْ وَأَمَدَّنَا بِأَسْرَارِهِمْ وَنَفَحَاتِهِمْ وَفُيُوْضَاتِهِمْ وَأَعَادَ عَلَيْنَا مِنْ بَرَكَاتِهِمْ وَكَرَامَاتِهِمْ شَيْءٌ لِلَّهِ لَنَا وَلَهُمُ الْفَاتِحَةُ.....`,
        latin: "Tsumma ilâ jamî'i arwâhi ikhwânihî minal-anbiyâ-i wal-mursalîna wal-awliyâ-i wash-syuhadâ-i wash-shâlihîna wash-shahâbati wat-tâbi'îna wal-'ulamâ-il-'âmilîna wal-fuqahâ-i wal-muhadditsîna wal-qurrâ-i wal-mufassirîna was-sâdâtish-shûfiyyatil-muhaqqiqîna wa jamî'i silsilatith-tharîqatil-mu'tabarati wa jamî'il-malâ-ikatil-muqarrabîna wal-mushannifîna fid-dînil-mukhlishîna wa tâbi'îhim bi-ihsânin ilâ yawmid-dîn. Wa nakhushshu khushûshan ilâ arwâhil-khulafâ-ir-râsyidîna Sayyidinâ Abî Bakrish-Shiddîq, wa Sayyidinâ 'Umarobnil-Khaththâb, wa Sayyidinâ 'Utsmânabni 'Affân, wa Sayyidinâ 'Aliyyibni Abî Thâlib. Wa ilâ jamî'i arwâhil-a-immatil-mujtahidîna Asy-Syaikh Abî Hanîfatan-Nu'mânibni Tsâbit, wasy-Syaikh Abî 'Abdillâhi Mâlikibni Anas, wasy-Syaikh Muhammadibni Idrîsasy-Syâfi'î, wasy-Syaikh Ahmadabni Muhammadibni Hambal. Wa ilâ arwâhisy-Syaikh Abil-Hasan Al-Asy'arî, wasy-Syaikh Abî Manshûr Al-Mâturîdî. Wa ilâ arwâhisy-Syaikh Abil-Qâsim Al-Junaid Al-Baghdâdî, wasy-Syaikh Abî Hâmid Al-Ghazâlî. Wa ilâ rûhi Sulthânil-Awliyâ-isy-Syaikh 'Abdul Qâdir Al-Jailânî, wasy-Syaikh Abil-Hasan Asy-Syâdzilî, wasy-Syaikh Ma'rûf Al-Karkhî, wasy-Syaikh Sarî As-Saqathî, wasy-Syaikh Hasan Al-Bashrî, wasy-Syaikh Abî Yazîd Al-Bisthâmî, wasy-Syaikh Yûsuf Al-Hamadânî, wasy-Syaikh Muhammad Bahâ-iddîn An-Naqsyabandî, wasy-Syaikh Ahmadabni 'Aliyyir-Rifâ'î, wasy-Syaikh Ahmadabni 'Aliyyil-Badawî, wasy-Syaikh Ibrâhîmabni 'Abdil-'Azîz Ad-Dasûqî, wa masyâyikhihim wa ushûlihim wa furû'ihim wa azwâjihim wa aqâribihim qaddasallâhu asrârahum wa nafa'anallâhu bi'ulûmihim wa anwârihim wa amaddanâ bi-asrârihim wa nafahâtihim wa fuyûdhâtihim wa a'âda 'alaynâ mim-barakâtihim wa karâmâtihim, syai-un lillâhi lanâ wa lahumul-Fâtihah.....",
        translation: "Kemudian kepada seluruh arwah saudara-saudara beliau dari kalangan para nabi, rasul, para wali, syuhada, shalihin, sahabat, tabi'in, ulama yang mengamalkan ilmunya, fuqaha, muhadditsin, qurra', mufassirin, para pemuka sufi muhaqqiqin, seluruh silsilah thariqah mu'tabarah, malaikat muqarrabin, para pengarang kitab agama yang ikhlas, dan para pengikut mereka dengan kebajikan hingga hari kiamat. Dan kami khususkan teristimewa kepada Khulafaur Rasyidin Sayyidina Abu Bakar Ash-Shiddiq, Sayyidina Umar bin Khattab, Sayyidina Utsman bin Affan, dan Sayyidina Ali bin Abi Thalib. Serta kepada Empat Imam Mujtahid: Syaikh Abu Hanifah An-Nu'man bin Tsabit, Syaikh Abu Abdillah Malik bin Anas, Syaikh Muhammad bin Idris Asy-Syafi'i, dan Syaikh Ahmad bin Muhammad bin Hambal. Serta kepada arwah Syaikh Abul Hasan Al-Asy'ari dan Syaikh Abu Manshur Al-Maturidi. Dan kepada Syaikh Abul Qasim Al-Junaid Al-Baghdadi dan Syaikh Abu Hamid Al-Ghazali. Serta kepada ruh Sulthanul Auliya Syaikh Abdul Qadir Al-Jailani, Syaikh Abul Hasan Asy-Syadzili, Syaikh Ma'ruf Al-Karkhi, Syaikh Sari As-Saqathi, Syaikh Hasan Al-Bashri, Syaikh Abu Yazid Al-Busthami, Syaikh Yusuf Al-Hamadani, Syaikh Muhammad Baha'uddin An-Naqsyabandi, Syaikh Ahmad bin Ali Ar-Rifa'i, Syaikh Ahmad bin Ali Al-Badawi, Syaikh Ibrahim bin Abdul Aziz Ad-Dasuqi, serta para guru, leluhur, keturunan, pasangan, dan kerabat mereka. Semoga Allah menyucikan rahasia mereka, memberi manfaat kepada kita dengan ilmu dan cahaya mereka, melimpahkan rahasia, karunia, dan curahan rahmat mereka, serta melimpahkan kembali berkah dan karamah mereka bagi kita. Sesuatu karena Allah untuk kami dan bagi mereka, Al-Fatihah.....",
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h1-auliya-indonesia-walisongo-nusantara',
        title: '٣. أَوْلِيَاءِ اللهِ فِيْ إِنْدُوْنِيْسِيَا — الْأَوْلِيَاءِ التِّسْعَةِ (سُوْنَنْ) وَعُلَمَاءِ نُوْسَنْتَارَا',
        arabic: `ثُمَّ إِلَى جَمِيْعِ أَرْوَاحِ أَوْلِيَاءِ اللهِ تَعَالَى مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا فِيْ بَرِّهَا وَبَحْرِهَا وَمِنْ يَمِيْنِهَا إِلَى شِمَالِهَا خُصُوْصًا إِلَي جَمِيْعِ أَرْوَاحِ أَوْلِيَاءِ اللهِ تَعَالَى فِيْ إِنْدُوْنِيْسِيَا

وَنَخُصُّ خُصُوْصًا إِلَى جَمِيْعِ الْأَوْلِيَاءِ التِّسْعَةِ:
مَوْلَانَا الشَّيْخِ مَالِكِ إِبْرَاهِيْمِ سُوْنَنْ كِرِيْسِيْكِ
وَالشَّيْخِ رَادِيْنِ رَحْمَتْ سُوْنَنْ أَمْفِيْلِ
وَالشَّيْخِ عَيْنِ الْيَقِيْنِ سُوْنَنْ كِيْرِيْ
وَالشَّيْخِ مَخْدُوْمِ إِبْرَاهِيْمِ سُوْنَنْ بُوْنَاغْ
وَالشَّيْخِ رَادِيْنِ عُمَرَ سَعِيْدِ سُوْنَنْ مُوْرِيَا
وَالشَّيْخِ رَادِيْنِ قَاسِمْ سُوْنَنْ دَرَاجَةْ
وَالشَّيْخِ جَعْفَرْ صَادِقْ سُوْنَنْ كُوْدُوسْ
وَالشَّيْخِ رَادِيْنِ شَهِيْدِ سُوْنَنْ كَالِيْ جَاكَا
وَالشَّيْخِ شَرِيْفِ هِدَايَةِ اللهِ سُوْنَنْ كُوْنُوعْ جَاتِيْ

وَإِلَي جَمِيْعِ أَرْوَاحِ عُلَمَاءِ نُوْسَنْتَارَا خُصُوْصًا إِلَي:
الشَّيْخِ عَبْدِ الرَّؤُوْفِ السَّنْكِيْلِيِّ
وَالشَّيْخِ حَمْزَةَ الْفَنْصُوْرِيِّ
وَالشَّيْخِ نُوْرِ الدِّيْنِ الرَّانِيْرِيِّ
وَالشَّيْخِ أَحْمَدَ خَطِيْبِ الْمِنَغْكَبَوِيِّ
وَالشَّيْخِ أَحْمَدَ يَاسِيْنَ الْفَادَانِيِّ
وَالشَّيْخِ مُحَمَّدِ نَوَوِي بْنِ عُمَرَ الْبَنْتَنِيِّ
وَالشَّيْخِ صَالِحْ دَارَاتْ
وَالشَّيْخِ مَحْفُوْظِ التَّرْمَسِيِّ
وَالشَّيْخِ خَطِيْبِ السَّمْبَسِيِّ
وَالشَّيْخِ يُوْسُفَ الْمَكَاسَرِيِّ

وَمَشَايِخِهِمْ وَأُصُوْلِهِمْ وَفُرُوْعِهِمْ وَأَزْوَاجِهِمْ وَأَقَارِبِهِمْ قَدَّسَ اللهُ أَسْرَارَهُمْ وَنَفَعَنَا اللهُ بِعُلُوْمِهِمْ وَأَنْوَارِهِمْ وَأَمَدَّنَا بِأَسْرَارِهِمْ وَنَفَحَاتِهِمْ وَفُيُوْضَاتِهِمْ وَأَعَادَ عَلَيْنَا مِنْ بَرَكَاتِهِمْ وَكَرَامَاتِهِمْ شَيْءٌ لِلَّهِ لَنَا وَ لَهُمُ الْفَاتِحَة.....`,
        latin: "Tsumma ilâ jamî'i arwâhi awliyâ-illâhi ta'âlâ mim-masyâriqil-ardhi ilâ maghâribihâ fî barrihâ wa bahrihâ wa min yamînihâ ilâ syimâlihâ, khushûshan ilâ jamî'i arwâhi awliyâ-illâhi ta'âlâ fî Indûnîsiyâ. Wa nakhushshu khushûshan ilâ jamî'il-awliyâ-it-tis'ati: Mawlânâsy-Syaikh Mâlik Ibrâhîm (Sunan Gresik), wasy-Syaikh Raden Rahmat (Sunan Ampel), wasy-Syaikh 'Ainil Yaqîn (Sunan Giri), wasy-Syaikh Makhdûm Ibrâhîm (Sunan Bonang), wasy-Syaikh Raden 'Umar Sa'îd (Sunan Muria), wasy-Syaikh Raden Qâsim (Sunan Drajat), wasy-Syaikh Ja'far Shâdiq (Sunan Kudus), wasy-Syaikh Raden Syahîd (Sunan Kalijaga), wasy-Syaikh Syarîf Hidâyatillâh (Sunan Gunung Jati). Wa ilâ jamî'i arwâhi 'ulamâ-i Nûsantarâ khushûshan ilâ: Asy-Syaikh 'Abdir-Ra-ûf As-Singkilî, wasy-Syaikh Hamzah Al-Fanshûrî, wasy-Syaikh Nûrid-Dîn Ar-Rânîrî, wasy-Syaikh Ahmad Khathîb Al-Minangkabawî, wasy-Syaikh Ahmad Yâsîn Al-Fâdânî, wasy-Syaikh Muhammad Nawawî bin 'Umar Al-Bantanî, wasy-Syaikh Shâlih Darat, wasy-Syaikh Mahfûzh At-Tarmasî, wasy-Syaikh Khathîb As-Sambasî, wasy-Syaikh Yûsuf Al-Makassarî, wa masyâyikhihim wa ushûlihim wa furû'ihim wa azwâjihim wa aqâribihim qaddasallâhu asrârahum wa nafa'anallâhu bi'ulûmihim wa anwârihim wa amaddanâ bi-asrârihim wa nafahâtihim wa fuyûdhâtihim wa a'âda 'alaynâ mim-barakâtihim wa karâmâtihim, syai-un lillâhi lanâ wa lahumul-Fâtihah.....",
        translation: "Kemudian kepada seluruh arwah wali-wali Allah Ta'ala dari timur hingga barat bumi, di darat dan di laut, dari kanan hingga kirinya, terkhusus kepada seluruh arwah wali Allah di Indonesia. Dan kami khususkan teristimewa kepada Wali Songo: Maulana Syaikh Malik Ibrahim (Sunan Gresik), Syaikh Raden Rahmat (Sunan Ampel), Syaikh Ainul Yaqin (Sunan Giri), Syaikh Makhdum Ibrahim (Sunan Bonang), Syaikh Raden Umar Sa'id (Sunan Muria), Syaikh Raden Qasim (Sunan Drajat), Syaikh Ja'far Shadiq (Sunan Kudus), Syaikh Raden Syahid (Sunan Kalijaga), Syaikh Syarif Hidayatullah (Sunan Gunung Jati). Serta segenap arwah Ulama Nusantara terkhusus: Syaikh Abdurrauf As-Singkili, Syaikh Hamzah Al-Fansuri, Syaikh Nuruddin Ar-Raniri, Syaikh Ahmad Khatib Al-Minangkabawi, Syaikh Ahmad Yasin Al-Fadani, Syaikh Muhammad Nawawi bin Umar Al-Bantani, Syaikh Shalih Darat, Syaikh Mahfudz At-Tarmasi, Syaikh Khatib As-Sambasi, Syaikh Yusuf Al-Makassari, beserta para masyayikh, leluhur, keturunan, pasangan, dan kerabat mereka. Semoga Allah menyucikan rahasia mereka dan memberi manfaat kepada kita, Al-Fatihah.....",
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h1-muassisin-nahdlatul-ulama',
        title: '٤. مُؤَسِّسِيْ جَمْعِيَّةِ نَهْضَةِ الْعُلَمَاءِ وَعُلَمَائِهَا الأَعْلَامِ',
        arabic: `ثُمَّ إِلَى جَمِيْعِ أَرْوَاحِ مُؤَسِّسِيْ جَمْعِيَّةِ نَهْضَةِ الْعُلَمَاءِ وَمَشَايِخِهَا وَعُلَمَائِهَا وَالْمُنْتَسِبِيْنَ إِلَيْهَا مِنَ الْأَوَّلِيْنَ وَالْأَخِرِيْنَ وَنَخُصُّ خُصُوْصًا إِلَى أَرْوَاحِ:

كِيَاهِيْ مُحَمَّدْ خَلِيْلِ الْبَعْكَلَانِيْ
وَكِيَاهِيْ مُحَمَّدْ هَاشِمْ أَشْعَرِيْ
وَكِيَاهِيْ عَبْدُ الْوَهَّابِ حَسْبُ اللهِ
وَكِيَاهِيْ بِشْرِي شَنْسُوْرِي
وَكِيَاهِي أَسْعَدْ شَمْسُ الْعَارِفِيْنَ
وَكِيَاهِي رَمْلِي تَمِيْم
وَكِيَاهِي رِضْوَانْ عَبْدُ اللهِ
وَكِيَاهِي رَادِيْنِ أَسْنَوِي
وَكِيَاهِي مَاسْ عَلَوِيْ عَبْدُ الْعَزِيْزِ
وَكِيَاهِي حَسَنْ غَيْفَوْ
وَكِيَاهِي مَحْرُوْسَ عَلِيْ
وَكِيَاهِي زَيْنُ الدِّيْنِ مُنْعِمْ
وَكِيَاهِي عَبْدُ اللهِ عَبَّاسْ
وَكِيَاهِي مُحَمَّدْ دِمْيَاطِي
وَكِيَاهِي عَبْدُ الْحَامِدْ
وَكِيَاهِي عَلِيْ مَعْصُوْمِ
وَكِيَاهِي أَحْمَدْ صِدِّيْقِ
وَكِيَاهِي مُحَمَّدْ إِلْيَاسْ رُوْحِيَاتِ
وَكِيَاهِي سَهْلِ مَحْفُوْظِ
وَكِيَاهِي أَحْمَدْ نُوْرِ
وَكِيَاهِي مَحْفُوْظِ صَدِّيْقِ
وَكِيَاهِي نَحْرَاوِي طَاهِرْ
وَكِيَاهِي وَاحِدْ هَاشِمْ
وَكِيَاهِي مَشْكُوْرِ
وَكِيَاهِي مُحَمَّدْ دَحْلَانْ
وَكِيَاهِي إِدْحَامْ خَالِدْ
وَكِيَاهِي عَبْدُالرَّحْمَنْ وَاحِدْ
وَكِيَاهِي هَاشِمْ مَزَادِي
وَكِيَاهِي مَرْزُوْقِي
وَكِيَاهِي مُخْتَارْ طَبْرَانِي
وَكِيَاهِي مُحَمَّدْ تَمْبِيْهِ
وَكِيَاهِي عَبْدُ اللهِ شَاعِرِ
وَكِيَاهِي سَنُوْسِي عَبْدُ الْجَلِيْلِ,
وَكِيَاهِي جَلَالُ الدِّيْنِ,
وَكِيَاهِي رَحِيْمُ الدِّيْنِ,
وَكِيَاهِي عَبْدُ الْمُعْطِي,
وَكِيَاهِي أَشْعَرِيْ حَمِيْمِ,
وَكِيَاهِي سَمَّان,
وَكِيَاهِي عَبْدُ الْحَمِيْدِ,
وَكِيَاهِي عَبْدُ الْخَيْرِ,
وَكِيَاهِي نَحْرَاوِيْ,
وَكِيَاهِي عَبْدُ الْعَزِيْزِ,
وَكِيَاهِي مُحَمَّد صَالِحْ,
وَكِيَاهِي أَحْمَدْ نَايِنْ,
حَجَّهْ حَسَنَةْ,
حَجَّهْ مَرْيَمْ,
حَجَّهْ عَائِشَة طَيِّبْ,
وَكِيَاهِي عَبْدُ الْغَفُوْرِ,
وَكِيَاهِي أَبُوْ بَكَر جَمَال

وَمَشَايِخِهِمْ وَأُصُوْلِهِمْ وَفُرُوْعِهِمْ وَأَزْوَاجِهِمْ وَأَقَارِبِهِمْ قَدَّسَ اللهُ أَسْرَارَهُمْ وَنَفَعَنَا اللهُ بِعُلُوْمِهِمْ وَأَنْوَارِهِمْ وَأَمَدَّنَا بِأَسْرَارِهِمْ وَنَفَحَاتِهِمْ وَفُيُوْضَاتِهِمْ وَأَعَادَ عَلَيْنَا مِنْ بَرَكَاتِهِمْ وَكَرَامَاتِهِمْ شَيْءٌ لِلَّهِ لَنَا وَلَهُمُ الْفَاتِحَةُ .....`,
        latin: "Tsumma ilâ jamî'i arwâhi mu-assisî Jam'iyyati Nahdlatil-'Ulamâ' wa masyâyikhihâ wa 'ulamâ-ihâ wal-muntasibîna ilaihâ minal-awwalîna wal-âkhirîn. Wa nakhushshu khushûshan ilâ arwâhi: Kiai Muhammad Kholil Al-Bankalanî, Kiai Muhammad Hasyim Asy'ari, Kiai 'Abdul Wahhab Hasbullah, Kiai Bisri Syansuri, Kiai As'ad Syamsul 'Arifin, Kiai Romli Tamim, Kiai Ridwan 'Abdullah, Kiai Raden Asnawi, Kiai Mas 'Alawi 'Abdul 'Aziz, Kiai Hasan Gipo, Kiai Mahrus 'Ali, Kiai Zainuddin Mun'im, Kiai 'Abdullah 'Abbas, Kiai Muhammad Dimyathi, Kiai 'Abdul Hamid, Kiai 'Ali Ma'shum, Kiai Ahmad Shiddiq, Kiai Muhammad Ilyas Ruhiat, Kiai Sahal Mahfudh, Kiai Ahmad Nur, Kiai Mahfudz Shiddiq, Kiai Nahrawi Thahir, Kiai Wahid Hasyim, Kiai Masykur, Kiai Muhammad Dahlan, Kiai Idham Chalid, Kiai Abdurrahman Wahid (Gus Dur), Kiai Hasyim Muzadi, Kiai Marzuqi, Kiai Mukhtar Thabrani, Kiai Muhammad Tambih, Kiai 'Abdullah Sya'ir, Kiai Sanusi 'Abdul Jalil, Kiai Jalaluddin, Kiai Rahimuddin, Kiai 'Abdul Mu'thi, Kiai Asy'ari Hamim, Kiai Samman, Kiai 'Abdul Hamid, Kiai 'Abdul Khoir, Kiai Nahrawi, Kiai 'Abdul 'Aziz, Kiai Muhammad Shalih, Kiai Ahmad Nayin, Hajjah Hasanah, Hajjah Maryam, Hajjah 'Aisyah Thayyib, Kiai 'Abdul Ghafur, Kiai Abu Bakar Jamal, wa masyâyikhihim wa ushûlihim wa furû'ihim wa azwâjihim wa aqâribihim qaddasallâhu asrârahum wa nafa'anallâhu bi'ulûmihim wa anwârihim wa amaddanâ bi-asrârihim wa nafahâtihim wa fuyûdhâtihim wa a'âda 'alaynâ mim-barakâtihim wa karâmâtihim, syai-un lillâhi lanâ wa lahumul-Fâtihah.....",
        translation: "Kemudian kepada seluruh arwah para pendiri Jam'iyyah Nahdlatul Ulama, para masyayikh, para ulama, serta yang bernasab padanya dari masa awal hingga akhir. Dan kami khususkan teristimewa kepada: KH. M. Kholil Bangkalan, Hadratussyaikh KH. M. Hasyim Asy'ari, KH. Abdul Wahab Chasbullah, KH. Bisri Syansuri, KH. As'ad Syamsul Arifin, KH. Romli Tamim, KH. Ridwan Abdullah, KH. Raden Asnawi, KH. Mas Alwi Abdul Aziz, KH. Hasan Gipo, KH. Mahrus Ali, KH. Zainuddin Mun'im, KH. Abdullah Abbas, KH. M. Dimyathi, KH. Abdul Hamid, KH. Ali Ma'shum, KH. Ahmad Shiddiq, KH. M. Ilyas Ruhiat, KH. Sahal Mahfudh, KH. Ahmad Nur, KH. Mahfudz Shiddiq, KH. Nahrawi Thahir, KH. A. Wahid Hasyim, KH. Masykur, KH. M. Dahlan, KH. Idham Chalid, KH. Abdurrahman Wahid (Gus Dur), KH. Hasyim Muzadi, KH. Marzuqi, KH. Mukhtar Thabrani, KH. M. Tambih, KH. Abdullah Sya'ir, KH. Sanusi Abdul Jalil, KH. Jalaluddin, KH. Rahimuddin, KH. Abdul Mu'thi, KH. Asy'ari Hamim, KH. Samman, KH. Abdul Hamid, KH. Abdul Khoir, KH. Nahrawi, KH. Abdul Aziz, KH. Muhammad Shalih, KH. Ahmad Nayin, Hj. Hasanah, Hj. Maryam, Hj. Aisyah Thayyib, KH. Abdul Ghafur, KH. Abu Bakar Jamal, beserta guru-guru, leluhur, keturunan, pasangan, dan kerabat mereka. Semoga Allah menyucikan rahasia mereka dan memberi keberkahan bagi kita, Al-Fatihah.....",
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h1-walidain-asatidz-ulama-bekasi',
        title: '٥. الْوَالِدَيْنِ، الأَقَارِبِ، كِيَاهِي نُوْرِ عَلِي، كِيَاهِي مُهَاجِرِيْنَ الدَّارِي، وَأَهْلِ الْقُبُوْرِ',
        arabic: `ثُمَّ إِلَى آبَائِنَا وَأُمَّهَاتِنَا وَإِخْوَانِنَا وَأَخَوَاتِنَا وَزَوْجَاتِنَا وَأَزْوَاجِنَا وَأَبْنَائِنَا وَبَنَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا وَأَخْوَالِنَا وَخَالَاتِنَا وَأَعْمَامِنَا وَعَمَّاتِنَا وَمَشَايِخِنَا وَمَشَايِخِ مَشَايِخِنَا وَأَسَاتِيْذِنَا وَمُعَلِّمِيْنَا فِي الدِّيْنِ

وَنَخُصُّ خُصُوْصًا إِلَى أَرْوَاحِ:
كِيَاهِي نُوْرِ عَلِي
وَكِيَاهِي مُهَاجِرِيْنَ الدَّارِي

وَأُصُوْلِهِمْ وَفُرُوْعِهِمْ وَأَزْوَاجِهِمْ وَأَقَارِبِهِمْ وَإِلَى جَمِيْعِ أَرْوَاحِ مُؤَلِّفِي الْكُتُبِ الَّتِي تَعَلَّمْنَاهَا وَعَلَّمْنَاهَا قَدَّسَ اللهُ أَسْرَارَهُمْ وَنَفَعَنَا اللهُ بِعُلُوْمِهِمْ وَأَنْوَارِهِمْ وَأَمَدَّنَا بِأَسْرَارِهِمْ وَنَفَحَاتِهِمْ وَفُيُوْضَاتِهِمْ وَأَعَادَ عَلَيْنَا مِنْ بَرَكَاتِهِمْ وَكَرَامَاتِهِمْ

وَإِلَى جَمِيْعِ أَرْوَاحِ أَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ الْأَحْيَاءِ مِنْهُمْ وَالأَمْوَاتِ شَيْءٌ لِلَّهِ لَنَا وَلَهُمُ الْفَاتِحَةُ.....`,
        latin: "Tsumma ilâ âbâ-inâ wa ummahâtinâ wa ikhwâninâ wa akhawâtinâ wa zawjâtinâ wa azwâjinâ wa abnâ-inâ wa banâtinâ wa ajdâdinâ wa jaddâtinâ wa akhwâlinâ wa khâlâtinâ wa a'mâminâ wa 'ammâtinâ wa masyâyikhinâ wa masyâyikhi masyâyikhinâ wa asâtîdzinâ wa mu'allimînâ fid-dîn. Wa nakhushshu khushûshan ilâ arwâhi: Kiai Noer Ali, wa Kiai Muhajirin Ad-Dary, wa ushûlihim wa furû'ihim wa azwâjihim wa aqâribihim wa ilâ jamî'i arwâhi mu-allifil-kutubil-latî ta'allamnâhâ wa 'allamnâhâ qaddasallâhu asrârahum wa nafa'anallâhu bi'ulûmihim wa anwârihim wa amaddanâ bi-asrârihim wa nafahâtihim wa fuyûdhâtihim wa a'âda 'alaynâ mim-barakâtihim wa karâmâtihim. Wa ilâ jamî'i arwâhi ahlil-qubûri minal-muslimîna wal-muslimâti wal-mu'minîna wal-mu'minâti al-ahyâ-i minhum wal-amwâti, syai-un lillâhi lanâ wa lahumul-Fâtihah.....",
        translation: "Kemudian kepada bapak-bapak kami, ibu-ibu kami, saudara-saudara lelaki dan perempuan kami, para pasangan kami, putra dan putri kami, kakek dan nenek kami, paman dan bibi kami dari pihak ibu dan ayah, guru-guru kami, guru dari guru-guru kami, para ustaz dan pengajar kami dalam agama. Dan kami khususkan teristimewa kepada arwah: KH. Noer Ali (Pahlawan Nasional Bekasi) dan KH. Muhammad Muhajirin Amsar Ad-Dary (Muassis Ponpes An-Nida Al-Islamy Bekasi), serta para leluhur, keturunan, pasangan, dan kerabat mereka. Serta kepada seluruh pengarang kitab-kitab yang telah kami pelajari dan kami ajarkan. Semoga Allah menyucikan rahasia mereka dan memberi manfaat ilmu mereka bagi kami. Serta kepada segenap ahli kubur kaum muslimin-muslimat, mukminin-mukminat yang masih hidup maupun yang telah wafat, sesuatu karena Allah untuk kami dan bagi mereka, Al-Fatihah.....",
        repeat: '١×',
        counterMax: 1
      }
    ]
  },
  {
    id: 'bagian-2',
    number: 2,
    shortTitle: "KH Hasyim Asy'ari",
    fullTitle: "BAGIAN 2: ISTIGHOTSAH HADROTUS SYEIKH KH. HASYIM ASY'ARI",
    subtitle: "Munajat Asma'ul Husna & Doa Pertolongan",
    pageInfo: 'Halaman 6',
    adabNotice: 'SELESAI DIBACA MOHON DISIMPAN YANG RAPIH',
    sections: [
      {
        id: 'h2-asmaul-husna',
        title: "أَسْمَاءُ الْحُسْنَى — Dibaca 1 kali secara berurutan",
        arabic: `بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ

نَسْئَلُكَ يَا مَنْ هُوَ اللهُ الَّذِي لَا إِلَهَ إِلَّا هُوَ : الرَّحْمَنُ - الرَّحِيْمُ - الْمَلِكُ - الْقُدُّوسُ - السَّلَامُ - الْمُؤْمِنُ - الْمُهَيْمِنُ - الْعَزِيْزُ - الْجَبَّارُ - الْمُتَكَبِّرُ - الْخَالِقُ - الْبَارِئُ - الْمُصَوِّرُ - الْغَفَّارُ - الْقَهَّارُ - الْوَهَّابُ - الرَّزَّاقُ - الْفَتَّاحُ - الْعَلِيْمُ - الْقَابِضُ - الْبَاسِطُ - الْخَافِضُ - الرَّافِعُ - الْمُعِزُّ - الْمُذِلُّ - السَّمِيعُ - الْبَصِيْرُ - الْحَكَمُ - الْعَدْلُ - اللَّطِيْفُ - الْخَبِيْرُ - الْحَلِيْمُ - الْعَظِيمُ - الْغَفُورُ - الشَّكُورُ - الْعَلِيُّ - الْكَبِيرُ - الْحَفِيظُ - الْمُقِيْتُ - الْحَسِيبُ - الْجَلِيْلُ - الْكَرِيمُ - الرَّقِيْبُ - الْمُجِيْبُ - الْوَاسِعُ - الْحَكِيمُ - الْوَدُودُ - الْمَجِيْدُ - الْبَاعِثُ - الشَّهِيدُ - الْحَقُّ - الْوَكِيْلُ - الْقَوِيُّ - الْمَتِيْنُ - الْوَلِيُّ - الْحَمِيْدُ - الْمُحْصِي - الْمُبْدِئُ - الْمُعِيْدُ - الْمُحْيِ - الْمُمِيْتُ - الْحَيُّ - الْقَيُّومُ - الْوَاجِدُ - الْمَاجِدُ - الْوَاحِدُ - الْأَحَدُ - الصَّمَدُ - الْقَادِرُ - الْمُقْتَدِرُ - الْمُقَدِّمُ - الْمُؤَخِّرُ - الْأَوَّلُ - الْآخِرُ - الظَّاهِرُ - الْبَاطِنُ - الْوَالِي - الْمُتَعَالِي - الْبَرُّ - التَّوَّابُ - الْمُنْتَقِمُ - الْعَفُوُّ - الرَّؤُوفُ - مَالِكُ الْمُلْكِ - ذُو الْجَلَالِ وَالْإِكْرَامِ - الْمُقْسِطُ - الْجَامِعُ - الْغَنِيُّ - الْمُغْنِي - الْمَانِعُ - الضَّارُّ - النَّافِعُ - النُّوْرُ - الْهَادِي - الْبَدِيْعُ - الْبَاقِي - الْوَارِثُ - الرَّشِيْدُ - الصَّبُوْرُ .`,
        latin: "Bismillâhir-rahmânir-rahîm. Nas-aluka yâ Man Huwallâhul-ladzî lâ ilâha illâ Huwa: Ar-Rahmânu, Ar-Rahîmu, Al-Maliku, Al-Quddûsu, As-Salâmu, Al-Mu'minu, Al-Muhaiminu, Al-'Azîzu, Al-Jabbâru, Al-Mutakabbiru, Al-Khâliqu, Al-Bâri-u, Al-Mushawwiru, Al-Ghaffâru, Al-Qahhâru, Al-Wahhâbu, Ar-Razzâqu, Al-Fattâhu, Al-'Alîmu, Al-Qâbidhu, Al-Bâsithu, Al-Khâfidhu, Ar-Râfi'u, Al-Mu'izzu, Al-Mudzillu, As-Samî'u, Al-Bashîru, Al-Hakamu, Al-'Adlu, Al-Lathîfu, Al-Khabîru, Al-Halîmu, Al-'Azhîmu, Al-Ghafûru, Asy-Syakûru, Al-'Aliyyu, Al-Kabîru, Al-Hafîzhu, Al-Muqîtu, Al-Hasîbu, Al-Jalîlu, Al-Karîmu, Ar-Raqîbu, Al-Mujîbu, Al-Wâsi'u, Al-Hakîmu, Al-Wadûdu, Al-Majîdu, Al-Bâ'itsu, Asy-Syahîdu, Al-Haqqu, Al-Wakîlu, Al-Qawiyyu, Al-Matînu, Al-Waliyyu, Al-Hamîdu, Al-Muhshî, Al-Mubdi-u, Al-Mu'îdu, Al-Muhyî, Al-Mumîtu, Al-Hayyu, Al-Qayyûmu, Al-Wâjidu, Al-Mâjidu, Al-Wâhidu, Al-Ahadu, Ash-Shamadu, Al-Qâdiru, Al-Muqtadiru, Al-Muqaddimu, Al-Mu-akhkhiru, Al-Awwalu, Al-Âkhiru, Azh-Zhâhiru, Al-Bâthinu, Al-Wâlî, Al-Muta'âlî, Al-Barru, At-Tawwâbu, Al-Muntaqimu, Al-'Afuwwu, Ar-Ra-ûfu, Mâlikul-Mulki, Dzul-Jalâli wal-Ikrâm, Al-Muqsithu, Al-Jâmi'u, Al-Ghaniyyu, Al-Mughnî, Al-Mâni'u, Adh-Dhârru, An-Nâfi'u, An-Nûru, Al-Hâdî, Al-Badî'u, Al-Bâqî, Al-Wâritsu, Ar-Rasyîdu, Ash-Shabûr.",
        translation: "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Kami memohon kepada-Mu, wahai Dzat yang Dialah Allah yang tiada Tuhan selain Dia: Maha Pengasih, Maha Penyayang, Maha Raja, Maha Suci, Maha Memberi Kesejahteraan, Maha Mengaruniakan Keamanan, Maha Mengawasi, Maha Perkasa, Maha Kuasa, Maha Memiliki Kebesaran, Maha Pencipta, Maha Mengadakan, Maha Membentuk Rupa, Maha Pengampun, Maha Penakluk, Maha Pemberi Karunia, Maha Pemberi Rezeki, Maha Pembuka Rahmat, Maha Mengetahui, Maha Menyempitkan, Maha Melapangkan, Maha Merendahkan, Maha Meninggikan, Maha Memuliakan, Maha Menghinakan, Maha Mendengar, Maha Melihat, Maha Menetapkan Hukum, Maha Adil, Maha Lembut, Maha Mengenal, Maha Penyantun, Maha Agung, Maha Pengampun, Maha Menghargai, Maha Tinggi, Maha Besar, Maha Menjaga, Maha Memberi Kecukupan, Maha Menghitung, Maha Mulia, Maha Pemurah, Maha Mengawasi, Maha Mengabulkan, Maha Luas, Maha Bijaksana, Maha Mengasihi, Maha Mulia, Maha Membangkitkan, Maha Menyaksikan, Maha Benar, Maha Memelihara, Maha Kuat, Maha Kokoh, Maha Melindungi, Maha Terpuji, Maha Menghitung, Maha Memulai, Maha Mengembalikan, Maha Menghidupkan, Maha Mematikan, Maha Hidup, Maha Mandiri, Maha Menemukan, Maha Mulia, Maha Esa, Maha Tunggal, Tempat Bergantung, Maha Berkuasa, Maha Menentukan, Maha Mendahulukan, Maha Mengakhirkan, Yang Maha Awal, Yang Maha Akhir, Yang Maha Nyata, Yang Maha Gaib, Maha Memerintah, Maha Tinggi, Maha Dermawan, Maha Menerima Taubat, Maha Menghukum, Maha Pemaaf, Maha Pengasih, Penguasa Kerajaan Semesta, Pemilik Keagungan dan Kemuliaan, Maha Adil, Maha Mengumpulkan, Maha Kaya, Maha Memberi Kekayaan, Maha Mencegah, Maha Menimpakan Kemudharatan, Maha Memberi Manfaat, Sumber Cahaya, Maha Memberi Petunjuk, Maha Pencipta Keindahan, Maha Kekal, Maha Mewarisi, Maha Cerdas Menuntun, Maha Sabar.",
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h2-istighfar',
        title: '١. الِاسْتِغْفَارُ التَّوْحِيْدِيُّ (٣×)',
        arabic: 'أَسْتَغْفِرُ اللهَ الْعَظِيْمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ وَأَتُوْبُ إِلَيْهِ .',
        latin: "Astaghfirullâhal-'azhîmalladzî lâ ilâha illâ Huwal-Hayyul-Qayyûmu wa atûbu ilaih.",
        translation: "Aku memohon ampunan kepada Allah Yang Maha Agung, yang tiada Tuhan selain Dia Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya.",
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h2-hannan-mannan',
        title: '٢. يَا حَنَّانُ يَا مَنَّانُ يَا دَيَّانُ (٩×)',
        arabic: 'يَا حَنَّانُ يَا مَنَّانُ يَا دَيَّانُ .',
        latin: 'Yâ Hannânu yâ Mannânu yâ Dayyân.',
        translation: 'Wahai Dzat Yang Maha Pengasih, wahai Dzat Yang Maha Melimpahkan Anugerah, wahai Dzat Yang Maha Membalas Kebaikan.',
        repeat: '٩×',
        counterMax: 9
      },
      {
        id: 'h2-tahlil-quddus',
        title: '٣. التَّهْلِيْلُ الْقُدُّوْسُ (١١×)',
        arabic: 'لَا إِلَهَ إِلَّا اللهُ الْمَلِكُ الْقُدُّوسُ .',
        latin: 'Lâ ilâha illallâhul-Malikul-Quddûs.',
        translation: 'Tiada Tuhan selain Allah, Maharaja Yang Maha Suci.',
        repeat: '١١×',
        counterMax: 11
      },
      {
        id: 'h2-rijalul-ghaib',
        title: '٤. اسْتِغَاثَةُ رِجَالِ الْغَيْبِ وَالْأَرْوَاحِ الْمُقَدَّسَةِ',
        arabic: 'السَّلَامُ عَلَيْكُمْ يَارِجَالَ الْغَيْبِ، يَا أَيُّهَا الْأَرْوَاحُ الْمُقَدَّسَةُ، أَغِيْثُونِي بِالْغَوْثَةِ، وَانْظُرُوْنِي بِالنَّظْرَةِ، يَا رُقَبَاءُ، يَا نُقَبَاءُ، يَا نُجَبَاءُ، يَا أَبْدَالُ، يَا أَوْتَادُ، يَا غَوْثُ، يَا قُطْبُ، أَغِيْثُونِي بِالْغَوْثَةِ بِحَقِّ مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ .',
        latin: "As-salâmu 'alaikum yâ rijâlal-ghaibi, yâ ayyuhal-arwâhul-muqaddasatu, aghîtsûnî bil-ghawtsati, wandhurûnî bin-nadhrah, yâ ruqabâ-u, yâ nuqabâ-u, yâ nujabâ-u, yâ abdâlu, yâ awtâdu, yâ ghawtsu, yâ quthbu, aghîtsûnî bil-ghawtsati bihaqqi Muhammadin shallallâhu 'alaihi wa sallam.",
        translation: "Keselamatan semoga tercurah kepada kalian wahai para Rijalul Ghaib, wahai ruh-ruh yang disucikan, tolonglah aku dengan pertolongan (atas izin Allah), dan pandanglah aku dengan pandangan kasih sayang wahai Ruqaba', wahai Nuqaba', wahai Nujaba', wahai Abdal, wahai Awtad, wahai Ghauts, wahai Quthub! Tolonglah aku dengan pertolongan berkat hak kemuliaan Baginda Nabi Muhammad ﷺ.",
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h2-ya-allahu-ya-hayyu',
        title: '٥. يَا اللهُ يَا حَيُّ يَا قَيُّومُ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ (١١×)',
        arabic: 'يَا اللهُ يَا حَيُّ يَا قَيُّومُ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ .',
        latin: 'Yâ Allâhu yâ Hayyu yâ Qayyûmu yâ Dzal-Jalâli wal-Ikrâm.',
        translation: 'Wahai Allah, wahai Dzat Yang Maha Hidup lagi Maha Berdiri Sendiri, wahai Dzat Pemilik Keagungan dan Kemuliaan.',
        repeat: '١١×',
        counterMax: 11
      },
      {
        id: 'h2-bismillahi-biaunillah',
        title: '٦. بِسْمِ اللهِ بِعَوْنِ اللهِ، اللهِ يَا حَفِيظُ (١١×)',
        arabic: 'بِسْمِ اللهِ بِعَوْنِ اللهِ، اللهِ يَا حَفِيظُ .',
        latin: "Bismillâhi bi'awnillâhi, Allâhi yâ Hafîzh.",
        translation: 'Dengan nama Allah, dengan pertolongan Allah, demi Allah wahai Dzat Yang Maha Memelihara.',
        repeat: '١١×',
        counterMax: 11
      },
      {
        id: 'h2-ya-arhamar-rahimin',
        title: '٧. يَا أَرْحَمَ الرَّاحِمِيْنَ — بَلِّغْ عَلَى الْمُسْلِمِيْنَ (٣×)',
        arabic: 'يَا أَرْحَمَ الرَّاحِمِيْنَ يَا أَرْحَمَ الرَّاحِمِيْنَ يَا أَرْحَمَ الرَّاحِمِيْنَ ، بَلِّغْ عَلَى الْمُسْلِمِيْنَ .',
        latin: "Yâ Arhamar-Râhimîna, yâ Arhamar-Râhimîna, yâ Arhamar-Râhimîn, balligh 'alal-muslimîn.",
        translation: 'Wahai Dzat Yang Maha Pengasih dari segala yang mengasihi (3x), sampaikanlah rahmat dan pertolongan-Mu kepada seluruh kaum muslimin.',
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h2-fanshurna-alal-qaum',
        title: '٨. دُعَاءُ النَّصْرِ عَلَى الْقَوْمِ (١١×)',
        arabic: 'إِلَهَنَا يَا سَيِّدَنَا أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ / الظَّالِمِينَ / الْمُنَافِقِينَ .',
        latin: "Ilâhanâ yâ Sayyidanâ Anta mawlânâ fanshurnâ 'alal-qawmil-kâfirîna / azh-zhâlimîna / al-munâfiqîn.",
        translation: 'Wahai Tuhan kami, wahai Tuan kami, Engkaulah Penolong dan Pelindung kami, maka tolonglah kami menghadapi kaum yang kafir / kaum yang zalim / kaum yang munafik.',
        repeat: '١١×',
        counterMax: 11
      }
    ]
  },
  {
    id: 'bagian-3',
    number: 3,
    shortTitle: 'KH Romli Tamim',
    fullTitle: 'BAGIAN 3: ISTIGHOTSAH KH. ROMLI TAMIM',
    subtitle: 'مَادَّةُ الِاسْتِغَاثَةِ — Teks Resmi Wirid Istighotsah NU',
    pageInfo: 'Halaman 7',
    adabNotice: 'SELESAI DIBACA MOHON DISIMPAN YANG RAPIH',
    sections: [
      {
        id: 'h3-item-1',
        title: '١. الْفَاتِحَةُ إِلَى حَضْرَةِ الْمَشَايِخِ الْأَرْبَعَةِ (١×)',
        arabic: 'الْفَاتِحَة إِلَى حَضْرَةِ الشَّيْخِ مُحَمَّدْ هَاشِمْ أَشْعَرِي وَكِيَاهِيْ عَبْدُ الْوَهَّابِ حَسْبُ الله وَكِيَاهِي بِشْرِي شَنْسُوْرِي وَكِيَاهِي رَمْلِي تَمِيْم............',
        latin: "Al-Fâtihah ilâ hadhratisy-Syaikh Muhammad Hasyim Asy'ari, wa Kiai 'Abdul Wahhab Hasbullah, wa Kiai Bisri Syansuri, wa Kiai Romli Tamim.....",
        translation: "Al-Fatihah teruntuk haribaan Hadratussyaikh KH. M. Hasyim Asy'ari, KH. Abdul Wahab Chasbullah, KH. Bisri Syansuri, dan KH. Romli Tamim (Penyusun Istighotsah).",
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h3-item-2',
        title: '٢. أَسْتَغْفِرُ اللَّهَ الْعَظِيْمَ (٣×)',
        arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيْمَ',
        latin: "Astaghfirullâhal-'azhîm.",
        translation: 'Aku memohon ampunan kepada Allah Yang Maha Agung.',
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h3-item-3',
        title: '٣. لَاحَوْلَ وَلَاقُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ (٣×)',
        arabic: 'لَاحَوْلَ وَلَاقُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ',
        latin: "Lâ hawla walâ quwwata illâ billâhil-'Aliyyil-'Azhîm.",
        translation: 'Tiada daya untuk menjauhi maksiat dan tiada kekuatan untuk beribadah melainkan dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung.',
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h3-item-4',
        title: '٤. الصَّلَاةُ عَلَى النَّبِيِّ ﷺ (٣×)',
        arabic: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ',
        latin: "Allâhumma shalli 'alâ sayyidinâ Muhammadin wa 'alâ âli sayyidinâ Muhammad.",
        translation: 'Ya Allah, limpahkanlah rahmat takzim kepada junjungan kami Nabi Muhammad beserta keluarga junjungan kami Nabi Muhammad.',
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h3-item-5',
        title: '٥. دُعَاءُ يُوْنُسَ عَلَيْهِ السَّلَامُ (٤٠×)',
        arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِيْنَ',
        latin: "Lâ ilâha illâ Anta subhânaka innî kuntu minazh-zhâlimîn.",
        translation: 'Tiada Tuhan selain Engkau, Maha Suci Engkau, sungguh aku termasuk orang-orang yang berbuat zalim.',
        repeat: '٤٠×',
        counterMax: 40
      },
      {
        id: 'h3-item-6',
        title: '٦. يَا أَللهُ يَا قَدِيْمُ (٣٣×)',
        arabic: 'يَا أَللهُ يَا قَدِيْمُ',
        latin: 'Yâ Allâhu yâ Qadîm.',
        translation: 'Wahai Allah, wahai Dzat Yang Maha Terdahulu tanpa permulaan.',
        repeat: '٣٣×',
        counterMax: 33
      },
      {
        id: 'h3-item-7',
        title: '٧. يَا سَمِيْعُ يَا بَصِيْرُ (٣٣×)',
        arabic: 'يَا سَمِيْعُ يَا بَصِيْرُ',
        latin: 'Yâ Samî\'u yâ Bashîr.',
        translation: 'Wahai Dzat Yang Maha Mendengar lagi Maha Melihat.',
        repeat: '٣٣×',
        counterMax: 33
      },
      {
        id: 'h3-item-8',
        title: '٨. يَا مُبْدِعُ يَا خَالِقُ (٣٣×)',
        arabic: 'يَا مُبْدِعُ يَا خَالِقُ',
        latin: 'Yâ Mubdi\'u yâ Khâliq.',
        translation: 'Wahai Dzat Yang Maha Mengawali ciptaan lagi Maha Menciptakan segala sesuatu.',
        repeat: '٣٣×',
        counterMax: 33
      },
      {
        id: 'h3-item-9',
        title: '٩. يَا حَفِيْظُ يَا نَصِيْرُ يَا وَكِيْلُ يَا اللهُ (٣٣×)',
        arabic: 'يَا حَفِيْظُ يَا نَصِيْرُ يَا وَكِيْلُ يَا اللهُ',
        latin: 'Yâ Hafîzhu yâ Nashîru yâ Wakîlu yâ Allâh.',
        translation: 'Wahai Dzat Yang Maha Menjaga, wahai Dzat Yang Maha Menolong, wahai Dzat Yang Maha Mewakili, wahai Allah.',
        repeat: '٣٣×',
        counterMax: 33
      },
      {
        id: 'h3-item-10',
        title: '١٠. يَا حَيُّ يَا قَيُّوْمُ بِرَحْمَتِكَ أَسْتَغِيْثُ (٣٣×)',
        arabic: 'يَا حَيُّ يَا قَيُّوْمُ بِرَحْمَتِكَ أَسْتَغِيْثُ',
        latin: 'Yâ Hayyu yâ Qayyûmu birahmatika astaghîts.',
        translation: 'Wahai Dzat Yang Maha Hidup lagi Maha Berdiri Sendiri, dengan rahmat-Mu aku memohon pertolongan.',
        repeat: '٣٣×',
        counterMax: 33
      },
      {
        id: 'h3-item-11',
        title: '١١. يَا لَطِيْفُ (٤١×)',
        arabic: 'يَا لَطِيْفُ',
        latin: 'Yâ Lathîf.',
        translation: 'Wahai Dzat Yang Maha Lembut perlakuan-Nya terhadap hamba-Nya.',
        repeat: '٤١×',
        counterMax: 41
      },
      {
        id: 'h3-item-12',
        title: '١٢. اسْتِغْفَارُ الْمَغْفِرَةِ (٣٣×)',
        arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيْمَ إِنَّهُ كَانَ غَفَّارًا',
        latin: "Astaghfirullâhal-'Azhîma innahû kâna Ghaffârâ.",
        translation: 'Aku memohon ampunan kepada Allah Yang Maha Agung, sesungguhnya Dia Maha Pengampun.',
        repeat: '٣٣×',
        counterMax: 33
      },
      {
        id: 'h3-item-13',
        title: '١٣. صَلَاةُ اسْتِغَاثَةِ أَدْرِكْنِي يَا الله (٣×)',
        arabic: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ قَدْ ضَاقَتْ حِيْلَتِي أَدْرِكْنِي يَا الله',
        latin: "Allâhumma shalli 'alâ sayyidinâ Muhammadin qad dhâqat hîlatî adriknî yâ Allâh.",
        translation: 'Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad, sungguh telah sempit daya upayaku, maka tolonglah dan selamatkanlah aku wahai Allah.',
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h3-item-14',
        title: '١٤. الصَّلَاةُ النَّارِيَّةُ (١×)',
        arabic: 'اللَّهُمَّ صَلِّ صَلَاةً كَامِلَةً وَسَلَّمْ سَلَامًا تَامًّا عَلَى سَيِّدِنَا مُحَمَّدِ الَّذِي تَنْحَلُّ بِهِ الْعُقَدُ وَتَنْفَرِجُ بِهِ الْكُرَبُ وَتُقْضَى بِهِ الْحَوَائِجُ وَتُنَالُ بِهِ الرَّغَائِبُ وَحُسْنُ الْخَوَاتِمِ وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيْمِ وَعَلَى آلِهِ وَصَحْبِهِ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُوْمٍ لَكَ',
        latin: "Allâhumma shalli shalâtan kâmilatan wa sallim salâman tâmman 'alâ sayyidinâ Muhammadinilladzî tanhallu bihil-'uqadu, wa tanfariju bihil-kurabu, wa tuqdhâ bihil-hawâ-iju, wa tunâlu bihir-raghâ-ibu wa husnul-khawâtimi, wa yustasqal-ghamâmu biwajhihil-karîmi, wa 'alâ âlihî wa shahbihî fî kulli lamhatin wa nafasin bi'adadi kulli ma'lûmin lak.",
        translation: "Ya Allah, limpahkanlah shalawat yang sempurna dan salam yang utuh kepada junjungan kami Nabi Muhammad, yang dengannya terurai segala ikatan kesulitan, lenyap segala kesedihan, terpenuhi segala hajat kebutuhan, tercapai segala keinginan dan akhir hidup yang baik (husnul khatimah), serta dimohonkan siraman hujan dari mendung berkat kemuliaan wajahnya yang mulia, juga kepada segenap keluarga dan sahabatnya pada setiap kedipan mata dan hembusan napas sebanyak bilangan segala yang Engkau ketahui.",
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h3-item-15',
        title: '١٥. يَا بَدِيْعُ (٤١×)',
        arabic: 'يَا بَدِيْعُ',
        latin: 'Yâ Badî\'u.',
        translation: 'Wahai Dzat Pencipta segala sesuatu yang tiada tandingannya.',
        repeat: '٤١×',
        counterMax: 41
      },
      {
        id: 'h3-item-16',
        title: '١٦. حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ (٣٣×)',
        arabic: 'حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ',
        latin: "Hasbunallâhu wa ni'mal-wakîl.",
        translation: 'Cukuplah Allah menjadi Penolong kami dan Dia adalah sebaik-baik Pelindung.',
        repeat: '٣٣×',
        counterMax: 33
      },
      {
        id: 'h3-item-17',
        title: '١٧. سُوْرَةُ يس (١×)',
        arabic: 'يس',
        latin: 'Yâ Sîn.',
        translation: 'Yaa Siiin (Jantung Al-Qur\'an, dibaca dengan niat keselamatan, keberkahan, dan hajat dunia-akhirat).',
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h3-item-18',
        title: '١٨. التَّكْبِيْرُ وَدُعَاءُ النَّصْرِ (٣×)',
        arabic: 'اللهُ أَكْبَرُ ، اللهُ أَكْبَرُ ، اللهُ أَكْبَرُ ، يَا رَبَّنَا وَإِلَهَنَا وَسَيِّدَنَا أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِيْنَ',
        latin: "Allâhu Akbar (3x), yâ Rabbanâ wa Ilâhanâ wa Sayyidanâ Anta mawlânâ fanshurnâ 'alal-qawmil-kâfirîn.",
        translation: 'Allah Maha Besar (3x), wahai Tuhan kami, Sesembahan kami, dan Tuan kami, Engkaulah Penolong kami, maka tolonglah kami menghadapi kaum yang kafir.',
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h3-item-19',
        title: '١٩. التَّحْصِيْنُ الْأَعْظَمُ بِأَلْفِ أَلْفِ لَاحَوْلَ (٣×)',
        arabic: 'حَصَّنْتُكُمْ بِالْحَيِّ الْقَيُّوْمِ الَّذِيْ لَا يَمُوْتُ أَبَدًا وَدَفَعْتُ عَنْكُمُ السُّوْءَ بِأَلْفِ أَلْفِ لَاحَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ',
        latin: "Hashshantukum bil-Hayyil-Qayyûmilladzî lâ yamûtu abadâ, wa dafa'tu 'ankumus-sû-a bi-alfi alfi lâ hawla walâ quwwata illâ billâhil-'Aliyyil-'Azhîm.",
        translation: 'Aku bentengi kalian dengan perlindungan Dzat Yang Maha Hidup lagi Maha Berdiri Sendiri yang tidak pernah mati selamanya, dan aku tolak dari kalian segala marabahaya dengan sejuta kalimat: Laa hawla wa laa quwwata illaa billaahil \'Aliyyil \'Azhiim.',
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h3-item-20',
        title: '٢٠. شُكْرُ نِعْمَةِ الْإِسْلَامِ (٣×)',
        arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَنْعَمَ عَلَيْنَا وَهَدَانَا عَلَى دِيْنِ الْإِسْلَامِ',
        latin: "Alhamdulillâhilladzî an'ama 'alaynâ wa hadânâ 'alâ dînil-Islâm.",
        translation: 'Segala puji bagi Allah yang telah menganugerahkan kenikmatan kepada kami dan menunjuki kami kepada agama Islam.',
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h3-item-21',
        title: '٢١. بَسْمَلَةُ التَّفْوِيْضِ وَالْحِفْظِ (١×)',
        arabic: `بِسْمِ اللهِ مَاشَاءَ اللهُ لَايَسُوْقُ الْخَيْرَ إِلَّا اللهِ
بِسْمِ اللهِ مَاشَاءَ اللهُ لَايَصْرِفُ السُّوْءَ إِلَّا اللهِ
بِسْمِ اللهِ مَاشَاءَ اللهُ مَاكَانَ مِنْ نِعْمَةٍ فَمِنَ اللَّهِ
بِسْمِ اللهِ مَاشَاءَ اللهُ لَاحَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ`,
        latin: "Bismillâhi mâ syâ-Allâhu lâ yasûqul-khaira illallâh. Bismillâhi mâ syâ-Allâhu lâ yashrifus-sû-a illallâh. Bismillâhi mâ syâ-Allâhu mâ kâna min ni'matin fa-minallâh. Bismillâhi mâ syâ-Allâhu lâ hawla walâ quwwata illâ billâhil-'Aliyyil-'Azhîm.",
        translation: "Dengan nama Allah, atas kehendak Allah, tiada yang mendatangkan kebaikan selain Allah. Dengan nama Allah, atas kehendak Allah, tiada yang menyingkirkan keburukan selain Allah. Dengan nama Allah, atas kehendak Allah, nikmat apa pun yang ada maka semata-mata dari Allah. Dengan nama Allah, atas kehendak Allah, tiada daya dan tiada kekuatan kecuali dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung.",
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h3-item-22',
        title: '٢٢. بَيْتُ اسْتِعْطَافِ الْمَغْفِرَةِ وَالْقَهْرِ (٣×)',
        arabic: `سَأَلْتُكَ يَا غَفَّارُ عَفْوًا وَتَوْبَةً
وَبِالْقَهْرِ يَا قَهَّارُ خُذْ مَنْ تَحَيَّلَا`,
        latin: "Sa-altuka yâ Ghaffâru 'afwan wa tawbatan, wa bil-qahri yâ Qahhâru khudz man tahayyalâ.",
        translation: "Aku memohon kepada-Mu wahai Dzat Maha Pengampun maaf dan taubat, dan dengan kegagahan-Mu wahai Dzat Maha Perkasa renggutlah (hukumlah) orang yang berbuat tipu daya muslihat.",
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h3-item-23',
        title: '٢٣. دُعَاءُ اسْتِرْدَادِ حَقِّ الْمُسْلِمِيْنَ (٣×)',
        arabic: 'يَا جَبَّارُ يَا قَهَّارُ يَا ذَا الْبَطْشِ الشَّدِيْدِ خُذْ حَقَّنَا وَحَقَّ الْمُسْلِمِيْنَ مِمَّنْ ظَلَمَنَا وَالْمُسْلِمِيْنَ وَتَعَدَّى عَلَيْنَا وَعَلَى الْمُسْلِمِيْنَ',
        latin: "Yâ Jabbâru yâ Qahhâru yâ Dzal-bathsyisy-syadîd, khudz haqqanâ wa haqqal-muslimîna mim-man zhalamanâ wal-muslimîna wa ta'addâ 'alaynâ wa 'alal-muslimîn.",
        translation: "Wahai Dzat Yang Maha Memaksa kehendak-Nya, wahai Dzat Yang Maha Menundukkan, wahai Pemilik Siksa Yang Amat Dahsyat, ambillah (kembalikanlah) hak kami dan hak seluruh kaum muslimin dari orang-orang yang menzalimi kami dan kaum muslimin, serta berbuat aniaya melampaui batas atas kami dan atas kaum muslimin.",
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'h3-item-24',
        title: '٢٤. الْفَاتِحَةُ',
        arabic: `بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ (١) الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ (٢) الرَّحْمَنِ الرَّحِيْمِ (٣) مَالِكِ يَوْمِ الدِّيْنِ (٤) إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ (٥) اهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ (٦) صِرَاطَ الَّذِيْنَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ (٧) آمِيْنَ`,
        latin: "Bismillâhir-rahmânir-rahîm. Alhamdulillâhi Rabbil-'âlamîn. Ar-Rahmânir-Rahîm. Mâliki yawmid-dîn. Iyyâka na'budu wa iyyâka nasta'în. Ihdinash-shirâthal-mustaqîm. Shirâthalladzîna an'amta 'alayhim ghayril-maghdhûbi 'alayhim waladh-dhâllîn. Âmîn.",
        translation: "Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Yang Maha Pengasih lagi Maha Penyayang. Pemilik hari pembalasan. Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami memohon pertolongan. Tunjukilah kami jalan yang lurus. Yaitu jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan jalan mereka yang dimurkai, dan bukan pula jalan mereka yang sesat. Kabulkanlah doa kami ya Allah.",
        repeat: '١×',
        counterMax: 1
      },
      {
        id: 'h3-item-25',
        title: '٢٥. التَّهْلِيْلُ (١٠٠× / ٤٠× / ٣٣× / ١٠×)',
        arabic: `أَفْضَلُ الذِّكْرِ فَاعْلَمْ أَنَّهُ:

لَا إِلَهَ إِلَّا اللهُ مُحَمَّدٌ رَسُوْلُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ

لَا إِلَهَ إِلَّا اللهُ (حَيٌّ مَوْجُوْدٌ)
لَا إِلَهَ إِلَّا اللهُ (حَيٌّ مَعْبُوْدٌ)
لَا إِلَهَ إِلَّا اللهُ (حَيٌّ بَاقٍ الَّذِي لَا يَمُوْتُ أَبَدًا)`,
        latin: "Afdhaludz-dzikri fa'lam annahû: Lâ ilâha illallâhu Muhammadur-Rasûlullâhi shallallâhu 'alaihi wa sallam. Lâ ilâha illallâh (Hayyun Mawjûd). Lâ ilâha illallâh (Hayyun Ma'bûd). Lâ ilâha illallâh (Hayyun Bâqinilladzî lâ yamûtu abadâ).",
        translation: "Ketahuilah bahwa dzikir yang paling utama adalah: Tiada Tuhan selain Allah, Nabi Muhammad adalah utusan Allah ﷺ. Tiada Tuhan selain Allah (Maha Hidup lagi Maha Ada). Tiada Tuhan selain Allah (Maha Hidup lagi Maha Disembah). Tiada Tuhan selain Allah (Maha Hidup lagi Kekal yang tiada mati selamanya).",
        repeat: '٣٣×',
        counterMax: 33
      }
    ]
  },
  {
    id: 'bagian-4',
    number: 4,
    shortTitle: 'Syaikhona Kholil',
    fullTitle: 'BAGIAN 4: ROTIB SYAIKHONA KHOLIL BANGKALAN',
    subtitle: 'KH. Muhammad Kholil bin Yasin — Kepang, Bangkalan',
    pageInfo: 'Naskah Turots Kepang Bangkalan',
    adabNotice: 'SELESAI DIBACA MOHON DISIMPAN YANG RAPIH',
    sections: [
      {
        id: 'rsk-mukaddimah',
        title: 'الْمُقَدِّمَةُ — Pembuka & Hamdalah',
        arabic: `بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ

أَعُوْذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ

الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ، حَمْدًا كَثِيْرًا طَيِّبًا مُبَارَكًا فِيْهِ، يُحِبُّ اللهُ أَنْ يُحْمَدَ بِهَا وَيَرْضَى لِمَنْ حَمِدَهُ بِهَا. وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ خَيْرِتِهِ مِنْ خَلْقِهِ، وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ تَسْلِيْمًا كَثِيْرًا. أَمَّا بَعْدُ`,
        latin: "Bismillâhir-rahmânir-rahîm. A'ûdzu billâhi minasy-syaithânir-rajîm. Alhamdulillâhi Rabbil-'âlamîn, hamdan katsîran thayyiban mubârakan fîh, yuhibbullâhu an yuhmada bihâ wa yardhâ liman hamidahû bihâ. Wash-shalâtu was-salâmu 'alâ sayyidinâ Muhammadin khayratihî min khalqih, wa 'alâ âlihî wa shahbihî wa sallim taslîman katsîrâ. Ammâ ba'du.",
        translation: "Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Aku berlindung kepada Allah dari godaan setan yang terkutuk. Segala puji bagi Allah Tuhan semesta alam, pujian yang banyak, baik, lagi penuh keberkahan, yang Allah cintai pujian tersebut dan meridhai orang yang memuji-Nya dengannya. Shalawat dan salam semoga tercurah limpahkan kepada junjungan kami Nabi Muhammad, makhluk pilihan terbaik-Nya, serta keluarga dan para sahabatnya, dengan keselamatan yang melimpah ruah. Amma ba'du."
      },
      {
        id: 'rsk-istighfar',
        title: '📿 أَوَّلًا: الِاسْتِغْفَارُ — ١. أَسْتَغْفِرُ اللهَ الْعَظِيْمَ (٣×)',
        arabic: 'أَسْتَغْفِرُ اللهَ الْعَظِيْمَ الَّذِيْ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ وَأَتُوْبُ إِلَيْهِ',
        latin: "Astaghfirullâhal-'azhîm alladzî lâ ilâha illâ huwal-hayyul-qayyûmu wa atûbu ilaih (3x).",
        translation: "Aku memohon ampunan kepada Allah Yang Maha Agung, yang tiada Tuhan selain Dia Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya.",
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'rsk-tasbih-tahmid-hauqalah',
        title: '٢. التَّسْبِيْحُ وَالتَّحْمِيْدُ وَالتَّهْلِيْلُ وَالْحَوْقَلَةُ (٣×)',
        arabic: 'سُبْحَانَ اللهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ',
        latin: "Subhânallâhi wal-hamdulillâhi walâ ilâha illallâhu wallâhu akbar, walâ hawla walâ quwwata illâ billâhil-'aliyyil-'azhîm (3x).",
        translation: "Maha Suci Allah, segala puji bagi Allah, tiada Tuhan selain Allah, dan Allah Maha Besar, serta tiada daya dan upaya kecuali dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung.",
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'rsk-tahlil-arsy-1',
        title: '٣. تَهْلِيْلُ رَبِّ الْعَرْشِ الْعَظِيْمِ (٣×)',
        arabic: 'لَا إِلَهَ إِلَّا اللهُ رَبُّ الْعَرْشِ الْعَظِيْمِ',
        latin: "Lâ ilâha illallâhu Rabbul-'arsyil-'azhîm (3x).",
        translation: "Tiada Tuhan selain Allah, Tuhan Pemilik Singgasana yang Maha Agung.",
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'rsk-tahlil-arsy-2',
        title: '٤. تَهْلِيْلُ رَبِّ السَّمَاوَاتِ وَالْأَرْضِ (٣×)',
        arabic: 'لَا إِلَهَ إِلَّا اللهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيْمِ',
        latin: "Lâ ilâha illallâhu Rabbus-samâwâti wa Rabbul-ardhi wa Rabbul-'arsyil-karîm (3x).",
        translation: "Tiada Tuhan selain Allah, Tuhan Penguasa langit-langit, Tuhan Penguasa bumi, dan Tuhan Pemilik Singgasana yang Mulia.",
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'rsk-tasbih-samawat-sab',
        title: '٥. تَسْبِيْحُ السَّمَاوَاتِ السَّبْعِ (٣×)',
        arabic: 'سُبْحَانَ اللهِ رَبِّ السَّمَاوَاتِ السَّبْعِ وَرَبِّ الْعَرْشِ الْعَظِيْمِ',
        latin: "Subhânallâhi Rabbis-samâwâtis-sab'i wa Rabbil-'arsyil-'azhîm (3x).",
        translation: "Maha Suci Allah Tuhan Penguasa tujuh lapis langit dan Tuhan Pemilik Singgasana yang Maha Agung.",
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'rsk-tasbih-khala-iq',
        title: '٦. تَسْبِيْحُ رَبِّ الْخَلَائِقِ كُلِّهَا (٣×)',
        arabic: 'سُبْحَانَ اللهِ رَبِّ الْخَلَائِقِ كُلِّهَا',
        latin: "Subhânallâhi Rabbil-khalâ-iqi kullihâ (3x).",
        translation: "Maha Suci Allah Tuhan Pencipta seluruh makhluk ciptaan-Nya.",
        repeat: '٣×',
        counterMax: 3
      },
      {
        id: 'rsk-tasbih-hamdihi-33',
        title: '٧. سُبْحَانَ اللهِ وَبِحَمْدِهِ سُبْحَانَ اللهِ الْعَظِيْمِ (٣٣×)',
        arabic: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ سُبْحَانَ اللهِ الْعَظِيْمِ',
        latin: "Subhânallâhi wa bihamdihî subhânallâhil-'azhîm (33x).",
        translation: "Maha Suci Allah dengan memuji-Nya, Maha Suci Allah Yang Maha Agung.",
        repeat: '٣٣×',
        counterMax: 33
      },
      {
        id: 'rsk-hamdalah-33',
        title: '٨. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ (٣٣×)',
        arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ',
        latin: "Alhamdulillâhi Rabbil-'âlamîn (33x).",
        translation: "Segala puji bagi Allah Tuhan semesta alam.",
        repeat: '٣٣×',
        counterMax: 33
      },
      {
        id: 'rsk-takbir-33',
        title: '٩. اللهُ أَكْبَرُ (٣٣×)',
        arabic: 'اللهُ أَكْبَرُ',
        latin: "Allâhu akbar (33x).",
        translation: "Allah Maha Besar.",
        repeat: '٣٣×',
        counterMax: 33
      },
      {
        id: 'rsk-tahlil-tauhid-10',
        title: '١٠. تَهْلِيْلُ التَّوْحِيْدِ (١٠×)',
        arabic: 'لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ',
        latin: "Lâ ilâha illallâhu wahdahû lâ syarîka lah, lahul-mulku wa lahul-hamdu wa huwa 'alâ kulli syai-in qadîr (10x).",
        translation: "Tiada Tuhan selain Allah Yang Maha Esa, tiada sekutu bagi-Nya. Bagi-Nya segala kerajaan dan bagi-Nya segala puji, dan Dia Maha Kuasa atas segala sesuatu.",
        repeat: '١٠×',
        counterMax: 10
      },
      {
        id: 'rsk-hasbunallah-7',
        title: '١١. حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ (٧×)',
        arabic: 'حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيْلُ، نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيْرُ',
        latin: "Hasbunallâhu wa ni'mal-wakîl, ni'mal-mawlâ wa ni'man-nashîr (7x).",
        translation: "Cukuplah Allah bagi kami dan Dia adalah sebaik-baik Pelindung, sebaik-baik Penolong dan sebaik-baik Pembela.",
        repeat: '٧×',
        counterMax: 7
      },
      {
        id: 'rsk-hauqalah-7',
        title: '١٢. الْحَوْقَلَةُ (٧×)',
        arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيْمِ',
        latin: "Lâ hawla walâ quwwata illâ billâhil-'aliyyil-'azhîm (7x).",
        translation: "Tiada daya dan tiada upaya kecuali dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung.",
        repeat: '٧×',
        counterMax: 7
      },
      {
        id: 'rsk-sholawat-1',
        title: '📿 ثَانِيًا: الصَّلَاةُ عَلَى النَّبِيِّ ﷺ — Shalawat Penyingkap Segala Perkara & Hajat',
        arabic: `اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُجَلِّيْ لَنَا بِهَا الْأُمُوْرَ، وَتَكْشِفُ لَنَا بِهَا الْغُرُوْرَ، وَتَقْضِيْ لَنَا بِهَا الْحَاجَاتِ، وَتُنَجِّيْنَا بِهَا مِنَ الْكُرُبَاتِ وَالْآفَاتِ، وَتُطَهِّرُنَا بِهَا مِنَ السَّيِّئَاتِ، وَتَرْفَعُ لَنَا بِهَا الدَّرَجَاتِ، وَتُبَيِّنُ لَنَا بِهَا الْخَيْرَاتِ، وَتَغْفِرُ لَنَا بِهَا الذَّنُوْبَ وَالْخَطِيْئَاتِ، وَتُوَفِّقُنَا بِهَا لِمَرْضَاتِ رَبِّنَا، وَتُجِيْرُنَا بِهَا مِنْ عَذَابِ النَّارِ، وَتَجْعَلُنَا بِهَا مِنْ عِبَادِكَ الصَّالِحِيْنَ الَّذِيْنَ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُوْنَ`,
        latin: "Allâhumma shalli 'alâ sayyidinâ Muhammadin shalâtan tujallî lanâ bihal-umûr, wa taksyifu lanâ bihal-ghurûr, wa taqdhî lanâ bihal-hâjât, wa tunajjînâ bihâ minal-kurubâti wal-âfât, wa tuthahhirunâ bihâ minas-sayyi-ât, wa tarfa'u lanâ bihad-darajât, wa tubayyinu lanâ bihal-khayrât, wa taghfiru lanâ bihadz-dzunûba wal-khathî-ât, wa tuwaffiqunâ bihâ li-mardhâti Rabbinâ, wa tujîrunâ bihâ min 'adzâbin-nâr, wa taj'alunâ bihâ min 'ibâdikas-shâlihînal-ladzîna lâ khawfun 'alayhim walâ hum yahzanûn.",
        translation: "Ya Allah limpahkanlah shalawat kepada junjungan kami Nabi Muhammad, shalawat yang dengannya Engkau menyingkapkan terang segala urusan kami, menghilangkan tipu daya dari kami, memenuhi hajat-hajat kami, menyelamatkan kami dari kesulitan dan marabahaya, menyucikan kami dari kesalahan, mengangkat derajat kami, menampakkan kebaikan-kebaikan bagi kami, mengampuni dosa dan kekeliruan kami, memberi taufiq menuju keridhaan Tuhan kami, menyelamatkan kami dari siksa neraka, dan menjadikan kami tergolong hamba-hamba-Mu yang saleh yang tiada rasa takut atas mereka dan tiada bersedih hati."
      },
      {
        id: 'rsk-sholawat-2',
        title: 'Shalawat Ahli Ilmu Lahir & Batin',
        arabic: 'اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تَجْعَلُنَا بِهَا مِنْ أَهْلِ الْعِلْمِ ظَاهِرًا وَبَاطِنًا، وَتَحْشُرُنَا بِعِبَادِكَ الصَّالِحِيْنَ فِي دُنْيَانَا وَأُخْرَانَا، وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ',
        latin: "Allâhumma shalli 'alâ sayyidinâ Muhammadin shalâtan taj'alunâ bihâ min ahlil-'ilmi zhâhiran wa bâthinâ, wa tahsyurunâ bi-'ibâdikas-shâlihîna fî dunyânâ wa ukhrânâ, wa 'alâ âlihî wa shahbihî wa sallim.",
        translation: "Ya Allah limpahkanlah shalawat kepada junjungan kami Nabi Muhammad, shalawat yang dengannya Engkau menjadikan kami tergolong ahli ilmu baik lahir maupun batin, menghimpun kami bersama hamba-hamba-Mu yang saleh di dunia dan akhirat kami, serta kepada keluarga dan sahabatnya dan berikanlah keselamatan."
      },
      {
        id: 'rsk-doa-1',
        title: "📿 ثَالِثًا: الدُّعَاءُ — Doa Kemudahan, Ziarah Haramain & Ma'rifat",
        arabic: `اَللَّهُمَّ يَسِّرْ وَلَا تُعَسِّرْ، وَأَتِمِّ بِالْخَيْرِ فِي الدُّنْيَا وَالْآخِرَةِ

اَللَّهُمَّ يَسِّرْ لَنَا وَبَلِّغْنَا زِيَارَةَ مَكَّةَ وَالْمَدِيْنَةَ وَالْمَسْجِدِ الْحَرَامِ، وَارْزُقْنَا السَّلَامَةَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، بِجَاهِ سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ

اَللَّهُمَّ يَا رَحْمٰنُ يَا رَحِيْمُ، أَكْرِمْنَا بِمَعْرِفَتِكَ وَمَعْرِفَةِ نَبِيِّكَ سَيِّدِنَا مُحَمَّدٍ، وَأَكْرِمْنَا بِمُتَابَعَتِهِ، وَاجْعَلْنَا مِنْ أَحْبَابِهِ وَأَصْحَابِهِ وَأَتْبَاعِهِ، وَتَوَفَّنَا عَلَى دِيْنِهِ، وَاحْشُرْنَا فِي زُمْرَتِهِ، وَأَوْرِدْنَا حَوْضَهُ، وَاسْقِنَا مِنْ كَوْثَرِهِ، وَأَدْخِلْنَا الْجَنَّةَ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِيْنَ

اَللَّهُمَّ افْتَحْ عَلَيْنَا حِكْمَتَكَ وَانْشُرْ عَلَيْنَا رَحْمَتَكَ مِنْ خَزَائِنِ رَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِيْنَ`,
        latin: "Allâhumma yassir walâ tu'assir, wa atimm bil-khayri fid-dunyâ wal-âkhirah. Allâhumma yassir lanâ wa ballighnâ ziyârata Makkata wal-Madînata wal-Masjidil-Harâm, warzuqnâs-salâmata wal-'âfiyata fid-dunyâ wal-âkhirah, bi-jâhi sayyidinâ Muhammadin shallallâhu 'alaihi wa sallam. Allâhumma yâ Rahmânu yâ Rahîm, akrimnâ bi-ma'rifatika wa ma'rifati Nabiyyika sayyidinâ Muhammad, wa akrimnâ bi-mutâba'atih, waj'alnâ min ahbâbihî wa ashhâbihî wa atbâ'ih, wa tawaffanâ 'alâ dînih, wahsyurnâ fî zumratih, wa awridnâ hawdhah, wasqinâ min kawtsarih, wa adkhilnal-jannata bi-rahmatika yâ Arhamar-Râhimîn. Allâhummaftah 'alaynâ hikmataka wansyur 'alaynâ rahmataka min khazâ-ini rahmatika yâ Arhamar-Râhimîn.",
        translation: "Ya Allah mudahkanlah dan jangan Engkau persulit, dan sempurnakanlah dengan kebaikan di dunia dan di akhirat. Ya Allah mudahkanlah bagi kami dan sampaikanlah kami untuk menziarahi Makkah, Madinah, dan Masjidil Haram, serta anugerahkanlah kami keselamatan dan kesehatan di dunia dan akhirat, dengan kemuliaan junjungan kami Nabi Muhammad ﷺ. Ya Allah wahai Yang Maha Pengasih lagi Maha Penyayang, muliakanlah kami dengan mengenal-Mu dan mengenal Nabi-Mu junjungan kami Nabi Muhammad, muliakanlah kami dengan meneladaninya, jadikanlah kami termasuk orang-orang yang mencintainya, sahabatnya, dan pengikutnya, wafatkanlah kami dalam agamanya, kumpulkanlah kami dalam golongannya, hantarkanlah kami ke telaganya, berilah kami minum dari telaga Kautsar-nya, dan masukkanlah kami ke surga dengan rahmat-Mu wahai Dzat Yang Maha Pengasih dari segala yang mengasihi. Ya Allah bukakanlah untuk kami hikmah-Mu dan tebarkanlah kepada kami rahmat-Mu dari perbendaharaan rahmat-Mu, wahai Dzat Yang Maha Pengasih dari segala yang mengasihi."
      },
      {
        id: 'rsk-doa-sapu-jagad-fatihah',
        title: 'Penutup & Fatihah lil Muallif Syaikhona Kholil',
        arabic: `رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ

سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ، وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ، وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ

بِسْمِ اللهِ الْفَاتِحَةُ لِوَجْهِ اللهِ الْكَرِيْمِ، وَلِرَسُوْلِهِ سَيِّدِنَا مُحَمَّدٍ، وَلِمُؤَلِّفِ هَذَا الرَّوْتِبِ سَيِّدِنَا الشَّيْخِ مُحَمَّدْ خَلِيْلِ بْنِ يَاسِيْنَ، وَلِجَمِيْعِ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ، الْفَاتِحَةُ`,
        latin: "Rabbanâ âtinâ fid-dunyâ hasanah, wa fil-âkhirati hasanah, wa qinâ 'adzâban-nâr. Subhâna Rabbika Rabbil-'izzati 'ammâ yashifûn, wa salâmun 'alal-mursalîn, wal-hamdulillâhi Rabbil-'âlamîn. Bismillâhil-Fâtihah li-wajhillâhil-karîm, wa li-Rasûlihî sayyidinâ Muhammad, wa li-mu-allifi hâdzar-râtibi sayyidinas-Syaikh Muhammad Kholîlibni Yâsîn, wa li-jamî'il-muslimîna wal-muslimât, Al-Fâtihah.",
        translation: "Wahai Tuhan kami, berikanlah kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami dari siksa neraka. Maha Suci Tuhanmu Pemilik Kemuliaan dari apa yang mereka sifatkan, keselamatan semoga tercurah kepada para Rasul, dan segala puji bagi Allah Tuhan semesta alam. Dengan nama Allah, Al-Fatihah demi Dzat Allah Yang Maha Mulia, dan bagi Rasul-Nya junjungan kami Nabi Muhammad, dan bagi penyusun Ratib ini junjungan kami Syaikh Muhammad Kholil bin Yasin, serta bagi seluruh kaum muslimin dan muslimat, Al-Fatihah."
      }
    ]
  },
  MAULID_AL_BARZANJI_BAGIAN
];
