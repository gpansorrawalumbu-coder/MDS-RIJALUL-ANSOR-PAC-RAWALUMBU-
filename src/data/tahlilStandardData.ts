export interface TahlilItem {
  id: string;
  number: number;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  repeat?: number;
}

export const CANONICAL_TAHLIL_ITEMS: TahlilItem[] = [
  {
    id: 'tahlil-1',
    number: 1,
    title: 'Hadlorot Rasulullah ﷺ & Keluarga',
    arabic: 'إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَآلِهِ وَأَزْوَاجِهِ وَأَوْلَادِهِ وَذُرِّيَّاتِهِ الْفَاتِحَةَ',
    latin: "Ilâ hadhratin-Nabiyyil-Musthafâ sayyidinâ Muhammadin shallallâhu 'alaihi wa sallama wa âlihî wa azwâjihî wa awlâdihî wa dzurriyyâtihî, Al-Fâtihah.",
    translation: 'Kepada junjungan kita Nabi Muhammad ﷺ beserta keluarga, istri-istri, anak-anak, dan cucu-cucu beliau, (bacalah) Al-Fatihah.'
  },
  {
    id: 'tahlil-2',
    number: 2,
    title: 'Hadlorot Para Nabi, Auliya, Syekh Abdul Qadir & Muassis NU',
    arabic: 'ثُمَّ إِلَى حَضْرَةِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِينَ وَالصَّحَابَةِ وَالتَّابِعِينَ وَالْعُلَمَاءِ الْعَامِلِينَ وَالْمُصَنِّفِينَ الْمُخْلِصِينَ وَجَمِيعِ الْمَلَائِكَةِ الْمُقَرَّبِينَ، خُصُوصًا إِلَى سَيِّدِنَا الشَّيْخِ عَبْدِ الْقَادِرِ الْجَيْلَانِي وَخُصُوصًا إِلَى مُؤَسِّسِيْ جَمْعِيَّةِ نَهْضَةِ الْعُلَمَاءِ الْفَاتِحَةَ',
    latin: "Tsumma ilâ hadhrati ikhwânihî minal-anbiyâ-i wal-mursalîna wal-awliyâ-i wash-syuhadâ-i wash-shâlihîna wash-shahâbati wat-tâbi'îna wal-'ulamâ-il-'âmilîna wal-mushannifînal-mukhlishîna wa jamî'il-malâ-ikatil-muqarrabîna, khushûshan ilâ Sayyidinasy-Syaikh 'Abdil Qâdir Al-Jailânî wa khushûshan ilâ mu-assisî jam'iyyati Nahdlatil 'Ulamâ, Al-Fâtihah.",
    translation: 'Kemudian kepada saudara-saudara beliau dari para nabi, rasul, para wali, orang-orang yang mati syahid, orang-orang saleh, sahabat, tabi’in, ulama yang mengamalkan ilmunya, para penyusun kitab yang ikhlas, dan seluruh malaikat muqarrabin; terkhusus junjungan kita Syekh Abdul Qadir Al-Jailani dan para pendiri jam’iyyah Nahdlatul Ulama, Al-Fatihah.'
  },
  {
    id: 'tahlil-3',
    number: 3,
    title: 'Hadlorot Ahli Kubur, Orang Tua, Guru & Fulan bin Fulan',
    arabic: 'ثُمَّ إِلَى جَمِيعِ أَهْلِ الْقُبُورِ مِنَ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا بَرِّهَا وَبَحْرِهَا، خُصُوصًا إِلَى آبَائِنَا وَأُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا وَمَشَايِخِنَا وَمَشَايِخِ مَشَايِخِنَا، وَلِمَنِ اجْتَمَعْنَا هَهُنَا بِسَبَبِهِ خُصُوصًا إِلَى رُوحِ {FULAN}، لَهُمُ الْفَاتِحَةَ',
    latin: "Tsumma ilâ jamî'i ahlil-qubûri minal-muslimîna wal-muslimâti wal-mu'minîna wal-mu'minâti mim-masyâriqil-ardhi ilâ maghâribihâ barrihâ wa bahrihâ, khushûshan ilâ âbâ-inâ wa ummahâtinâ wa ajdâdinâ wa jaddâtinâ wa masyâyikhinâ wa masyâyikhi masyâyikhinâ, wa limanij-tama'nâ hâhunâ bisababihî khushûshan ilâ rûhi {FULAN}, lahumul-Fâtihah.",
    translation: 'Kemudian kepada segenap ahli kubur kaum muslimin dan muslimat, kaum mukminin dan mukminat dari belahan bumi timur hingga barat, daratan maupun lautan, terkhusus kepada ayah-ibu kami, kakek-nenek kami, para guru kami dan guru dari guru-guru kami, serta orang-orang yang berkumpul kami di sini karenanya, terkhusus arwah {FULAN}, bagi mereka Al-Fatihah.'
  },
  {
    id: 'tahlil-4',
    number: 4,
    title: 'Surat Al-Ikhlas (3x)',
    arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۞ قُلْ هُوَ اللهُ أَحَدٌ ۞ اللهُ الصَّمَدُ ۞ لَمْ يَلِدْ وَلَمْ يُولَدْ ۞ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ (٣×)',
    latin: "Bismillâhir-rahmânir-rahîm. Qul huwallâhu ahad. Allâhush-shamad. Lam yalid wa lam yûlad. Wa lam yakul-lahû kufuwan ahad (3x).",
    translation: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Katakanlah: Dialah Allah, Yang Maha Esa. Allah adalah Tuhan yang bergantung kepada-Nya segala sesuatu. Dia tiada beranak dan tidak pula diperanakkan. Dan tidak ada seorang pun yang setara dengan Dia.',
    repeat: 3
  },
  {
    id: 'tahlil-5',
    number: 5,
    title: 'Tahlil & Takbir',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ',
    latin: "Lâ ilâha illallâhu Allâhu Akbar wa lillâhil-hamd.",
    translation: 'Tiada Tuhan selain Allah, Allah Maha Besar, dan hanya bagi Allah segala puji.'
  },
  {
    id: 'tahlil-6',
    number: 6,
    title: 'Surat Al-Falaq',
    arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۞ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۞ مِن شَرِّ مَا خَلَقَ ۞ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۞ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۞ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    latin: "Bismillâhir-rahmânir-rahîm. Qul a'ûdzu birabbil-falaq. Min syarri mâ khalaq. Wa min syarri ghâsiqin idzâ waqab. Wa min syarrin-naffâtsâti fil-'uqad. Wa min syarri hâsidin idzâ hasad.",
    translation: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Katakanlah: Aku berlindung kepada Tuhan Yang Menguasai subuh, dari kejahatan makhluk-Nya, dan dari kejahatan malam apabila telah gelap gulita, dan dari kejahatan wanita-wanita penyihir yang meniup pada buhul-buhul, dan dari kejahatan pendengki bila ia dengki.'
  },
  {
    id: 'tahlil-7',
    number: 7,
    title: 'Tahlil & Takbir',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ',
    latin: "Lâ ilâha illallâhu Allâhu Akbar wa lillâhil-hamd.",
    translation: 'Tiada Tuhan selain Allah, Allah Maha Besar, dan hanya bagi Allah segala puji.'
  },
  {
    id: 'tahlil-8',
    number: 8,
    title: 'Surat An-Nas',
    arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۞ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۞ مَلِكِ النَّاسِ ۞ إِلَٰهِ النَّاسِ ۞ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۞ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۞ مِنَ الْجِنَّةِ وَالنَّاسِ',
    latin: "Bismillâhir-rahmânir-rahîm. Qul a'ûdzu birabbin-nâs. Malikin-nâs. Ilâhin-nâs. Min syarril-waswâsil-khannâs. Alladzî yuwaswisu fî shudûrin-nâs. Minal-jinnati wan-nâs.",
    translation: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Katakanlah: Aku berlindung kepada Tuhannya manusia, Raja manusia, Sembahan manusia, dari kejahatan bisikan setan yang bersembunyi, yang membisikkan kejahatan ke dalam dada manusia, dari golongan jin dan manusia.'
  },
  {
    id: 'tahlil-9',
    number: 9,
    title: 'Tahlil & Takbir',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ',
    latin: "Lâ ilâha illallâhu Allâhu Akbar wa lillâhil-hamd.",
    translation: 'Tiada Tuhan selain Allah, Allah Maha Besar, dan hanya bagi Allah segala puji.'
  },
  {
    id: 'tahlil-10',
    number: 10,
    title: 'Surat Al-Fatihah',
    arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۞ الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ ۞ الرَّحْمٰنِ الرَّحِيْمِ ۞ مَالِكِ يَوْمِ الدِّيْنِ ۞ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ ۞ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۞ صِرَاطَ الَّذِيْنَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ ۞ آمِيْنَ',
    latin: "Bismillâhir-rahmânir-rahîm. Alhamdulillâhi rabbil-'âlamîn. Ar-rahmânir-rahîm. Mâliki yawmid-dîn. Iyyâka na'budu wa iyyâka nasta'în. Ihdinash-shirâthal-mustaqîm. Shirâthalladzîna an'amta 'alaihim ghairil-maghdhûbi 'alaihim wa ladh-dhâllîn. Âmîn.",
    translation: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam. Maha Pengasih, Maha Penyayang. Pemilik hari pembalasan. Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami memohon pertolongan. Bimbinglah kami ke jalan yang lurus, yaitu jalan orang-orang yang telah Engkau beri nikmat; bukan jalan mereka yang dimurkai dan bukan pula jalan mereka yang sesat. Kabulkanlah doa kami ya Allah.'
  },
  {
    id: 'tahlil-11',
    number: 11,
    title: 'Awal Surat Al-Baqarah (Ayat 1-5)',
    arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۞ الٓمٓ ۞ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ ۞ الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ ۞ وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ ۞ أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ',
    latin: "Bismillâhir-rahmânir-rahîm. Alif-Lâm-Mîm. Dzâlikal-kitâbu lâ rayba fîhi hudal-lil-muttaqîn. Alladzîna yu'minûna bil-ghaibi wa yuqîmûnash-shalâta wa mimmâ razaqnâhum yunfiqûn. Walladzîna yu'minûna bimâ unzila ilaika wa mâ unzila min qablika wa bil-âkhirati hum yûqinûn. Ulâ-ika 'alâ hudam-mir-robbihim wa ulâ-ika humul-muflihûn.",
    translation: 'Alif Lam Mim. Kitab ini tidak ada keraguan padanya; petunjuk bagi mereka yang bertakwa, yaitu mereka yang beriman kepada yang ghaib, menegakkan shalat, dan menafkahkan sebagian rezeki yang Kami anugerahkan. Dan mereka yang beriman kepada kitab yang diturunkan kepadamu dan kitab-kitab sebelumnya, serta yakin akan adanya akhirat. Mereka itulah yang tetap mendapat petunjuk dari Tuhan mereka, dan merekalah orang-orang yang beruntung.'
  },
  {
    id: 'tahlil-12',
    number: 12,
    title: 'Wa Ilahukum & Ayat Kursi',
    arabic: 'وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ لَّا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ ۞ اللهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    latin: "Wa ilâhukum ilâhuw-wâhidun lâ ilâha illâ huwar-rahmânur-rahîm. Allâhu lâ ilâha illâ huwal-hayyul-qayyûm, lâ ta'khudzuhû sinatuw-walâ nawm, lahû mâ fis-samâwâti wa mâ fil-ardh, man dzalladzî yasyfa'u 'indahû illâ bi-idznih, ya'lamu mâ bayna aydîhim wa mâ khalfahum, walâ yuhîthûna bi-syay-im-min 'ilmihî illâ bimâ syâ', wasi'a kursiyyuhus-samâwâti wal-ardh, walâ ya-ûduhû hifzhuhumâ wa huwal-'aliyyul-'azhîm.",
    translation: 'Dan Tuhanmu adalah Tuhan Yang Maha Esa; tidak ada Tuhan melainkan Dia Yang Maha Pengasih lagi Maha Penyayang. Allah, tidak ada Tuhan melainkan Dia Yang Hidup Kekal lagi terus menerus mengurus makhluk-Nya; tidak mengantuk dan tidak tidur. Kepunyaan-Nya apa yang di langit dan di bumi. Tiada yang dapat memberi syafaat di sisi Allah tanpa izin-Nya. Allah mengetahui apa-apa yang di hadapan mereka dan di belakang mereka. Dan mereka tidak mengetahui apa-apa dari ilmu Allah melainkan apa yang dikehendaki-Nya. Kursi Allah meliputi langit dan bumi. Dan Allah tidak merasa berat memelihara keduanya, dan Allah Maha Tinggi lagi Maha Besar.'
  },
  {
    id: 'tahlil-13',
    number: 13,
    title: 'Akhir Al-Baqarah (Ayat 284-286)',
    arabic: 'لِّلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ وَإِن تُبْدُوا مَا فِي أَنفُسِكُمْ أَوْ تُخْفُوهُ يُحَاسِبْكُم بِهِ اللَّهُ ۖ فَيَغْفِرُ لِمَن يَشَاءُ وَيُعَذِّبُ مَن يَشَاءُ ۗ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ۞ آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۞ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    latin: "Lillâhi mâ fis-samâwâti wa mâ fil-ardh, wa in tubdû mâ fî anfusikum aw tukhfûhu yuhâsibkum bihillâh, fayaghfiru limay-yasyâ-u wa yu'adz-dzibu may-yasyâ', wallâhu 'alâ kulli syay-in qadîr. Âmanar-rasûlu bimâ unzila ilaihi mir-robbihî wal-mu'minûn... wa'fu 'annâ waghfir lanâ war-hamnâ anta mawlânâ fanshurnâ 'alal-qawmil-kâfirîn.",
    translation: 'Kepunyaan Allah segala apa yang ada di langit dan bumi. ... Maafkanlah kami; ampunilah kami; dan rahmatilah kami. Engkaulah penolong kami, maka tolonglah kami terhadap kaum yang kafir.'
  },
  {
    id: 'tahlil-14',
    number: 14,
    title: 'Irhamna Ya Arhamar Rahimin (3x)',
    arabic: 'ارْحَمْنَا يَا أَرْحَمَ الرَّاحِمِينَ (٣×) رَحْمَةُ اللهِ وَبَرَكَاتُهُ عَلَيْكُمْ أَهْلَ الْبَيْتِ ۚ إِنَّهُ حَمِيدٌ مَّجِيدٌ',
    latin: "Irhamnâ yâ arhamar-râhimîn (3x). Rahmatullâhi wa barakâtuhû 'alaikum ahlal-baiti innahû hamîdum-majîd.",
    translation: 'Kasihanilah kami wahai Tuhan Yang Maha Pengasih (3x). Rahmat Allah dan berkah-Nya tercurah atas kamu wahai ahlul bait, sungguh Allah Maha Terpuji lagi Maha Mulia.',
    repeat: 3
  },
  {
    id: 'tahlil-15',
    number: 15,
    title: 'Shalawat Nabi',
    arabic: 'إِنَّمَا يُرِيدُ اللَّهُ لِيُذْهِبَ عَنكُمُ الرِّجْسَ أَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيرًا ۞ إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا ۞ اللَّهُمَّ صَلِّ أَفْضَلَ صَلَاةٍ عَلَى أَسْعَدِ مَخْلُوقَاتِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ عَدَدَ مَعْلُومَاتِكَ وَمِدَادَ كَلِمَاتِكَ كُلَّمَا ذَكَرَكَ الذَّاكِرُونَ وَغَفَلَ عَنْ ذِكْرِكَ الْغَافِلُونَ',
    latin: "Innamâ yurîdullâhu liyudz-hiba 'ankumur-rijsa ahlal-baiti wa yuthah-hirakum tath-hîrâ. Innallâha wa malâ-ikatahû yushallûna 'alan-nabiyy, yâ ayyuhalladzîna âmanû shallû 'alaihi wa sallimû taslîmâ. Allâhumma shalli afdhala shalâtin 'alâ as'adi makhlûqâtika Sayyidinâ Muhammadin wa 'alâ âlihî wa shahbihî wa sallim 'adada ma'lûmâtika wa midâda kalimâtika kullamâ dzakarakadz-dzâkirûna wa ghafala 'an dzikrikal-ghâfilûn.",
    translation: 'Sesungguhnya Allah bermaksud menghilangkan dosa dari kamu hai ahlul bait dan membersihkan kamu sebersih-bersihnya. Sesungguhnya Allah dan para malaikat-Nya bershalawat untuk Nabi. Wahai orang-orang yang beriman, bershalawatlah kamu untuk Nabi dan ucapkanlah salam penghormatan kepadanya.'
  },
  {
    id: 'tahlil-16',
    number: 16,
    title: 'Hauqalah & Hasbunallah',
    arabic: 'وَسَلِّمْ وَرَضِيَ اللهُ تَبَارَكَ وَتَعَالَى عَنْ سَادَاتِنَا أَصْحَابِ رَسُولِ اللهِ أَجْمَعِينَ. حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيلُ نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيمِ',
    latin: "Wa sallim wa radhiyallâhu tabâraka wa ta'âlâ 'an sâdâtinâ ash-hâbi Rasûlillâhi ajma'în. Hasbunallâhu wa ni'mal-wakîl ni'mal-mawlâ wa ni'man-nashîr, wa lâ hawla wa lâ quwwata illâ billâhil-'Aliyyil-'Azhîm.",
    translation: 'Semoga Allah meridhoi seluruh sahabat Rasulullah. Cukuplah Allah menjadi Penolong kami dan Allah adalah sebaik-baik Pelindung, sebaik-baik Pemimpin dan sebaik-baik Penolong. Dan tiada daya serta upaya kecuali dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung.'
  },
  {
    id: 'tahlil-17',
    number: 17,
    title: 'Istighfar (3x)',
    arabic: 'أَسْتَغْفِرُ اللهَ الْعَظِيمَ (٣×)',
    latin: "Astaghfirullâhal-'Azhîm (3x)",
    translation: 'Aku memohon ampunan kepada Allah Yang Maha Agung (3x).',
    repeat: 3
  },
  {
    id: 'tahlil-18',
    number: 18,
    title: 'Afdhaludz-Dzikri',
    arabic: 'أَفْضَلُ الذِّكْرِ فَاعْلَمْ أَنَّهُ: لَا إِلٰهَ إِلَّا اللهُ، حَيٌّ مَوْجُودٌ. لَا إِلٰهَ إِلَّا اللهُ، حَيٌّ مَعْبُودٌ. لَا إِلٰهَ إِلَّا اللهُ، حَيٌّ بَاقٍ.',
    latin: "Afdhaludz-dzikri fa'lam annahû: Lâ ilâha illallâhu hayyum mawjûd. Lâ ilâha illallâhu hayyum ma'bûd. Lâ ilâha illallâhu hayyum bâq.",
    translation: 'Ketahuilah bahwa sebaik-baik dzikir adalah: Tiada Tuhan selain Allah Yang Maha Hidup lagi Ada. Tiada Tuhan selain Allah Yang Maha Hidup lagi Disembah. Tiada Tuhan selain Allah Yang Maha Hidup lagi Kekal.'
  },
  {
    id: 'tahlil-19',
    number: 19,
    title: 'Inti Tahlil (33x / 100x)',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ (٣٣× / ١٠٠×)',
    latin: "Lâ ilâha illallâh (33x / 100x)",
    translation: 'Tiada Tuhan selain Allah.',
    repeat: 33
  },
  {
    id: 'tahlil-20',
    number: 20,
    title: 'Kalimat Tauhid',
    arabic: 'لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَّسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، كَلِمَةُ حَقٍّ عَلَيْهَا نَحْيَى وَعَلَيْهَا نَمُوتُ وَبِهَا نُبْعَثُ إِنْ شَاءَ اللهُ تَعَالَى مِنَ الْآمِنِينَ',
    latin: "Lâ ilâha illallâhu Muhammadur-Rasûlullâhi shallallâhu 'alaihi wa sallama, kalimatu haqqin 'alaihâ nahyâ wa 'alaihâ namûtu wa bihâ nub'atsu in syâ-allâhu ta'âlâ minal-âminîn.",
    translation: 'Tiada Tuhan selain Allah, Nabi Muhammad adalah utusan Allah ﷺ. Kalimat kebenaran yang di atasnya kami hidup, di atasnya kami wafat, dan dengannya kami dibangkitkan kembali insya Allah tergolong orang-orang yang aman tenteram.'
  },
  {
    id: 'tahlil-21',
    number: 21,
    title: 'Tasbih & Shalawat Penutup',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ، اللَّهُمَّ صَلِّ عَلَيْهِ وَسَلِّمْ (٢×) ۞ سُبْحَانَ اللهِ وَبِحَمْدِهِ سُبْحَانَ اللهِ الْعَظِيمِ (٣٣×) ۞ يَا حَبِيبُ يَا حَبِيبُ يَا طَبِيبُ (٣×) ۞ يَا حَنَّانُ يَا مَنَّانُ يَا دَيَّانُ يَا سُلْطَانُ (٣×)',
    latin: "Allâhumma shalli 'alâ sayyidinâ Muhammad, Allâhumma shalli 'alaihi wa sallim (2x). Subhânallâhi wa bihamdihî Subhânallâhil-'Azhîm (33x). Yâ Habîbu Yâ Habîbu Yâ Thabîb (3x). Yâ Hannânu Yâ Mannânu Yâ Dayyânu Yâ Sulthân (3x).",
    translation: 'Ya Allah limpahkanlah shalawat dan salam kepada junjungan kami Nabi Muhammad. Maha Suci Allah dengan segala puji bagi-Nya, Maha Suci Allah Yang Maha Agung. Wahai Yang Maha Pengasih, Maha Pemberi Anugerah, Maha Membalas Kebaikan, Maha Menguasai.'
  },
  {
    id: 'tahlil-22',
    number: 22,
    title: 'Doa Tahlil Lengkap (Doa Arwah)',
    arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ. الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ حَمْدَ الشَّاكِرِيْنَ حَمْدَ النَّاعِمِيْنَ حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ الْكَرِيمِ وَلِعَظِيمِ سُلْطَانِكَ. اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ. اللَّهُمَّ تَقَبَّلْ وَأَوْصِلْ ثَوَابَ مَا قَرَأْنَاهُ مِنْ كِتَابِكَ الْعَزِيْزِ، وَمَا هَلَّلْنَا، وَمَا سَبَّحْنَا، وَمَا اسْتَغْفَرْنَا، وَمَا صَلَّيْنَا عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، هَدِيَّةً وَاصِلَةً، وَرَحْمَةً نَازِلَةً، وَبَرَكَةً شَامِلَةً، إِلَى حَضْرَةِ حَبِيبِنَا وَشَفِيعِنَا وَقُرَّةِ أَعْيُنِنَا سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، وَإِلَى جَمِيعِ إِخْوَانِهِ مِنَ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ وَالْأَوْلِيَاءِ وَالشُّهَدَاءِ وَالصَّالِحِينَ وَالصَّحَابَةِ وَالتَّابِعِينَ وَالْعُلَمَاءِ الْعَامِلِينَ وَالْمُصَنِّفِينَ الْمُخْلِصِينَ وَجَمِيعِ الْمُجَاهِدِينَ فِي سَبِيلِ اللهِ رَبِّ الْعَالَمِينَ وَالْمَلَائِكَةِ الْمُقَرَّبِينَ، خُصُوصًا إِلَى سَيِّدِنَا الشَّيْخِ عَبْدِ الْقَادِرِ الْجَيْلَانِي رَضِيَ اللهُ عَنْهُ. ثُمَّ إِلَى أَرْوَاحِ جَمِيعِ أَهْلِ الْقُبُورِ مِنَ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ مِنْ مَشَارِقِ الْأَرْضِ إِلَى مَغَارِبِهَا بَرِّهَا وَبَحْرِهَا، خُصُوصًا إِلَى آبَائِنَا وَأُمَّهَاتِنَا وَأَجْدَادِنَا وَجَدَّاتِنَا، وَنَخُصُّ خُصُوصًا إِلَى رُوحِ مَنِ اجْتَمَعْنَا هَهُنَا بِسَبَبِهِ وَلِأَجْلِهِ {FULAN}. اللَّهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ. اللَّهُمَّ أَنْزِلِ الرَّحْمَةَ وَالْمَغْفِرَةَ عَلَى أَهْلِ الْقُبُورِ مِنْ أَهْلِ لَا إِلٰهَ إِلَّا اللهُ مُحَمَّدٌ رَّسُولُ اللهِ. رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ. سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ، وَسَلَامٌ عَلَى الْمُرْسَلِينَ، وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ. الْفَاتِحَة...',
    latin: "Bismillâhir-rahmânir-rahîm. Alhamdulillâhi rabbil-'âlamîn, hamdan syâkirîn hamdan nâ'imîn... Allâhumma taqabbal wa aushil tsawâba mâ qara'nâhu... khushûshan ilâ rûhi {FULAN}... Allâhummaghfir lahum warhamhum wa 'âfihim wa'fu 'anhum... Rabbanâ âtinâ fid-dunyâ hasanah wa fil-âkhirati hasanatan wa qinâ 'adzâban-nâr. Subhâna rabbika rabbil-'izzati 'ammâ yashifûn wa salâmun 'alal-mursalîna wal-hamdulillâhi rabbil-'âlamîn, Al-Fâtihah...",
    translation: 'Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah Tuhan semesta alam... Ya Allah terimalah dan sampaikanlah pahala bacaan Al-Qur’an kami, tahlil kami, tasbih kami, istighfar kami, serta shalawat kami kepada junjungan kami Nabi Muhammad ﷺ... dan khusus kepada arwah {FULAN}... Ya Allah ampunilah mereka, rahmatilah mereka, selamatkanlah mereka dan maafkanlah kesalahan mereka... Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka. Al-Fatihah.'
  }
];
