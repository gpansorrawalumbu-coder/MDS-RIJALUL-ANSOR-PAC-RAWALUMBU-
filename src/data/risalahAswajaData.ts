import { KitabItem } from '../types';

export const RISALAH_ASWAJA_KITAB: KitabItem = {
  id: 'risalah-ahlussunah-wal-jamaah',
  title: "Kitab Risalah Ahlussunah Wal Jama'ah",
  arabicTitle: 'رِسَالَةُ أَهْلِ السُّنَّةِ وَالْجَمَاعَةِ',
  author: "Hadzrat al-Syeikh KH. Muhammad Hasyim Asy'ari",
  category: 'Aswaja',
  summary:
    "Format ringkasan terstruktur karya Rais Akbar Nahdlatul Ulama KH. Muhammad Hasyim Asy'ari berbasis edisi LTM-PBNU & Pesantren Ciganjur. Memuat analisis Hadits Kematian, Tanda-tanda Kiamat, Sunah & Bid'ah, Qanun Asasi, dan Khitthah NU.",
  chapters: [
    {
      id: 'mukaddimah',
      nomorPasal: 'Mukaddimah',
      title: 'Mukaddimah: Nasihat Bagi Kaum Beriman',
      summary: "Latar belakang penulisan kitab mengenai hadits kematian, tanda-tanda kiamat, serta penjelasan sunnah dan bid'ah.",
      dalil:
        'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيْمِ. الْحَمْدُ لِلَّهِ شُكْرًا عَلَى نَوَالِهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَآلِهِ. وَبَعْدُ، فَهَذَا كِتَابٌ أَوْدَعْتُ فِيْهِ شَيْئًا مِنْ حَدِيْثِ الْمَوْتَى وَأَشْرَاطِ السَّاعَةِ، وَشَيْئًا مِنَ الْكَلَامِ عَلَى بَيَانِ السُّنَّةِ وَالْبِدْعَةِ...',
      poinUtama: [
        'Puji syukur kehadirat Allah SWT atas segala limpahan nikmat dan karunia-Nya.',
        'Shalawat serta salam tercurah kepada Baginda Nabi Muhammad ﷺ, keluarga, dan para sahabat.',
        'Maksud penyusunan kitab adalah memuat riwayat hadits kematian, peristiwa akhir zaman, dan batasan sunnah vs bid\'ah.',
        'Harapan penulis agar karya ini membawa manfaat tulus lillahi ta\'ala bagi kaum awam dan masyarakat muslim nusantara.'
      ],
      content:
        'Segala puji bagi Allah syukur atas karunia-Nya. Shalawat serta salam semoga tercurah kepada junjungan kita Nabi Muhammad ﷺ dan keluarganya. Dalam kitab ini Hadlratus Syeikh KH. Muhammad Hasyim Asy\'ari menghimpun hadits-hadits shahih tentang alam kematian, tanda-tanda hari kiamat, serta pedoman membedakan sunnah dan bid\'ah sebagai nasehat berharga bagi kaum muslimin.'
    },
    {
      id: 'pasal_i',
      nomorPasal: 'Pasal I',
      title: "Pasal I: Sunah & Bid'ah",
      summary:
        "Pasal I menjelaskan pengertian sunah dan bid'ah serta cara menilai perkara baru dalam agama. Sunah secara syara' dipaparkan sebagai jalan yang diridlai Allah yang ditempuh Rasulullah ﷺ dan para sahabat yang memahami agama. Istilah sunni dinisbatkan kepada sunah.",
      dalil:
        'عَلَيْكُمْ بِسُنَّتِي وَسُنَّةِ الْخُلَفَاءِ الرَّاشِدِيْنَ مِنْ بَعْدِي\n\nمَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ (رواه البخاري ومسلم)\n\nوَكُلُّ مُحْدَثَةٍ بِدْعَةٌ (رواه النسائي وابن ماجه)',
      poinUtama: [
        "Bid'ah tidak dipahami sebagai setiap pembaruan secara mutlak. Perkara baru perlu diteliti: apakah mempunyai landasan prinsip syariat atau tidak.",
        "Pertimbangan juga diarahkan kepada kaidah para imam dan ulama Ahlussunah wal Jama'ah terdahulu.",
        "Perkara baru dinilai berdasarkan pertimbangan hukum Islam: wajib, sunah, haram, makruh, khilaf aula, atau mubah.",
        "Syeikh Zaruq membagi bid'ah menjadi sharihah, idhafiyah, dan khilafiyah. Dalam pembahasan lain, Syeikh Ibnu Abdussalam membaginya ke dalam lima hukum: wajib, haram, sunah, makruh, dan mubah.",
        "Kitab memberi contoh bahwa belajar ilmu yang membantu memahami agama dapat bernilai wajib, sedangkan pembangunan pesantren dan madrasah dapat bernilai sunah; beberapa praktik seperti berjabat tangan setelah shalat dan penggunaan alat tasbih disebut sebagai contoh bid'ah mubah dalam klasifikasi yang dikutip kitab."
      ],
      catatanAplikasi: "Gunakan ID pasal_i untuk menu/route halaman ini.",
      content:
        "Lafadz sunnah secara bahasa adalah jalan, dan secara syara' adalah jalan yang diridhai Allah SWT yang ditempuh Rasulullah ﷺ dan para sahabat. Menurut Syeikh Izzuddin bin Abdissalam, bid'ah terbagi lima: Wajib (seperti mempelajari ilmu Nahwu, mantiq, dan ushul fiqh), Haram (seperti paham sesat Mujassimah dan Qadariyah), Sunnah (seperti mendirikan pesantren dan madrasah), Makruh (seperti menghias masjid berlebihan), dan Mubah (seperti berjabat tangan usai sholat dan memakai tasbih)."
    },
    {
      id: 'pasal_ii',
      nomorPasal: 'Pasal II',
      title: "Pasal II: Masyarakat Nusantara, Madzhab Ahlussunah wal Jama'ah & Ragam Penyimpangan",
      summary:
        "Pasal II menggambarkan bahwa masyarakat Nusantara pada mulanya memiliki corak keilmuan yang sama: fiqih mengikuti Imam Syafi'i, teologi mengikuti Imam Abu Hasan al-Asy'ari, dan tasawuf mengikuti Imam al-Ghazali serta Junaid al-Baghdadi.",
      dalil:
        'لَا تَسُبُّوا أَصْحَابِي، فَمَنْ سَبَّهُمْ فَعَلَيْهِ لَعْنَةُ اللهِ وَالْمَلَائِكَةِ وَالنَّاسِ أَجْمَعِيْنَ، وَلَا يَقْبَلُ اللهُ مِنْهُ صَرْفًا وَلَا عَدْلًا\n\nإِنَّمَا يُرِيدُ الشَّيْطَانُ أَنْ يُوقِعَ بَيْنَكُمُ الْعَدَاوَةَ وَالْبَغْضَاءَ فِي الْخَمْرِ وَالْمَيْسِرِ',
      poinUtama: [
        "Kitab membahas munculnya berbagai aliran dan pendapat yang saling bertentangan serta menguraikan sikap terhadap praktik seperti ziarah kubur, talqin, sedekah untuk mayit, syafaat, doa dan tawasul.",
        "Pasal ini juga mengkritik sejumlah kelompok dan keyakinan yang dinilai menyimpang, termasuk Rafidlah (pencaci sahabat), Ibahiyun (yang merasa bebas dari syariat karena makrifat palsu), reinkarnasi, serta konsep hulul dan ittihad.",
        "Pada bagian akhir, kitab menekankan pentingnya menjaga keyakinan dasar tentang tauhid, kenabian, kehormatan para sahabat Nabi ﷺ, dan pokok-pokok akidah Islam.",
        "Catatan untuk aplikasi: bagian ini sebaiknya ditampilkan sebagai 'pandangan penulis dalam kitab', agar konteks sejarah dan istilah polemisnya tidak terlepas dari sumber."
      ],
      catatanAplikasi: "Bagian ini ditampilkan sebagai pandangan penulis dalam kitab agar konteks sejarah dan istilah polemisnya tidak terlepas dari sumber asli.",
      content:
        "Masyarakat muslim Nusantara awalnya bersatu dalam kesatuan madzhab Aswaja yang kokoh. Pada masa 1330 H muncul berbagai pemikiran baru yang mengharamkan tradisi ziarah ke makam Nabi ﷺ, menyebarkan fitnah terhadap para ulama salaf, serta ajaran kebatinan/ibahiyah yang menggugurkan kewajiban shalat fardhu. Hadratussyaikh menegaskan perlunya menjaga kemurnian aqidah Ahlussunnah wal Jama'ah dan menghormati para sahabat Nabi serta para waliyullah."
    },
    {
      id: 'pasal_iii',
      nomorPasal: 'Pasal III',
      title: "Pasal III: Khithah Salaf, Sawadul A'dzam & Empat Madzhab",
      summary:
        "Pasal III menegaskan bahwa kaum salaf shaleh diposisikan sebagai rujukan dalam memahami kebenaran dan disebut sebagai sawadul a'dzam. Kitab mengaitkannya dengan jamaah dan tradisi keilmuan ulama yang tersebar luas.",
      dalil:
        'إِنَّ اللهَ لَا يَجْمَعُ أُمَّتِي عَلَى ضَلَالَةٍ، وَيَدُ اللهِ عَلَى الْجَمَاعَةِ، مَنْ شَذَّ شَذَّ إِلَى النَّارِ (رواه الترمذي)\n\nفَإِذَا وَقَعَ الِاخْتِلَافُ فَعَلَيْكُمْ بِالسَّوَادِ الْأَعْظَمِ مَعَ الْحَقِّ وَأَهْلِهِ (ابن ماجه)',
      poinUtama: [
        "Kitab mengutip hadits tentang pentingnya komitmen pada jamaah dan menjelaskan bahwa mayoritas ulama salaf dan khalaf mengikuti salah satu dari empat madzhab (Hanafi, Maliki, Syafi'i, Hanbali).",
        "Dicontohkan hubungan berbagai ulama besar dengan madzhab tertentu (Imam Bukhari bermadzhab Syafi'i, Syeikh Abdul Qadir Al-Jailani Hanbali, Imam Al-Junaid Sufyan Ats-Tsauri, dsb) guna membuktikan bermadzhab adalah tradisi para imam besar.",
        "Bagi masyarakat awam, mengikuti salah satu madzhab dipandang lebih dekat kepada ketelitian dan lebih mudah untuk memperoleh ajaran agama yang shahih.",
        "Nasihat praktisnya mencakup takwa, menjaga persaudaraan, silaturahim, menghormati yang tua, menyayangi yang muda, tolong-menolong dalam kebaikan, dan berpegang pada al-Kitab dan al-Sunnah."
      ],
      catatanAplikasi: "Gunakan ID pasal_iii untuk menu/route halaman ini.",
      content:
        "Sawadul A'dzam adalah mayoritas ulama dan umat Islam yang mengikuti jejak Salafus Shalih. Para ulama hadits terkemuka dan imam-imam besar tasawuf senantiasa bermadzhab demi menjaga ketelitian fiqih. Ketaatan pada madzhab mu'tabar menghindarkan umat awam dari kebingungan hukum dan fatwa liar yang menyesatkan."
    },
    {
      id: 'pasal_iv',
      nomorPasal: 'Pasal IV',
      title: "Pasal IV: Wajib Taqlid bagi yang Tidak Mampu Ijtihad",
      summary:
        "Pasal IV membahas kewajiban orang yang tidak mampu berijtihad untuk mengikuti pendapat ulama ahli ijtihad. Dasarnya antara lain ayat agar bertanya kepada orang yang memiliki pengetahuan ketika tidak mengetahui.",
      dalil:
        'فَاسْأَلُوا أَهْلَ الذِّكْرِ إِنْ كُنْتُمْ لَا تَعْلَمُونَ (سورة النحل: ٤٣)',
      poinUtama: [
        "Orang awam pada masa sahabat dan tabi'in digambarkan selalu meminta fatwa kepada para ulama tanpa harus selalu memahami seluruh rincian dalil istinbath.",
        "Kitab menyebut adanya ijma' bahwa orang awam harus mengikuti ulama, karena pemahaman terhadap al-Kitab dan al-Sunnah tidak cukup dijadikan pijakan bila tidak sesuai dengan kaidah para ulama mujtahid.",
        "Orang awam tidak disebut harus terikat selamanya pada satu madzhab dalam setiap keadaan; kitab juga membahas kebolehan berpindah madzhab dalam kondisi tertentu.",
        "Contoh yang diberikan: seseorang dapat bertaqlid kepada imam berbeda dalam shalat yang berbeda, dan dalam kasus tertentu suatu ibadah dapat dinilai sah menurut madzhab lain."
      ],
      catatanAplikasi: "Gunakan ID pasal_iv untuk menu/route halaman ini.",
      content:
        "Setiap muslim yang belum mencapai tingkatan mujtahid muthlaq wajib bertaklid kepada imam mujtahid yang diakui. Hal ini membebaskan mereka dari dosa taklif. Berpindah madzhab (intiqal al-madzhab) diperbolehkan bagi orang awam selama memiliki hajat syar'i dan tidak bermaksud bermain-main (tatabbu' ar-rukhas)."
    },
    {
      id: 'pasal_v',
      nomorPasal: 'Pasal V',
      title: "Pasal V: Kehati-hatian Mengambil Ilmu",
      summary:
        "Pasal V menekankan kehati-hatian dalam mencari dan menerima ilmu agama. Ilmu dipandang sebagai bagian dari agama, sehingga sumber ilmu menjadi perkara penting.",
      dalil:
        'لَا تَحْمِلِ الْعِلْمَ عَنْ أَهْلِ الْبِدَعِ وَلَا تَحْمِلْهُ عَمَّنْ لَمْ يُعْرَفْ بِالطَّلَبِ وَلَا عَمَّنْ يَكْذِبُ فِي حَدِيْثِ النَّاسِ\n\nإِنَّ هَذَا الْعِلْمَ دِيْنٌ، فَانْظُرُوْا عَمَّنْ تَأْخُذُوْنَ دِيْنَكُمْ (ابن سيرين)\n\nإِنَّ أَخْوَفَ مَا أَخَافُ عَلَى أُمَّتِي كُلُّ مُنَافِقٍ عَلِيْمِ اللِّسَانِ',
      poinUtama: [
        "Kitab mengutip nasihat Imam Malik agar tidak mengambil ilmu dari ahli bid'ah, orang yang tidak selektif dalam memperoleh ilmu, atau orang yang dikenal berdusta.",
        "Pesan utama yang berulang adalah: perhatikan dari siapa agama dan ilmu diperoleh (sanad keilmuan muttashil).",
        "Kitab juga memperingatkan bahaya kesalahan orang alim, perdebatan orang munafik dengan Al-Qur'an, dan keputusan pemimpin yang menyesatkan.",
        "Untuk konteks aplikasi, prinsip ini dapat diterjemahkan menjadi fitur 'Sumber & Rujukan' agar pembaca dapat membedakan isi kitab, kutipan ulama, dan materi tambahan."
      ],
      catatanAplikasi: "Diterjemahkan menjadi fitur Sumber & Rujukan pada aplikasi agar pengguna memahami pentingnya sanad silsilah keilmuan para masyayikh.",
      content:
        "Agama Islam adalah ilmu yang bersanad. Ibnu Sirin dan Imam Dailami meriwayatkan bahwa ilmu dan shalat adalah hakikat agama, maka hendaklah diteliti dari siapa ilmu tersebut diambil. Peringatan keras ditujukan terhadap para penipu akhir zaman dan orator munafik yang fasih lidahnya namun kosong dari akhlaq dan amal."
    },
    {
      id: 'pasal_vi',
      nomorPasal: 'Pasal VI',
      title: "Pasal VI: Dicabutnya Ilmu & Banyaknya Kebodohan di Akhir Zaman",
      summary:
        "Pasal VI membahas hadits dan atsar tentang dicabutnya ilmu, yaitu wafatnya para ulama, kemudian muncul orang-orang bodoh yang memberikan fatwa berdasarkan pendapat sendiri hingga menyesatkan.",
      dalil:
        'إِنَّ اللَّهَ لَا يَنْزِعُ الْعِلْمَ انْتِزَاعًا يَنْتَزِعُهُ مِنَ النَّاسِ، وَلَكِنْ يَقْبِضُ الْعِلْمَ بِقَبْضِ الْعُلَمَاءِ، حَتَّى إِذَا لَمْ يَتْرُكْ عَالِمًا اتَّخَذَ النَّاسُ رُءُوسًا جُهَّالًا، فَسُئِلُوا فَأَفْتَوْا بِغَيْرِ عِلْمٍ فَضَلُّوا وَأَضَلُّوا (متفق عليه)',
      poinUtama: [
        "Kitab menekankan bahwa hilangnya ilmu berkaitan erat dengan wafatnya para ulama, bukan sekadar hilangnya mushaf atau kitab tulisan.",
        "Ketika ulama berkurang, orang yang tidak memiliki kompetensi keilmuan tampil memberi fatwa dan jawaban agama dengan pendapat pribadi.",
        "Pasal ini juga memperingatkan memburuknya keadaan pada akhir zaman dan kecenderungan umat mengikuti tradisi buruk kaum sebelum mereka (seperti Yahudi dan Nashrani).",
        "Pesan aplikatif: dorong pengguna untuk selalu belajar langsung dari para kiai, masyayikh, dan guru ngaji berijazah, bukan hanya potongan informasi media sosial."
      ],
      catatanAplikasi: "Dorong pengguna untuk belajar dari guru dan rujukan yang dapat dipertanggungjawabkan (talaqqi & sanad).",
      content:
        "Ibnu Hajar Al-Asqalani dalam Fathul Bari menerangkan bahwa musibah terbesar akhir zaman adalah wafatnya ulama tanpa ada generasi pengganti yang sepadan. Di masa itu, orang-orang bodoh diangkat menjadi rujukan fatwa, mereka berfatwa tanpa ilmu sehingga sesat dan menyesatkan banyak umat."
    },
    {
      id: 'pasal_vii',
      nomorPasal: 'Pasal VII',
      title: "Pasal VII: Dosa Mengajak kepada Kesesatan atau Memberi Contoh Buruk",
      summary:
        "Pasal VII menjelaskan tanggung jawab moral orang yang mengajak kepada kesesatan atau memberi contoh buruk. Landasan yang dikutip mencakup QS. al-Nahl: 25 dan hadits tentang orang yang membuat atau menghidupkan jalan keburukan.",
      dalil:
        'لِيَحْمِلُوا أَوْزَارَهُمْ كَامِلَةً يَوْمَ الْقِيَامَةِ وَمِنْ أَوْزَارِ الَّذِينَ يُضِلُّونَهُمْ بِغَيْرِ عِلْمٍ (سورة النحل: ٢٥)\n\nمَنْ سَنَّ فِي الْإِسْلَامِ سُنَّةً حَسَنَةً فَلَهُ أَجْرُهَا وَأَجْرُ مَنْ عَمِلَ بِهَا مِنْ بَعْدِهِ... وَمَنْ سَنَّ فِي الْإِسْلَامِ سُنَّةً سَيِّئَةً كَانَ عَلَيْهِ وِزْرُهَا وَوِزْرُ مَنْ عَمِلَ بِهَا (رواه مسلم)\n\nالْمُتَمَسِّكُ بِسُنَّتِي عِنْدَ فَسَادِ أُمَّتِي لَهُ أَجْرُ مِائَةِ شَهِيْدٍ',
      poinUtama: [
        "Orang yang menyesatkan orang lain tidak hanya memikul akibat dosanya sendiri, melainkan juga menanggung beban dosa para pengikutnya di yaumil qiyamah.",
        "Sebaliknya, merintis dan memelihara sunnah hasanah serta tradisi kebaikan memperoleh ganjaran pahala yang terus mengalir.",
        "Mempertahankan sunnah dan ajaran salaf pada masa rusaknya moral umat dijanjikan keutamaan luar biasa, yakni setara pahala seratus orang mati syahid.",
        "Untuk aplikasi: bagian ini dirancang sebagai kartu 'Pelajaran Utama' yang singkat, padat nilai, dan mudah dibagikan kepada sesama jamaah."
      ],
      catatanAplikasi: "Sangat tepat dijadikan kartu kutipan nasihat dan pengingat amal saleh harian kader Ansor.",
      content:
        "Pengaruh ucapan dan perbuatan seseorang memiliki konsekuensi akhirat yang sangat besar. Mengajak kepada kesesatan atau mencela amaliyah shalihin menimbulkan dosa berantai. Sebaliknya, orang yang mendirikan majelis dzikir, mengamalkan shalawat, dan meneladani sunnah Rasulullah ﷺ di tengah zaman fitnah memperoleh kemuliaan agung di sisi Allah."
    },
    {
      id: 'pasal_viii',
      nomorPasal: 'Pasal VIII',
      title: "Pasal VIII: Perpecahan 73 Golongan & Ahlussunah wal Jama'ah",
      summary:
        "Pasal VIII membahas hadits tentang terpecahnya umat menjadi 73 golongan dan menjelaskan bahwa golongan yang selamat menurut kitab adalah Ahlussunah wal Jama'ah.",
      dalil:
        'وَتَفَرَّقَتْ أُمَّتِي عَلَى ثَلَاثٍ وَسَبْعِيْنَ فِرْقَةً، كُلُّهَا فِي النَّارِ إِلَّا وَاحِدَةً، قَالُوا: وَمَنْ هُمْ يَا رَسُولَ اللهِ؟ قَالَ: هُمُ الَّذِيْنَ عَلَى الَّذِي أَنَا عَلَيْهِ وَأَصْحَابِي (رواه أبو داود والترمذي)',
      poinUtama: [
        "Kitab mengaitkan pembahasan perpecahan terutama dengan persoalan teologi (pokok tauhid, takdir, kenabian, dan sikap terhadap sahabat), bukan semata perbedaan fiqih.",
        "Disebutkan cikal bakal sekte penyimpangan akidah: al-Haruriyah, al-Qadariyah, Jahmiyah, Murji'ah, Rafidlah, dan Jabariyah.",
        "Kitab menyebut adanya beberapa pendapat ulama (seperti Ibnu Ruslan) mengenai rincian pembagian cabang sekte hingga berjumlah 72 golongan yang tercela.",
        "Ahlussunah wal Jama'ah dipaparkan sebagai golongan yang selamat (Al-Firqah An-Najiyah) karena setia mengikuti manhaj Rasulullah ﷺ, para sahabat, dan dirumuskan secara ilmiah oleh Imam Asy'ari & Maturidi."
      ],
      catatanAplikasi: "Gunakan ID pasal_viii untuk materi penguatan aqidah kader aswaja an-nahdliyyah.",
      content:
        "Hadits 73 golongan menjadi pedoman penting bagi warga NU untuk menjaga kemurnian aqidah dari firqah-firqah ekstrim. Perbedaan pendapat fiqhiyyah para imam mujtahid adalah rahmat, sedangkan perbedaan aqidah pokok yang membatalkan rukun iman adalah sumber perpecahan yang dicela agama."
    },
    {
      id: 'pasal_ix',
      nomorPasal: 'Pasal IX',
      title: "Pasal IX: Tanda-Tanda Hari Kiamat",
      summary:
        "Pasal IX menghimpun berbagai hadits dan riwayat mengenai tanda-tanda hari kiamat. Fokusnya bukan membuat prediksi waktu kiamat, melainkan menyebut gejala kerusakan agama dan peristiwa akhir zaman sebagaimana riwayat yang dikutip.",
      dalil:
        'يَأْتِي عَلَى النَّاسِ زَمَانٌ الصَّابِرُ فِيْهِمْ عَلَى دِيْنِهِ كَالْقَابِضِ عَلَى الْجَمْرِ (رواه الترمذي)\n\nإِذَا وُسِّدَ الْأَمْرُ إِلَى غَيْرِ أَهْلِهِ فَانْتَظِرِ السَّاعَةَ (رواه البخاري)\n\nلَا تَقُومُ السَّاعَةُ حَتَّى تَرَوْنَ عَشْرَ آيَاتٍ: الدُّخَانَ، وَالدَّجَّالَ، وَالدَّابَّةَ، وَطُلُوعَ الشَّمْسِ مِنْ مَغْرِبِهَا...',
      poinUtama: [
        "Tanda kiamat sughra yang disebut: melemahnya tolong-menolong dalam kebaikan, orang yang sabar beragama bagaikan memegang bara api, dan diserahkannya urusan kepada yang bukan ahlinya.",
        "Munculnya ahli ibadah yang bodoh, penghafal Al-Qur'an yang fasik, saling membanggakan kemewahan masjid namun sepi jamaah, terputusnya tali silaturahim, serta orang amanah dikhianati.",
        "Bagian akhir pasal memaparkan 10 tanda kiamat kubra: kabut tebal Dukhan, keluarnya Dajjal pembohong, binatang melata Dabbah, matahari terbit dari ufuk barat, turunnya Nabi Isa bin Maryam AS, Ya'juj dan Ma'juj, 3 gerhana besar, serta api dari Yaman yang menggiring manusia.",
        "Pasal ini ditampilkan dalam aplikasi dengan penanda 'materi riwayat dalam kitab', sebagai nasehat muhasabah tanpa klaim ramalan tanggal tertentu."
      ],
      catatanAplikasi: "Materi riwayat dalam kitab sebagai tazkiyatun nafs dan peringatan meningkatkan amal ibadah.",
      content:
        "Hadits Khudzaifah bin Usaid Al-Ghifari RA dalam Shahih Muslim merincikan sepuluh tanda kiamat besar. Penulis mengajak umat Islam untuk memperbanyak bekal taqwa, istiqomah dalam jamaah, dan membaca Surat Al-Kahfi sebagai benteng perlindungan dari fitnah akhir zaman."
    },
    {
      id: 'pasal_x',
      nomorPasal: 'Pasal X',
      title: "Pasal X: Jenazah: Mendengar, Alam Kubur, Kembalinya Ruh & Manfaat Amal",
      summary:
        "Pasal X membahas keadaan orang yang meninggal, termasuk pembahasan bahwa jenazah dapat mendengar dan mengetahui hal-hal tertentu sebagaimana hadits yang dikutip. Pasal juga membahas kehidupan alam kubur dan kembalinya ruh ke jasad.",
      dalil:
        'إِنَّ الْعَبْدَ إِذَا وُضِعَ فِي قَبْرِهِ وَتَوَلَّى وَذَهَبَ أَصْحَابُهُ حَتَّى إِنَّهُ لَيَسْمَعُ قَرْعَ نِعَالِهِمْ أَتَاهُ مَلَكَانِ... (رواه البخاري)\n\nإِنَّ الْمَيِّتَ يَعْرِفُ مَنْ يَغْسِلُهُ وَمَنْ يُكَفِّنُهُ وَمَنْ يُدْلِيْهِ فِي حُفْرَتِهِ (رواه الطبراني)\n\nوَإِنْ قَرَأَ الرَّجُلُ وَأَهْدَى ثَوَابَ قِرَاءَتِهِ لِلْمَيِّتِ جَازَ ذَلِكَ وَحَصَلَ لِلْمَيِّتِ أَجْرُهُ (ابن رشد)',
      poinUtama: [
        "Kitab menyebut kesepakatan ulama salaf tentang kehidupan di alam kubur, pertanyaan dua malaikat (Munkar dan Nakir), dan siksa kubur bagi orang yang durhaka.",
        "Perkara tentang Malaikat Maut dan derajat akhirat diposisikan sebagai perkara mutasyabihat yang wajib diimani dengan lapang dada tanpa mengingkari kekuasaan Allah SWT.",
        "Kitab menyatakan bahwa mayit dapat memperoleh manfaat dari amal orang hidup, sekurang-kurangnya melalui sedekah jariyah dan doa kaum muslimin.",
        "Kitab kemudian membahas perbedaan pendapat tentang pahala ibadah fisik seperti puasa, shalat, bacaan Al-Qur'an (seperti Surat Yasin) dan dzikir/tahlil, serta mengutip dalil madzhab Syafi'i, Maliki, Hanafi, dan Hanbali yang membolehkan dan menegaskan sampainya pahala kepada mayit."
      ],
      catatanAplikasi: "Menjadi rujukan ilmiah utama amaliyah tahlilan, ziarah kubur, dan kirim doa warga Nahdliyyin.",
      content:
        "Ahlussunnah wal Jama'ah meyakini bahwa kematian bukanlah ketiadaan mutlak, melainkan perpindahan ruh ke alam Barzakh. Jenazah dapat mendengar salam dan mengetahui orang-orang yang mendoakannya. Seluruh imam madzhab empat (Hanafi, Maliki, Syafi'i, dan Hanbali termasuk Ibnu Taimiyah dan Ibnul Qayyim dalam Kitab ar-Ruh) bersepakat bahwa pahala amal shadaqah dan bacaan ayat suci Al-Qur'an bermanfaat bagi ahli kubur."
    },
    {
      id: 'qanun_asasi',
      nomorPasal: 'Qanun Asasi',
      title: "Mukadimah Qanun Asasi Rais Akbar NU (KH. M. Hasyim Asy'ari)",
      summary: "Piagam fundamental dan pedoman dasar berdirinya Jam'iyyah Nahdlatul Ulama tahun 1926 M oleh Hadratussyeikh.",
      dalil:
        'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ مُسْلِمُونَ. وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا\n\nيَدُ اللَّهِ مَعَ الْجَمَاعَةِ، فَإِذَا شَذَّ الشَّاذُّ مِنْهُمُ اخْتَطَفَتْهُ الشَّيَاطِيْنُ كَمَا يَخْتَطِفُ الذِّئْبُ الشَّاةَ مِنَ الْغَنَمِ',
      poinUtama: [
        "Qanun Asasi merupakan dokumen konstitusi peradaban dan rumusan spiritual didirikannya Jam'iyyah Nahdlatul Ulama pada 16 Rajab 1344 H / 31 Januari 1926 M.",
        "Panggilan persatuan bagi seluruh ulama, kyai, santri, dan umat Islam untuk berhimpun membentengi aqidah Ahlussunnah wal Jama'ah.",
        "Meneladani persaudaraan kaum Muhajirin dan Anshar yang diikat tali cinta karena Allah.",
        "Kutipan nasihat Sayyidina Ali bin Abi Thalib RA mengenai pentingnya keteraturan organisasi dakwah dalam melawan kebatilan."
      ],
      catatanAplikasi: "Wajib dibaca dan dipahami setiap kader penggerak Gerakan Pemuda Ansor dan Rijalul Ansor.",
      content:
        "Qanun Asasi menyeru segenap umat Islam: 'Marilah anda semua dan segenap pengikut anda dari golongan fakir miskin, hartawan, rakyat jelata dan orang-orang kuat, berbondong-bondong masuk Jam'iyyah yang diberi nama Jam'iyyah Nahdlatul Ulama ini. Masuklah dengan penuh kecintaan, kasih sayang, rukun, bersatu, dan dengan ikatan jiwa raga.'"
    },
    {
      id: 'khitthah_nu',
      nomorPasal: 'Khitthah NU',
      title: 'Khitthah Nahdlatul Ulama & Pedoman Berpolitik Warga NU',
      summary: "Landasan berfikir, bersikap, dan bertindak warga NU (Tawassuth, I'tidal, Tasamuh, Tawazun) dan etika politik kebangsaan.",
      dalil:
        'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ (سورة المائدة: ٢)',
      poinUtama: [
        "Tawassuth & I'tidal: Sikap moderat di tengah-tengah, menjunjung keadilan dan kelurusan serta menghindari pendekatan tatharruf (ekstremisme).",
        "Tasamuh: Sikap toleran terhadap perbedaan pandangan furu'iyyah keagamaan, kemasyarakatan, dan kebudayaan.",
        "Tawazun: Keseimbangan dalam berkhidmah kepada Allah SWT, sesama insan, dan lingkungan hidup.",
        "Amar Ma'ruf Nahi Mungkar: Mendorong perbuatan baik dan mencegah kemungkaran dengan akhlaq karimah.",
        "9 Butir Pedoman Berpolitik Warga NU yang berwawasan kebangsaan, menjunjung Pancasila, UUD 1945, dan integritas NKRI."
      ],
      catatanAplikasi: "Pedoman karakter kader MDS Rijalul Ansor PAC Rawalumbu dalam bermasyarakat dan berbangsa.",
      content:
        "Khitthah NU adalah kompas gerakan sosial keagamaan yang digali dari intisari perjuangan para ulama pendiri jam'iyyah. Warga NU mengutamakan kemaslahatan umum di atas kepentingan pribadi/golongan, serta senantiasa menjalin ukhuwwah islamiyyah, ukhuwwah wathaniyyah, dan ukhuwwah basyariyyah."
    },
    {
      id: 'dalil_tahlilan',
      nomorPasal: 'Dalil Amaliyah',
      title: 'Dalil Amaliyah Tahlilan & Tradisi Lailatul Ijtima\'',
      summary: "Hujjah syar'iyyah pembacaan Surat Yasin, dzikir berjamaah, dan tata pelaksanaan majelis Lailatul Ijtima'.",
      dalil:
        'اقْرَءُوا عَلَى مَوْتَاكُمْ يس (رواه أبو داود)\n\nوَيُسْتَحَبُّ أَنْ يُقْرَأَ عِنْدَهُ شَيْءٌ مِنَ الْقُرْآنِ، وَإِنْ خَتَمُوا الْقُرْآنَ كَانَ حَسَنًا (الإمام الشافعي)',
      poinUtama: [
        "Tahlilan berakar dari kata hallala-yuhallilu-tahlilan (membaca La ilaha illallah) yang dirangkai dengan tilawah ayat Al-Qur'an dan sholawat.",
        "Pandangan 4 Madzhab menegaskan kesunnahan membaca Al-Qur'an untuk mayit dan sampainya hadiah pahala kepada ahli kubur.",
        "Tradisi Lailatul Ijtima' telah dihidupkan NU sejak tahun 1930 M setiap pertengahan bulan Qamariyah.",
        "Rangkaian agenda Lailatul Ijtima': shalat isya berjamaah, wirid ba'da shalat, pembacaan Al-Qur'an, Yasin & Tahlil, taushiyah ilmiah, doa, dan mushafahah."
      ],
      catatanAplikasi: "Menjadi panduan operasional penyelenggaraan rutinan majelis dzikir dan tahlil di tingkatan PAC dan Ranting.",
      content:
        "Amaliyah tahlilan dan dzikir bersama yang diamalkan warga NU memiliki dalil hadits marfu' dan atsar para sahabat yang shahih. Majelis Lailatul Ijtima' mempererat ikatan persaudaraan antar ulama dan warga, sekaligus menghidupkan syi'ar Islam di lingkungan masjid dan musholla."
    }
  ]
};
