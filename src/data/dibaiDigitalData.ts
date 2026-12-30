export interface DibaiDigitalChapter {
  id: string;
  number: number;
  title: string;
  arabicTitle: string;
  manuscriptPage: number; // Link directly to exact page in manuscript PDF
  isMahallulQiyam?: boolean;
  isQasidah?: boolean;
  tarji?: string;
  arabic: string;
  latin: string;
  translation: string;
}

export const DIBAI_DIGITAL_META = {
  title: "Maulid Ad-Diba’i (Versi Teks Digital)",
  arabicTitle: 'مَوْلِدُ الدِّيْبَعِيِّ',
  author: "Al-Imam Al-Jalil Abdurrahman Ad-Diba’i (w. 944 H)",
  source: 'Disusun merujuk Kitab Majmu‘ah Al-Mawalid — Salsabil Indonesia (hlm. ٢–٣٨)',
  coverImage: '/assets/aistudio/1797778211411_f7e45be4.png',
};

export const DIBAI_DIGITAL_CHAPTERS: DibaiDigitalChapter[] = [
  {
    id: 'dibai-dig-1',
    number: 1,
    title: 'Sholawat Pembuka: Yâ Rabbi Shalli ‘Alâ Muhammad',
    arabicTitle: 'يَا رَبِّ صَلِّ عَلَى مُحَمَّدْ',
    manuscriptPage: 2,
    isQasidah: true,
    arabic: `يَا رَبِّ صَلِّ عَلَى مُحَمَّدْ ۞ يَا رَبِّ صَلِّ عَلَيْهِ وَسَلِّمْ
يَا رَبِّ بَلِّغْهُ الْوَسِيْلَةْ ۞ يَا رَبِّ خُصَّهُ بِالْفَضِيْلَةْ
يَا رَبِّ وَارْضَ عَنِ الصَّحَابَةْ ۞ يَا رَبِّ وَارْضَ عَنِ السُّلَالَةْ
يَا رَبِّ وَارْضَ عَنِ الْمَشَايِخْ ۞ يَا رَبِّ فَارْحَمْ وَالِدِيْنَا
يَا رَبِّ وَارْحَمْنَا جَمِيْعًا ۞ يَا رَبِّ وَارْحَمْ كُلَّ مُسْلِمْ
يَا رَبِّ وَاغْفِرْ لِكُلِّ مُذْنِبْ ۞ يَا رَبِّ لَا تَقْطَعْ رَجَانَا
يَا رَبِّ يَا سَامِعْ دُعَانَا ۞ يَا رَبِّ بَلِّغْنَا نَزُوْرُهْ
يَا رَبِّ تَغْشَانَا بِنُوْرِهْ ۞ يَا رَبِّ حِفْظَانَكَ وَأَمَانَكْ
يَا رَبِّ وَاسْكِنَّا جِنَانَكْ ۞ يَا رَبِّ أَجِرْنَا مِنْ عَذَابِكْ
يَا رَبِّ وَارْزُقْنَا الشَّهَادَةْ ۞ يَا رَبِّ حِطْنَا بِالسَّعَادَةْ
يَا رَبِّ وَاصْلِحْ كُلَّ مُصْلِحْ ۞ يَا رَبِّ وَاكْفِ كُلَّ مُؤْذِيْ
يَا رَبِّ نَخْتِمْ بِالْمُشَفَّعْ ۞ يَا رَبِّ صَلِّ عَلَيْهِ وَسَلِّمْ`,
    latin: `Yâ Rabbi shalli ‘alâ Muhammad, Yâ Rabbi shalli ‘alaihi wa sallim.
Yâ Rabbi balligh-hul wasîlah, Yâ Rabbi khushshahu bil-fadhîlah.
Yâ Rabbi wardha ‘anish-shahâbah, Yâ Rabbi wardha ‘anis-sulâlah.
Yâ Rabbi wardha ‘anil-masyâyikh, Yâ Rabbi farham wâlidînâ.
Yâ Rabbi warhamnâ jamî‘â, Yâ Rabbi warham kulla muslim.
Yâ Rabbi waghfir likulli mudznib, Yâ Rabbi lâ taqtha‘ rajânâ.
Yâ Rabbi yâ sâmi‘ du‘ânâ, Yâ Rabbi ballighnâ nazûruh.
Yâ Rabbi taghsyânâ binûrih, Yâ Rabbi hifzhânaka wa amânak.
Yâ Rabbi waskinnâ jinânak, Yâ Rabbi ajirnâ min ‘adzâbik.
Yâ Rabbi warzuqnasy-syahâdah, Yâ Rabbi hithnâ bis-sa‘âdah.
Yâ Rabbi washlih kulla mushlih, Yâ Rabbi wakfi kulla mu’dzî.
Yâ Rabbi nakhtim bil-musyaffa‘, Yâ Rabbi shalli ‘alaihi wa sallim.`,
    translation: `Ya Tuhan kami, limpahkanlah shalawat kepada Nabi Muhammad; limpahkanlah shalawat dan salam kepadanya. Sampaikanlah ia pada derajat wasilah dan khususkanlah ia dengan keutamaan. Ridhailah para sahabat, keturunannya, dan para guru. Rahmatilah orang tua kami, kami semua, dan setiap muslim. Ampunilah setiap pendosa, jangan putuskan harapan kami, kabulkanlah doa kami, dan perkenankanlah kami berziarah kepadanya.`,
  },
  {
    id: 'dibai-dig-2',
    number: 2,
    title: 'Sholawat Pembuka II: Yâ Rasûlallâhi Salâmun ‘Alaik',
    arabicTitle: 'يَا رَسُوْلَ اللهِ سَلَامٌ عَلَيْكَ',
    manuscriptPage: 3,
    isQasidah: true,
    arabic: `يَا رَسُوْلَ اللهِ سَلَامٌ عَلَيْكَ ۞ يَا رَفِيْعَ الشَّانِ وَالدَّرَجِ
عَطْفَةً يَا جِيْرَةَ الْعَلَمِ ۞ يَا أُهَيْلَ الْجُوْدِ وَالْكَرَمِ
نَحْنُ جِيْرَانٌ بِذَا الْحَرَمِ ۞ حَرَمِ الْإِحْسَانِ وَالْحَسَنِ
نَحْنُ مِنْ قَوْمٍ بِهِ سَكَنُوْا ۞ وَبِهِ مِنْ خَوْفِهِمْ آمِنُوْا
وَبِآيَاتِ الْقُرْآنِ عُنُوْا ۞ فَاتَّئِدْ فِيْنَا أَخَا الْوَهَنِ
نَعْرِفُ الْبَطْحَا وَتَعْرِفُنَا ۞ وَالصَّفَا وَالْبَيْتُ يَأْلَفُنَا
أَهْلُ بَيْتِ الْمُصْطَفَى الطُّهُرِ ۞ هُمْ أَمَانُ الْأَرْضِ فَادَّكِرِ
شُبِّهُوْا بِالْأَنْجُمِ الزُّهُرِ ۞ مِثْلَمَا قَدْ جَاءَ فِي السُّنَنِ
رَبِّ فَانْفَعْنَا بِبَرْكَتِهِمْ ۞ وَاهْدِنَا الْحُسْنَى بِحُرْمَتِهِمْ
وَأَمِتْنَا فِيْ طَرِيْقَتِهِمْ ۞ وَمُعَافَاةٍ مِنَ الْفِتَنِ`,
    latin: `Yâ Rasûlallâhi salâmun ‘alaik, yâ rafî‘asy-syâni wad-daraji.
‘Athfatan yâ jîratal-‘alami, yâ uhailal-jûdi wal-karami.
Nahnu jîrânun bidzâl-harami, haramil-ihsâni wal-hasani.
Nahnu min qaumin bihi sakanû, wa bihi min khaufihim âminû.
Wa bi-âyâtil-Qur’âni ‘unû, fatta’id fînâ akhâl-wahani.
Na‘riful-bathhâ wa ta‘rifunâ, wash-shafâ wal-baitu ya’lafunâ.
Ahlu baitil-Mushthafath-thuhuri, hum amânul-ardhi faddakiri.
Syubbihû bil-anjumiz-zuhuri, mitslamâ qad jâ’a fis-sunani.
Rabbi fanfa‘nâ bibarkatihim, wahdinâl-husnâ bihurmatihim.
Wa amitnâ fî tharîqatihim, wa mu‘âfâtin minal-fitani.`,
    translation: `Wahai Rasulullah, salam sejahtera tercurah kepadamu, wahai yang tinggi kedudukan dan derajatnya. Keluarga Nabi Al-Musthafa yang suci adalah pengaman bumi, diibaratkan laksana bintang-bintang yang gemerlapan. Ya Tuhan kami, berilah kami kemanfaatan sebab keberkahan mereka, tunjukilah kami kebaikan demi kemuliaan mereka, dan wafatkanlah kami di atas jalan mereka.`,
  },
  {
    id: 'dibai-dig-3',
    number: 3,
    title: 'Ayat Pembuka: Laqad Jâ’akum & Innallâha',
    arabicTitle: 'لَقَدْ جَاءَكُمْ رَسُوْلٌ مِنْ أَنْفُسِكُمْ',
    manuscriptPage: 4,
    tarji: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    arabic: `بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
لَقَدْ جَاءَكُمْ رَسُوْلٌ مِنْ أَنْفُسِكُمْ عَزِيْزٌ عَلَيْهِ مَا عَنِتُّمْ حَرِيْصٌ عَلَيْكُمْ بِالْمُؤْمِنِيْنَ رَءُوْفٌ رَحِيْمٌ ۞
إِنَّ اللهَ وَمَلَائِكَتَهُ يُصَلُّوْنَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِيْنَ آمَنُوْا صَلُّوْا عَلَيْهِ وَسَلِّمُوْا تَسْلِيْمًا ۞`,
    latin: `Bismillâhir-rahmânir-rahîm.
Laqad jâ’akum rasûlun min anfusikum ‘azîzun ‘alaihi mâ ‘anittum harîshun ‘alaikum bil-mu’minîna ra’ûfun rahîm.
Innallâha wa malâ’ikatahu yushallûna ‘alan-nabiyyi, yâ ayyuhalladzîna âmanû shallû ‘alaihi wa sallimû taslîmâ.`,
    translation: `Sungguh telah datang kepadamu seorang Rasul dari kaummu sendiri, berat terasa olehnya penderitaan yang kamu alami, sangat menginginkan keimanan bagimu, amat belas kasihan lagi penyayang terhadap orang-orang mukmin. Sesungguhnya Allah dan para malaikat-Nya bershalawat untuk Nabi. Wahai orang-orang yang beriman, bershalawatlah kamu untuk Nabi dan ucapkanlah salam dengan penuh penghormatan.`,
  },
  {
    id: 'dibai-dig-4',
    number: 4,
    title: 'Pembuka Maulid: Alhamdulillâhil Qawiyyil Ghâlib',
    arabicTitle: 'اَلْحَمْدُ لِلّٰهِ الْقَوِيِّ الْغَالِبِ',
    manuscriptPage: 5,
    tarji: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    arabic: `بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
اَلْحَمْدُ لِلّٰهِ الْقَوِيِّ الْغَالِبِ ۞ اَلْوَلِيِّ الطَّالِبِ ۞ اَلْبَاعِثِ الْوَارِثِ الْمَانِحِ السَّالِبِ ۞ عَالِمِ الْكَائِنِ وَالْبَائِنِ وَالزَّائِلِ وَالذَّاهِبِ ۞ يُسَبِّحُهُ الْآفِلُ وَالْمَائِلُ وَالطَّالِعُ وَالْغَارِبُ ۞ وَيُوَحِّدُهُ النَّاطِقُ وَالصَّامِتُ وَالْجَامِدُ وَالذَّائِبُ ۞ يَضْرِبُ بِعَدْلِهِ السَّاكِنُ وَيَسْكُنُ بِفَضْلِهِ الضَّارِبُ ۞ (لَا إِلٰهَ إِلَّا اللهُ) حَكِيْمٌ أَظْهَرَ بَدِيْعَ حِكَمِهِ وَالْعَجَائِبِ ۞
فِيْ تَرْتِيْبِ تَرْكِيْبِ هٰذِهِ الْقَوَالِبِ ۞ خَلَقَ مُخًّا وَعَظْمًا وَعَضُدًا وَعُرُوْقًا وَلَحْمًا وَجِلْدًا وَشَعْرًا بِنَظْمٍ مُؤْتَلِفٍ مُتَرَاكِبٍ ۞ مِنْ مَاءٍ دَافِقٍ يَخْرُجُ مِنْ بَيْنِ الصُّلْبِ وَالتَّرَائِبِ ۞ (لَا إِلٰهَ إِلَّا اللهُ) كَرِيْمٌ بَسَطَ لِخَلْقِهِ بِسَاطَ كَرَمِهِ وَالْمَوَاهِبِ ۞`,
    latin: `Alhamdulillâhil-qawiyyil-ghâlib. Al-waliyyith-thâlib. Al-bâ‘itsil-wâritsil-mânihis-sâlib. ‘Âlimil-kâ’ini wal-bâ’ini waz-zâ’ili wadz-dzâhib. Yusabbihuhul-âfilu wal-mâ’ilu wath-thâli‘u wal-ghârib. Wa yuwahhiduhun-nâthiqu wash-shâmitu wal-jâmidu wadz-dzâ’ib. (Lâ ilâha illallâh) Hakîmun azhhara badî‘a hikamihi wal-‘ajâ’ib. Fî tartîbi tarkîbi hâdzihil-qawâlib.`,
    translation: `Segala puji bagi Allah Yang Mahakuat lagi Mahamenang, Yang Maha Melindungi lagi Maha Mencari, Yang Membangkitkan, Mewarisi, Memberi, dan Mencabut. Tiada Tuhan selain Allah, Yang Mahabijaksana yang menampakkan keindahan hikmah dan keajaiban-keajaiban-Nya dalam susunan penciptaan raga manusia ini.`,
  },
  {
    id: 'dibai-dig-5',
    number: 5,
    title: 'Nur Muhammad & Qîla Huwa Âdam / Nûh / Ibrâhîm',
    arabicTitle: 'فَسُبْحَانَهُ وَتَعَالَى مِنْ مَلِكٍ • قِيْلَ هُوَ آدَمُ',
    manuscriptPage: 7,
    tarji: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    arabic: `فَسُبْحَانَهُ وَتَعَالَى مِنْ مَلِكٍ أَوْجَدَ نُوْرَ نَبِيِّهِ مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ مِنْ نُوْرِهِ قَبْلَ أَنْ يَخْلُقَ آدَمَ مِنَ الطِّيْنِ اللَّازِبِ ۞ وَعَرَضَ فَخْرَهُ عَلَى الْأَشْيَاءِ وَقَالَ هٰذَا سَيِّدُ الْأَنْبِيَاءِ وَأَجَلُّ الْأَصْفِيَاءِ وَأَكْرَمُ الْحَبَائِبِ ۞
قِيْلَ هُوَ آدَمُ قَالَ آدَمُ بِهِ أُنِيْلُهُ أَعْلَى الْمَرَاتِبِ ۞ قِيْلَ هُوَ نُوْحٌ قَالَ نُوْحٌ بِهِ يَنْجُوْ مِنَ الْغَرَقِ وَيَهْلِكُ مَنْ خَالَفَهُ مِنَ الْأَهْلِ وَالْأَقَارِبِ ۞ قِيْلَ هُوَ إِبْرَاهِيْمُ قَالَ إِبْرَاهِيْمُ بِهِ تَقُوْمُ حُجَّتُهُ عَلَى عُبَّادِ الْأَصْنَامِ وَالْكَوَاكِبِ ۞ قِيْلَ هُوَ مُوْسَى قَالَ مُوْسَى أَخُوْهُ وَلٰكِنْ هٰذَا حَبِيْبٌ وَمُوْسَى كَلِيْمٌ وَمُخَاطَبٌ ۞ قِيْلَ هُوَ عِيْسَى قَالَ عِيْسَى يُبَشِّرُ بِهِ وَهُوَ بَيْنَ يَدَيْ نُبُوَّتِهِ كَالْحَاجِبِ ۞`,
    latin: `Fasubhânahu wa ta‘âlâ min malikin aujada nûra nabiyyihi Muhammadin shallallâhu ‘alaihi wa sallama min nûrihi qabla an yakhluqa Âdama minath-thînil-lâzib. Wa ‘aradha fakhrahu ‘alal-asy-yâ’i wa qâla hâdzâ sayyidul-anbiyâ’i wa ajallul-ashfiyâ’i wa akramul-habâ’ib. Qîla huwa Âdam, qâla Âdamu bihi unîluhu a‘lâl-marâtib. Qîla huwa Nûh, qâla Nûhun bihi yanjû minal-gharaqi. Qîla huwa Ibrâhîm, qâla Ibrâhîmu bihi taqûmu hujjatuhu. Qîla huwa Mûsâ, qâla Mûsâ akhûhu walâkin hâdzâ habîbun. Qîla huwa ‘Îsâ, qâla ‘Îsâ yubasysyiru bihi.`,
    translation: `Mahasuci dan Mahatinggi Allah, Raja yang menciptakan cahaya Nabi-Nya Muhammad ﷺ dari cahaya-Nya sebelum menciptakan Adam dari tanah liat. Beliau adalah penghulu para nabi, manusia pilihan paling agung, dan kekasih paling mulia. Karena beliaulah Nabi Adam memperoleh derajat tertinggi, Nabi Nuh selamat dari banjir besar, hujjah Nabi Ibrahim tegak, Nabi Musa adalah saudaranya, dan Nabi Isa membawa kabar gembira akan kedatangannya.`,
  },
  {
    id: 'dibai-dig-6',
    number: 6,
    title: 'Qasidah: Shalâtullâhi Mâ Lâhat Kawâkib',
    arabicTitle: 'صَلَاةُ اللهِ مَا لَاحَتْ كَوَاكِبْ',
    manuscriptPage: 10,
    isQasidah: true,
    arabic: `صَلَاةُ اللهِ مَا لَاحَتْ كَوَاكِبْ ۞ عَلَى أَحْمَدْ خَيْرِ مَنْ رَكِبَ النَّجَائِبْ
حَدٰى حَادِي السُّرٰى بِاسْمِ الْحَبَائِبْ ۞ فَهَزَّ السُّكْرُ أَعْطَافَ الرَّكَائِبْ
أَلَمْ تَرَهَا وَقَدْ مَدَّتْ خُطَاهَا ۞ وَسَالَتْ مِنْ مَدَامِعِهَا سَحَائِبْ
وَمَالَتْ لِلْحِمَى طَرَبًا وَحَنَّتْ ۞ إِلَى تِلْكَ الْمَعَالِمِ وَالْمَلَاعِبْ
فَدَعْ جَذْبَ الزِّمَامِ وَلَا تَسُقْهَا ۞ فَقَائِدُ شَوْقِهَا لِلْحَيِّ جَاذِبْ
نَبِيٌّ نُوْرُهُ يَجْلُو الْغَيَاهِبْ ۞ وَقَدْ صَحَّ الرِّضَا وَدَنَا التَّلَاقِيْ
وَقَدْ جَاءَ الْهَنَا مِنْ كُلِّ جَانِبْ ۞ فَقُلْ لِلنَّفْسِ دُوْنَكِ وَالتَّمَلِّيْ
عَلَيْهِ مِنَ الْمُهَيْمِنِ كُلَّ وَقْتٍ ۞ صَلَاةٌ مَا بَدَا نُوْرُ الْكَوَاكِبْ
تَعُمُّ الْآلَ وَالْأَصْحَابَ طُرًّا ۞ جَمِيْعَهُمْ وَعِتْرَتَهُ الْأَطَايِبْ`,
    latin: `Shalâtullâhi mâ lâhat kawâkib, ‘alâ Ahmad khairi man rakiban-najâ’ib.
Hadâ hâdis-surâ bismil-habâ’ib, fahazzas-sukru a‘thâfar-rakâ’ib.
Alam tarahâ wa qad maddat khuthâhâ, wa sâlat min madâmi‘ihâ sahâ’ib.
Wa mâlat lil-himâ tharaban wa hannat, ilâ tilkal-ma‘âlimi wal-malâ‘ib.
Fada‘ jadzbaz-zimâmi wa lâ tasuqhâ, faqâ’idu syauqihâ lil-hayyi jâdzib.
Nabiyyun nûruhu yajlûl-ghayâhib, wa qad shahhar-ridhâ wa danât-talâqî.
‘Alaihi minal-muhaimini kulla waqtin, shalâtun mâ badâ nûrul-kawâkib.
Ta‘ummul-âla wal-ash-hâba thurran, jamî‘ahum wa ‘itratahul-athâyib.`,
    translation: `Shalawat Allah selama bintang-bintang masih bersinar, tercurah kepada Ahmad (Muhammad), sebaik-baik pengendara. Pemandu kafilah malam menyebut nama kekasih-kekasih, hingga rasa rindu menggetarkan langkah. Beliaulah Nabi yang cahayanya menyingkap kegelapan. Semoga shalawat dari Allah Yang Maha Mengawasi senantiasa meliputi keluarga, sahabat, dan seluruh keturunannya yang suci.`,
  },
  {
    id: 'dibai-dig-7',
    number: 7,
    title: 'Pengantar Dua Hadits & Al-Hadîtsul Awwal',
    arabicTitle: 'أَوَّلُ مَا نَسْتَفْتِحُ • الْحَدِيْثُ الْأَوَّلُ',
    manuscriptPage: 14,
    tarji: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    arabic: `أَوَّلُ مَا نَسْتَفْتِحُ بِإِيْرَادِ حَدِيْثَيْنِ وَرَدَا عَنْ نَبِيٍّ كَانَ قَدْرُهُ عَظِيْمًا ۞ وَنَسَبُهُ كَرِيْمًا ۞ وَصِرَاطُهُ مُسْتَقِيْمًا ۞
(الْحَدِيْثُ الْأَوَّلُ) عَنْ بَحْرِ الْعِلْمِ الدَّافِقِ ۞ وَلِسَانِ الْقُرْآنِ النَّاطِقِ ۞ أَوْحَدِ عُلَمَاءِ النَّاسِ ۞ سَيِّدِنَا عَبْدِ اللهِ بْنِ سَيِّدِنَا الْعَبَّاسِ رَضِيَ اللهُ عَنْهُمَا عَنْ رَسُوْلِ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَنَّهُ قَالَ إِنَّ قُرَيْشًا كَانَتْ نُوْرًا بَيْنَ يَدَيِ اللهِ عَزَّ وَجَلَّ قَبْلَ أَنْ يَخْلُقَ آدَمَ بِأَلْفَيْ عَامٍ يُسَبِّحُ اللهَ ذٰلِكَ النُّوْرُ وَتُسَبِّحُ الْمَلَائِكَةُ بِتَسْبِيْحِهِ ۞ فَلَمَّا خَلَقَ اللهُ آدَمَ أَوْدَعَ ذٰلِكَ النُّوْرَ فِيْ طِيْنَتِهِ ۞`,
    latin: `Awwalu mâ nastaftihu bi-îrâdi hadîtsaini waradâ ‘an nabiyyin kâna qadruhu ‘azhîmâ.
(Al-Hadîtsul-Awwal) ‘An Sayyidinâ ‘Abdillâhi bin Sayyidinâl-‘Abbâs radhiyallâhu ‘anhumâ ‘an Rasûlillâhi shallallâhu ‘alaihi wa sallama annahu qâla: Inna Quraisyan kânat nûran baina yadayillâhi ‘azza wa jalla qabla an yakhluqa Âdama bi-alfai ‘âmin, yusabbihullâha dzâlikan-nûru wa tusabbihul-malâ’ikatu bitasbîhihi.`,
    translation: `Permulaan yang kami buka adalah dengan mengutip dua hadits dari Nabi yang agung kedudukannya dan mulia nasabnya. Hadits Pertama dari Sayyidina Abdullah bin Abbas r.a. bahwa Rasulullah ﷺ bersabda: Sesungguhnya cahaya Quraisy telah berada di hadapan Allah dua ribu tahun sebelum penciptaan Adam, cahaya itu bertasbih dan para malaikat pun ikut bertasbih mengikuti tasbihnya.`,
  },
  {
    id: 'dibai-dig-8',
    number: 8,
    title: 'Al-Hadîtsuts Tsânî (Riwayat Ka‘bul Ahbâr)',
    arabicTitle: 'الْحَدِيْثُ الثَّانِي',
    manuscriptPage: 16,
    tarji: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    arabic: `(الْحَدِيْثُ الثَّانِي) عَنْ عَطَاءِ بْنِ يَسَارٍ ۞ عَنْ كَعْبِ الْأَحْبَارِ ۞ قَالَ عَلَّمَنِيْ أَبِي التَّوْرَاةَ إِلَّا سِفْرًا وَاحِدًا كَانَ يَخْتِمُهُ وَيُدْخِلُهُ الصُّنْدُوْقَ ۞ فَلَمَّا مَاتَ أَبِيْ فَتَحْتُهُ ۞ فَإِذَا فِيْهِ نَبِيٌّ يَخْرُجُ آخِرَ الزَّمَانِ ۞ مَوْلِدُهُ بِمَكَّةَ ۞ وَهِجْرَتُهُ بِالْمَدِيْنَةِ ۞ وَسُلْطَانُهُ بِالشَّامِ ۞ يَكُوْنُ خَيْرَ الْأَنْبِيَاءِ وَأُمَّتُهُ خَيْرَ الْأُمَمِ ۞`,
    latin: `(Al-Hadîtsuts-Tsânî) ‘An ‘Athâ’ bin Yasâr, ‘an Ka‘bil-Ahbâr, qâla ‘allamanî abît-Taurâta illâ sifran wâhidan. Falammâ mâta abî fatahtuhu, fa-idzâ fîhi nabiyyun yakhruju âkhiraz-zamân, mauliduhu bi-Makkah, wa hijratuhu bil-Madînah, wa sulthânuhu bisy-Syâm. Yakûnu khairal-anbiyâ’i wa ummatuhu khairal-umam.`,
    translation: `Hadits Kedua dari ‘Atha’ bin Yasar dari Ka‘bul Ahbar: Ayahku mengajarkanku kitab Taurat kecuali satu lembaran yang disimpannya di dalam peti. Ketika ayahku wafat, aku membukanya dan mendapati kabar tentang seorang Nabi yang keluar di akhir zaman: kelahirannya di Makkah, hijrahnya ke Madinah, dialah sebaik-baik para nabi dan umatnya adalah sebaik-baik umat.`,
  },
  {
    id: 'dibai-dig-9',
    number: 9,
    title: 'Ahdhirû Qulûbakum & Kelahiran Nabi ﷺ',
    arabicTitle: 'أَحْضِرُوْا قُلُوْبَكُمْ • وَضَعَتِ الْحَبِيْبَ',
    manuscriptPage: 19,
    tarji: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    arabic: `أَحْضِرُوْا قُلُوْبَكُمْ يَا مَعْشَرَ ذَوِي الْأَلْبَابِ ۞ حَتَّى أَجْلُوَ لَكُمْ عَرَائِسَ مَعَانِيْ أَجَلِّ الْأَحْبَابِ ۞ الْمَخْصُوْصِ بِأَشْرَفِ الْأَلْقَابِ ۞
فَاهْتَزَّ الْعَرْشُ طَرَبًا وَاسْتِبْشَارًا ۞ وَازْدَادَ الْكُرْسِيُّ هَيْبَةً وَوَقَارًا ۞ وَامْتَلَأَتِ السَّمٰوَاتُ أَنْوَارًا ۞ وَضَجَّتِ الْمَلَائِكَةُ تَهْلِيْلًا وَتَمْجِيْدًا وَاسْتِغْفَارًا ۞
فَلَمَّا اشْتَدَّ بِهَا الطَّلْقُ ۞ بِإِذْنِ رَبِّ الْخَلْقِ ۞ وَضَعَتِ الْحَبِيْبَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ سَاجِدًا شَاكِرًا حَامِدًا كَأَنَّهُ الْبَدْرُ فِيْ تَمَامِهِ ۞`,
    latin: `Ahdhirû qulûbakum yâ ma‘syara dzawil-albâb, hattâ ajluwa lakum ‘arâ’isa ma‘ânî ajallil-ahbâb.
Fahtazzal-‘arsyu tharaban wastibsyârâ, wazdâdal-kursiyyu haibatan wa waqârâ, wamtala’atis-samâwâtu anwârâ, wa dhajjatil-malâ’ikatu tahlîlan wa tamjîdan wastighfârâ.
Falammasytadda bihath-thalqu bi-idzni rabbil-khalqi wadha‘atil-habîba shallallâhu ‘alaihi wa sallama sâjidan syâkiran hâmidan ka-annahul-badru fî tamâmihi.`,
    translation: `Hadirkanlah hati kalian wahai orang-orang yang berakal sehat, agar aku tampilkan keagungan sifat-sifat kekasih paling mulia. Maka bergetarlah ‘Arsy karena gembira dan suka cita, bertambahlah kewibawaan Kursi, dan langit pun penuh dengan cahaya. Ketika saat melahirkan semakin dekat dengan izin Tuhan pencipta makhluk, lahirlah sang Kekasih ﷺ dalam keadaan bersujud, bersyukur, memuji Allah, laksana bulan purnama yang sempurna.`,
  },
  {
    id: 'dibai-dig-10',
    number: 10,
    title: 'Mahallul Qiyam: Thala‘al Badru ‘Alainâ',
    arabicTitle: 'مَحَلُّ الْقِيَامِ — طَلَعَ الْبَدْرُ عَلَيْنَا',
    manuscriptPage: 38,
    isMahallulQiyam: true,
    isQasidah: true,
    arabic: `طَلَعَ الْبَدْرُ عَلَيْنَا ۞ مِنْ ثَنِيَّةِ الْوَدَاعِ
وَجَبَ الشُّكْرُ عَلَيْنَا ۞ مَا دَعَا لِلّٰهِ دَاعِ
أَيُّهَا الْمَبْعُوْثُ فِيْنَا ۞ جِئْتَ بِالْأَمْرِ الْمُطَاعِ
أَنْتَ غَوْثُنَا جَمِيْعًا ۞ يَا مُجَمَّلَ الطِّبَاعِ
كُنْ شَفِيْعًا يَا حَبِيْبِيْ ۞ يَوْمَ حَشْرٍ وَاجْتِمَاعِ
رَبَّنَا صَلِّ عَلَى مَنْ ۞ حَلَّ فِيْ خَيْرِ الْبِقَاعِ
فَاسْبِلِ السِّتْرَ عَلَيْنَا ۞ وَاكْفِنَا شَرَّ النِّزَاعِ
وَأَغِثْنَا فِي الْبَلَايَا ۞ يَا مُغِيْثًا كُلَّ دَاعِ
وَصَلَاةُ اللهِ دَوَامًا ۞ لِلنَّبِيِّ شَمْسِ الْبِقَاعِ
وَكَذَا آلٍ وَصَحْبٍ ۞ مَا سَعَى لِلّٰهِ سَاعِ`,
    latin: `Thala‘al-badru ‘alainâ, min tsaniyyatil-wadâ‘.
Wajabasy-syukru ‘alainâ, mâ da‘â lillâhi dâ‘.
Ayyuhal-mab‘ûtsu fînâ, ji’ta bil-amril-muthâ‘.
Anta ghautsunâ jamî‘â, yâ mujammalath-thibâ‘.
Kun syafî‘an yâ habîbî, yauma hasyrin wajtimâ‘.
Rabbanâ shalli ‘alâ man, halla fî khairil-biqâ‘.
Fasbilis-sitra ‘alainâ, wakfinâ syarran-nizâ‘.
Wa aghitsnâ fîl-balâyâ, yâ mughîtsan kulla dâ‘.
Wa shalâtullâhi dawâmâ, lin-nabiyyi syamsil-biqâ‘.
Wa kadzâ âlin wa shahbin, mâ sa‘â lillâhi sâ‘.`,
    translation: `Telah terbit bulan purnama di hadapan kami dari celah bukit Wada’. Wajib bagi kami bersyukur selama masih ada yang berdoa kepada Allah. Wahai utusan yang diutus kepada kami, engkau datang membawa perintah yang ditaati. Engkaulah penolong kami semua, wahai yang indah budi pekertinya. Jadilah pemberi syafaat bagi kami wahai kekasihku di hari kiamat kelak.`,
  },
  {
    id: 'dibai-dig-11',
    number: 11,
    title: 'Pengasuhan Sayyidah Halîmah & Pembelahan Dada',
    arabicTitle: 'مِنَ السَّعَادَةِ لِحَلِيْمَةَ • وَشَقُّوْا بَطْنَهُ',
    manuscriptPage: 23,
    tarji: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    arabic: `مِنَ السَّعَادَةِ لِحَلِيْمَةَ بِنْتِ أَبِيْ ذُؤَيْبٍ ۞ فَلَمَّا وَقَعَ نَظَرُهَا عَلَيْهِ ۞ بَادَرَتْ مُسْرِعَةً إِلَيْهِ ۞ وَوَضَعَتْهُ فِيْ حِجْرِهَا ۞ وَضَمَّتْهُ إِلَى صَدْرِهَا ۞ فَهَشَّ لَهَا مُتَبَسِّمًا ۞ فَخَرَجَ مِنْ ثَغْرِهِ نُوْرٌ لَحِقَ بِالسَّمَا ۞
فَبَيْنَمَا هُوَ ذَاتَ يَوْمٍ نَاءٍ عَنِ الْأَوْطَانِ ۞ إِذْ أَقْبَلَ عَلَيْهِ ثَلَاثَةُ نَفَرٍ كَأَنَّ وُجُوْهَهُمُ الشَّمْسُ وَالْقَمَرُ ۞ فَأَضْجَعُوْهُ عَلَى الْأَرْضِ إِضْجَاعًا خَفِيْفًا ۞ وَشَقُّوْا بَطْنَهُ شَقًّا لَطِيْفًا ۞ ثُمَّ أَخْرَجُوْا قَلْبَ سَيِّدِ وَلَدِ عَدْنَانَ ۞ وَشَرَحُوْهُ بِسِكِّيْنِ الْإِحْسَانِ ۞ وَنَزَعُوْا مِنْهُ حَظَّ الشَّيْطَانِ ۞ وَمَلَؤُوْهُ بِالْحِلْمِ وَالْعِلْمِ وَالْيَقِيْنِ وَالرِّضْوَانِ ۞`,
    latin: `Minas-sa‘âdati li-Halîmata binti Abî Dzu’aib. Falammâ waqa‘a nazharuhâ ‘alaihi bâdarat musri‘atan ilaihi wa wadha‘athu fî hijrihâ. Fahasysya lahâ mutabassiman fakharaja min tsaghrihi nûrun lahiqa bis-samâ.
Fabainamâ huwa dzâta yaumin nâ’in ‘anil-authân, idz aqbala ‘alaihi tsalâtsatu nafarin, fasyaqqû bathnahu syaqqan lathîfan, wa mala’ûhu bil-hilmi wal-‘ilmi wal-yaqîni war-ridhwân.`,
    translation: `Di antara kebahagiaan besar adalah bagi Sayyidah Halimah binti Abi Dzu’aib. Ketika pandangannya tertuju kepada Nabi ﷺ, beliau tersenyum kepadanya hingga terpancar cahaya yang menjulang ke langit. Suatu hari ketika berada jauh dari kampung, datang tiga malaikat berwajah cemerlang membelah dada beliau dengan lembut, lalu memenuhi kalbunya dengan kesantunan, ilmu, keyakinan, dan keridhaan.`,
  },
  {
    id: 'dibai-dig-12',
    number: 12,
    title: 'Akhlak & Budi Pekerti Mulia Nabi ﷺ',
    arabicTitle: 'وَكَانَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَحْسَنَ النَّاسِ خَلْقًا وَخُلُقًا',
    manuscriptPage: 28,
    tarji: 'اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَيْهِ',
    arabic: `وَكَانَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَحْسَنَ النَّاسِ خَلْقًا وَخُلُقًا ۞ وَأَهْدَاهُمْ إِلَى الْحَقِّ طُرُقًا ۞ كَانَ خُلُقُهُ الْقُرْآنَ ۞ وَشِيْمَتُهُ الْغُفْرَانَ ۞ يَنْصَحُ لِلْإِنْسَانِ ۞ وَيَفْسَحُ فِي الْإِحْسَانِ ۞ وَيَعْفُوْ عَنِ الذَّنْبِ إِذَا كَانَ فِيْ حَقِّهِ وَسَبَبِهِ ۞ وَإِذَا تَبَسَّمَ تَبَسَّمَ عَنْ مِثْلِ حَبِّ الْغَمَامِ ۞ وَإِذَا تَكَلَّمَ فَكَأَنَّمَا الدُّرُّ يَسْقُطُ مِنْ ذٰلِكَ الْكَلَامِ ۞`,
    latin: `Wa kâna shallallâhu ‘alaihi wa sallama ahsanan-nâsi khalqan wa khuluqâ, wa ahdâhum ilal-haqqi thuruqâ. Kâna khuluquhul-Qur’ân, wa syîmatuhul-ghufrân. Wa idzâ tabassama tabassama ‘an mitsli habbil-ghamâm. Wa idzâ takallama faka-annamad-durru yasquthu min dzâlikal-kalâm.`,
    translation: `Rasulullah ﷺ adalah manusia paling baik rupa dan akhlaknya, serta paling lurus petunjuknya menuju kebenaran. Akhlak beliau adalah Al-Qur’an, watak beliau adalah pemaaf. Apabila beliau tersenyum, gigi serinya laksana butiran embun mutiara, dan apabila beliau berbicara, seakan-akan mutiara jatuh berhamburan dari tutur katanya.`,
  },
  {
    id: 'dibai-dig-13',
    number: 13,
    title: 'Qasidah: Yâ Badratimmin Hâza Kulla Kamâli',
    arabicTitle: 'يَا بَدْرَ تِمٍّ حَازَ كُلَّ كَمَالِ',
    manuscriptPage: 33,
    isQasidah: true,
    arabic: `يَا بَدْرَ تِمٍّ حَازَ كُلَّ كَمَالِ ۞ مَاذَا يُعَبِّرُ عَنْ عُلَاكَ مَقَالِيْ
أَنْتَ الَّذِيْ أَشْرَقْتَ فِيْ أُفُقِ الْعُلَا ۞ فَمَحَوْتَ بِالْأَنْوَارِ كُلَّ ضَلَالِ
وَبِكَ اسْتَنَارَ الْكَوْنُ يَا عَلَمَ الْهُدَى ۞ بِالنُّوْرِ وَالْإِنْعَامِ وَالْإِفْضَالِ
صَلَّى عَلَيْكَ اللهُ رَبِّيْ دَائِمًا ۞ أَبَدًا مَعَ الْإِبْكَارِ وَالْآصَالِ
وَعَلَى جَمِيْعِ الْآلِ وَالْأَصْحَابِ مَنْ ۞ قَدْ خَصَّهُمْ رَبُّ الْعُلَا بِكَمَالِ`,
    latin: `Yâ badratimmin hâza kulla kamâli, mâdzâ yu‘abbiru ‘an ‘ulâka maqâlî.
Antalladzî asyraqta fî ufuqil-‘ulâ, famahauta bil-anwâri kulla dhalâli.
Wa bikastanâral-kaunu yâ ‘alamal-hudâ, bin-nûri wal-in‘âmi wal-ifdhâli.
Shallâ ‘alaikallâhu rabbî dâ’iman, abadan ma‘al-ibkâri wal-âshâli.
Wa ‘alâ jamî‘il-âli wal-ash-hâbi man, qad khashshahum rabbul-‘ulâ bikamâli.`,
    translation: `Wahai bulan purnama yang menghimpun segala kesempurnaan, ungkapan apa yang mampu melukiskan keluhuranmu? Engkaulah yang bersinar di ufuk ketinggian, melenyapkan segala kesesatan dengan cahaya. Sebab dirimu alam semesta menjadi terang benderang, wahai panji petunjuk. Semoga Allah senantiasa melimpahkan shalawat kepadamu pagi dan petang, serta kepada seluruh keluarga dan sahabatmu.`,
  },
  {
    id: 'dibai-dig-14',
    number: 14,
    title: 'Doa Penutup Maulid Ad-Diba’i',
    arabicTitle: 'دُعَاءُ مَوْلِدِ الدِّيْبَعِيِّ',
    manuscriptPage: 34,
    arabic: `بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ ۞ اَللّٰهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِيْنَ ۞ جَعَلَنَا اللهُ وَإِيَّاكُمْ مِمَّنْ يَسْتَوْجِبُ شَفَاعَتَهُ ۞ وَيَرْجُوْ رَحْمَتَهُ وَرَأْفَتَهُ ۞
اَللّٰهُمَّ بِحُرْمَةِ هٰذَا النَّبِيِّ الْكَرِيْمِ ۞ وَآلِهِ وَأَصْحَابِهِ السَّالِكِيْنَ عَلَى مَنْهَجِهِ الْقَوِيْمِ ۞ اِجْعَلْنَا مِنْ خِيَارِ أُمَّتِهِ ۞ وَاسْتُرْنَا بِذَيْلِ حُرْمَتِهِ ۞ وَاحْشُرْنَا غَدًا فِيْ زُمْرَتِهِ ۞ وَأَحْيِنَا مُتَمَسِّكِيْنَ بِسُنَّتِهِ وَطَاعَتِهِ ۞ وَأَمِتْنَا عَلَى حُبِّهِ وَجَمَاعَتِهِ ۞
اَللّٰهُمَّ ارْزُقْنَا زِيَارَتَهُ فِيْ كُلِّ سَنَةٍ ۞ وَلَا تَجْعَلْنَا مِنَ الْغَافِلِيْنَ عَنْكَ وَلَا عَنْهُ قَدْرَ سِنَةٍ ۞ اَللّٰهُمَّ اجْعَلْ هٰذَا الرَّسُوْلَ الْكَرِيْمَ لَنَا شَفِيْعًا ۞ وَارْزُقْنَا بِهِ يَوْمَ الْقِيَامَةِ مَقَامًا رَفِيْعًا ۞ اَللّٰهُمَّ اسْقِنَا مِنْ حَوْضِ نَبِيِّكَ مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ شَرْبَةً هَنِيْئَةً لَا نَظْمَأُ بَعْدَهَا أَبَدًا ۞
اَللّٰهُمَّ اغْفِرْ لَنَا بِهِ وَلِآبَائِنَا وَلِأُمَّهَاتِنَا وَلِمَشَايِخِنَا وَلِمُعَلِّمِيْنَا وَلِجَمِيْعِ الْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ وَالْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ الْأَحْيَاءِ مِنْهُمْ وَالْأَمْوَاتِ ۞
وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ ۞ سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَ ۞ وَسَلَامٌ عَلَى الْمُرْسَلِيْنَ ۞ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ ۞`,
    latin: `Bismillâhir-rahmânir-rahîm. Alhamdulillâhi rabbil-‘âlamîn. Allâhumma shalli wa sallim ‘alâ sayyidinâ Muhammadin wa ‘alâ âlihi wa shahbihi ajma‘în.
Allâhumma bihurmati hâdzan-nabiyyil-karîm, ij‘alnâ min khiyâri ummatihi, wasturnâ bidzaili hurmatihi, wahsyurnâ ghadan fî zumratihi, wa ahyinâ mutamassikîna bisunnatihi wa thâ‘atihi, wa amitnâ ‘alâ hubbihi wa jamâ‘atihi.
Allâhummarzuqnâ ziyâratahu fî kulli sanah, allâhummaj‘al hâdzar-rasûlal-karîma lanâ syafî‘an, wasqinâ min haudhi nabiyyika Muhammadin syarbatan hanî’atan lâ nazhma’u ba‘dahâ abadâ.
Allâhummaghfir lanâ bihi wa li-âbâ’inâ wa li-ummahâtinâ wa limasyâyikhinâ wa lijamî‘il-mu’minîna wal-mu’minâti al-ahyâ’i minhum wal-amwât. Subhâna rabbika rabbil-‘izzati ‘ammâ yashifûn, wa salâmun ‘alal-mursalîn, wal-hamdulillâhi rabbil-‘âlamîn.`,
    translation: `Segala puji bagi Allah Tuhan semesta alam. Ya Allah, limpahkan shalawat dan salam kepada junjungan kami Nabi Muhammad, keluarga, dan seluruh sahabatnya. Demi kemuliaan Nabi yang mulia ini, jadikanlah kami golongan umatnya yang terbaik, kumpulkanlah kami esok dalam barisannya, hidupkanlah kami berpegang teguh pada sunnahnya, dan wafatkanlah kami dalam kecintaan kepadanya. Karuniakanlah kepada kami berziarah kepadanya setiap tahun, jadikanlah beliau pemberi syafaat kami, dan ampunilah kami, kedua orang tua kami, para guru kami, serta seluruh kaum mukminin dan muslimin.`,
  },
];
