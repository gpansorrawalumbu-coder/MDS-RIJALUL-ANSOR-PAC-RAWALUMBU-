import React, { useState, useMemo } from 'react';
import {
  Search,
  BookOpen,
  Sparkles,
  ChevronRight,
  Info,
  X,
  Menu,
  CheckCircle2,
  ShieldCheck,
  Bookmark
} from 'lucide-react';
import { HADLOROT_BAGIAN_DATA, HADLOROT_ISTIGHOTSAH_META } from '../data/hadlorotIstighotsahData';
import { HadlorotReaderView } from './HadlorotReaderView';
import { MaulidBarzanjiNuView } from './MaulidBarzanjiNuView';
import { MaulidBarzanjiManuskripView } from './MaulidBarzanjiManuskripView';
import { MaulidDibaiDigitalView } from './MaulidDibaiDigitalView';
import { MaulidDibaiManuskripView } from './MaulidDibaiManuskripView';
import { MANUSCRIPT_META } from '../data/barzanjiManuskripData';
import { DIBAI_MANUSCRIPT_META } from '../data/dibaiManuskripData';
import { DIBAI_DIGITAL_CHAPTERS, DIBAI_DIGITAL_META } from '../data/dibaiDigitalData';

interface BacaanMdsViewProps {
  onBack?: () => void;
  onOpenDrawer?: () => void;
  initialBagianIdx?: number | null;
}

interface BacaanCardMeta {
  id: string;
  index: number;
  numberStr: string;
  category: 'Hadlorot' | 'Istighotsah' | 'Rotib' | 'Maulid';
  arabicTitle: string;
  title: string;
  subtitle: string;
  author: string;
  sanadSource: string;
  summary: string;
  sectionCount: number;
  badge: string;
  highlightNotes: string[];
  coverImage?: string;
  isCoverTransparent?: boolean;
  unitLabel?: string;
}

const BACAAN_LIST_ITEMS: BacaanCardMeta[] = [
  {
    id: 'bagian-1',
    index: 0,
    numberStr: '01',
    category: 'Hadlorot',
    arabicTitle: 'حَضَرَاتُ النَّهْضِيَّةِ (التَّوَسُّلُ الْكَامِلُ)',
    title: 'Hadlorot An-Nahdliyyah',
    subtitle: 'Tawasul Lengkap Masyayikh & Auliya',
    author: "IDARAH SYU'BIYYAH JATMAN KOTA BEKASI",
    sanadSource: "Idarah Syu'biyyah JATMAN Kota Bekasi",
    summary:
      'Tawasul lengkap kepada Baginda Nabi Muhammad ﷺ, para Nabi & Rasul, Ahlul Bait, Shahabat Khulafaur Rasyidin, 4 Imam Madzhab, Masyayikh Thariqah, Wali Songo, hingga para Muassis Pendiri Nahdlatul Ulama.',
    sectionCount: 5,
    badge: 'Tawasul Lengkap',
    highlightNotes: ['Nabi Muhammad ﷺ & Ahlul Bait', '4 Imam Madzhab', 'Wali Songo & Muassis NU']
  },
  {
    id: 'bagian-2',
    index: 1,
    numberStr: '02',
    category: 'Istighotsah',
    arabicTitle: 'اِسْتِغَاثَةُ حَضْرَةِ الشَّيْخِ هَاشِمْ أَشْعَرِيْ',
    title: "Istighotsah KH. M. Hasyim Asy'ari",
    subtitle: "Asma'ul Husna & Wirid Pertolongan 11x",
    author: "Hadrotusy Syeikh KH. M. Hasyim Asy'ari (Tebuireng, Jombang)",
    sanadSource: 'Sanad Tebuireng & Idarah Syu’biyyah Jatman',
    summary:
      "Susunan doa dan munajat agung dengan melafalkan 99 Asma'ul Husna, Ayat Kursi, wirid istighfar permohonan ampunan, rijalul ghaib, serta tawassul pertolongan keselamatan bangsa dan umat.",
    sectionCount: 9,
    badge: 'Asma’ul Husna & 11x',
    highlightNotes: ["99 Asma'ul Husna Lengkap", 'Wirid Pertolongan 11x', 'Rijalul Ghaib']
  },
  {
    id: 'bagian-3',
    index: 2,
    numberStr: '03',
    category: 'Istighotsah',
    arabicTitle: 'اِسْتِغَاثَةُ الشَّيْخِ رَمْلِيْ تَمِيْمٍ',
    title: 'Istighotsah KH. Romli Tamim',
    subtitle: 'Materi Istighotsah 25 Wirid Lengkap',
    author: 'KH. Romli Tamim (Rejoso, Peterongan, Jombang)',
    sanadSource: 'Sanad Tarekat Qodiriyah wa Naqsyabandiyah Rejoso',
    summary:
      '25 materi wirid resmi Istighotsah NU: Al-Fatihah 4 Masyayikh, istighfar, hauqalah, sholawat, doa Nabi Yunus (40x), Asmaul Husna, Sholawat Nariyah, Surat Yasin, benteng perlindungan, hingga Tahlil.',
    sectionCount: 25,
    badge: 'Materi 25 Wirid',
    highlightNotes: ['Doa Yunus 40x', 'Benteng Hishnul Mukmin', '25 Wirid Lengkap']
  },
  {
    id: 'bagian-4',
    index: 3,
    numberStr: '04',
    category: 'Rotib',
    arabicTitle: 'رَاتِبُ شَيْخِنَا خَلِيْل بَنْجْكَالَانْ',
    title: 'Rotib Syaikhona Kholil Bangkalan',
    subtitle: 'Wirid Dzikir, Shalawat & Doa Mustajab',
    author: 'KH. Muhammad Kholil bin Yasin (Kepang, Bangkalan)',
    sanadSource: 'Lajnah Turotsil Mursyidin Syaikhona Muhammad Kholil',
    summary:
      'Wirid istighfar, dzikir pengagungan Arsy, tasbih semesta ciptaan, shalawat penyingkap segala urusan (tujallî lanâ bihal-umûr), doa ziarah Makkah Madinah, serta pembuka khazanah hikmah dan rahmat.',
    sectionCount: 17,
    badge: 'Rotib & Shalawat',
    highlightNotes: ['Dzikir Arsy & Semesta', 'Shalawat Tujalli Umur', 'Doa Ziarah Haramain']
  },
  {
    id: 'bagian-5',
    index: 4,
    numberStr: '05',
    category: 'Maulid',
    arabicTitle: 'مَوْلِدُ الْبَرْزَنْجِيْ (نُسْخَةُ نَهْضَةِ الْعُلَمَاءِ أُوْنْلَايْنِ)',
    title: 'Maulid Al-Barzanji (Versi NU Online)',
    subtitle: 'Layout Tampilan Persis Quran NU Online (20 Bab)',
    author: "As-Sayyid Ja'far bin Hasan bin Abdul Karim Al-Barzanji",
    sanadSource: 'https://quran.nu.or.id/maulid/maulidul-barzanji',
    summary:
      "Tata letak tampilan UI persis quran.nu.or.id/maulid/maulidul-barzanji. Lengkap 20 bab: Bab I (Abtadiul imla-a) hingga Bab XIX (Allâhumma yâ bâsithal yadayni), ornamen sholawat tarji', transliterasi latin, terjemahan, dan navigasi bab cepat.",
    sectionCount: 20,
    badge: 'NU Online + Audio',
    highlightNotes: ['Layout NU Online Asli', 'Audio Asli Offline', '20 Bab & Mahallul Qiyam']
  },
  {
    id: 'bagian-6',
    index: 5,
    numberStr: '06',
    category: 'Maulid',
    arabicTitle: 'مَوْلِدُ الْبَرْزَنْجِيْ نَثْرًا (النُّسْخَةُ الْأَصْلِيَّةُ)',
    title: 'Maulid Al-Barzanji (Versi Manuskrip Asli)',
    subtitle: 'Scan Kitab Asli (41 Hlm) & Audio Asli Offline',
    author: "As-Sayyid Ja'far bin Hasan bin Abdul Karim Al-Barzanji",
    sanadSource: 'Manuskrip Kitab Maulid Al-Barzanji (PDF Offline)',
    summary:
      "Naskah scan asli kitab cetak lengkap 41 halaman: Pembuka Maulid Ad-Diba’i (hlm. ٢–٥ & ٣٨) serta teks penuh Maulid Al-Barzanji Natsran (hlm. ٣٩–٧٤) hingga doa penutup. Dilengkapi rekaman audio asli offline yang menyesuaikan teks, mode halaman/gulir, zoom, tema sepia/malam, dan penanda halaman.",
    sectionCount: MANUSCRIPT_META.totalPages,
    badge: 'Manuskrip + Audio',
    highlightNotes: ['Scan PDF Asli (Offline)', 'Audio Asli Offline', 'Zoom, Sepia & Penanda'],
    coverImage: MANUSCRIPT_META.coverImage,
    unitLabel: 'Halaman',
  },
  {
    id: 'bagian-7',
    index: 6,
    numberStr: '07',
    category: 'Maulid',
    arabicTitle: 'مَوْلِدُ الدِّيْبَعِيِّ (النُّسْخَةُ الرَّقْمِيَّةُ)',
    title: "Maulid Ad-Diba’i (Versi Teks Digital)",
    subtitle: 'Arab Berharakat, Latin, Arti & Audio Asli Offline',
    author: "Al-Imam Al-Jalil Abdurrahman Ad-Diba’i",
    sanadSource: "Kitab Majmu‘ah Al-Mawalid — Salsabil Indonesia",
    summary:
      "Versi teks digital jernih Maulid Ad-Diba’i lengkap mulai Sholawat Pembuka (Yâ Rabbi Shalli & Yâ Rasûlallâh), Alhamdulillâhil Qawiyyil Ghâlib, Dua Hadits, Kelahiran & Mahallul Qiyam, hingga Doa Penutup dengan rekaman audio asli offline dan tautan scan kitab asli.",
    sectionCount: DIBAI_DIGITAL_CHAPTERS.length,
    badge: 'Digital + Audio',
    highlightNotes: ['Arab, Latin & Terjemahan', 'Audio Asli Offline', 'Tautan Scan Asli'],
    coverImage: DIBAI_DIGITAL_META.coverImage,
    isCoverTransparent: true,
    unitLabel: 'Bagian',
  },
  {
    id: 'bagian-8',
    index: 7,
    numberStr: '08',
    category: 'Maulid',
    arabicTitle: 'مَوْلِدُ الدِّيْبَعِيِّ (النُّسْخَةُ الْأَصْلِيَّةُ)',
    title: "Maulid Ad-Diba’i (Versi Manuskrip Asli)",
    subtitle: 'Scan Kitab Asli (38 Hlm) & Audio Asli Offline',
    author: "Al-Imam Al-Jalil Abdurrahman Ad-Diba’i",
    sanadSource: 'Kitab Majmu‘ah Al-Mawalid — Salsabil Indonesia (PDF Offline)',
    summary:
      "Seluruh 38 halaman pindaian kitab cetak asli Majmu‘ah Al-Mawalid dengan efek geser kanan/kiri membuka mushaf 3D serta rekaman audio asli offline: Sholawat Pembuka (hlm. ٢–٤), inti Maulid Ad-Diba’i & Mahallul Qiyam (hlm. ٥–٣٣), Doa Penutup (hlm. ٣٤–٣٧), dan Thala‘al Badru (hlm. ٣٨).",
    sectionCount: DIBAI_MANUSCRIPT_META.totalPages,
    badge: 'Mushaf + Audio',
    highlightNotes: ['Efek Membuka Mushaf 3D', 'Audio Asli Offline', 'Zoom, Sepia & Penanda'],
    coverImage: DIBAI_MANUSCRIPT_META.coverImage,
    isCoverTransparent: true,
    unitLabel: 'Halaman',
  }
];

export const BacaanMdsView: React.FC<BacaanMdsViewProps> = ({ onBack, onOpenDrawer, initialBagianIdx = null }) => {
  // If user selected a specific reading, open the direct reader
  const [selectedBagianIdx, setSelectedBagianIdx] = useState<number | null>(initialBagianIdx);
  const [dibaiJumpPage, setDibaiJumpPage] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<'Semua' | 'Hadlorot' | 'Istighotsah' | 'Rotib' | 'Maulid'>('Semua');
  const [isInfoModalOpen, setIsInfoModalOpen] = useState<boolean>(false);

  // If a reading is selected, render the Reader View positioned directly on it
  if (selectedBagianIdx !== null) {
    if (selectedBagianIdx === 4) {
      return (
        <MaulidBarzanjiNuView
          onBack={() => setSelectedBagianIdx(null)}
        />
      );
    }
    if (selectedBagianIdx === 5) {
      return (
        <MaulidBarzanjiManuskripView
          onBack={() => setSelectedBagianIdx(null)}
        />
      );
    }
    if (selectedBagianIdx === 6) {
      return (
        <MaulidDibaiDigitalView
          onBack={() => setSelectedBagianIdx(null)}
          onOpenManuscript={(page) => {
            setDibaiJumpPage(page ?? 2);
            setSelectedBagianIdx(7);
          }}
        />
      );
    }
    if (selectedBagianIdx === 7) {
      return (
        <MaulidDibaiManuskripView
          initialPage={dibaiJumpPage}
          onBack={() => {
            setDibaiJumpPage(null);
            setSelectedBagianIdx(null);
          }}
          onSwitchToDigital={() => {
            setDibaiJumpPage(null);
            setSelectedBagianIdx(6);
          }}
        />
      );
    }
    return (
      <HadlorotReaderView
        initialBagianIndex={selectedBagianIdx}
        onBack={() => setSelectedBagianIdx(null)}
      />
    );
  }

  // Filter list based on search and category
  const filteredList = BACAAN_LIST_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === 'Semua' || item.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.arabicTitle.includes(q);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full min-h-full bg-[#faf6ed] text-[#2c2720] flex flex-col font-sans pb-[calc(6.5rem+env(safe-area-inset-bottom))]">
      {/* 
        Header Banner Simpel Warna Hijau Tosca
        Hex #00897b with clean minimal elevation
      */}
      <header className="sticky top-0 z-30 bg-[#00897b] text-white shadow-md">
        <div className="flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
          {/* Left Action: Hamburger Menu / Back */}
          <div className="flex items-center gap-2">
            {onOpenDrawer ? (
              <button
                onClick={onOpenDrawer}
                className="p-1.5 -ml-1 text-white hover:bg-white/10 rounded-lg active:scale-95 transition-transform"
                title="Buka Menu"
                aria-label="Menu"
              >
                <Menu className="w-5 h-5 stroke-[2.3]" />
              </button>
            ) : onBack ? (
              <button
                onClick={onBack}
                className="p-1.5 -ml-1 text-white hover:bg-white/10 rounded-lg active:scale-95 transition-transform"
                title="Kembali"
                aria-label="Kembali"
              >
                <ChevronRight className="w-5 h-5 rotate-180 stroke-[2.3]" />
              </button>
            ) : null}

            {/* Simple Clean Title & Subtitle */}
            <div>
              <h1 className="font-bold text-sm tracking-wide leading-tight">
                BACAAN MDS
              </h1>
              <p className="text-[11px] text-teal-100/90 font-medium">
                Majelis Dzikir & Sholawat Rijalul Ansor
              </p>
            </div>
          </div>

          {/* Right Action: Info Button */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsInfoModalOpen(true)}
              className="p-1.5 text-white hover:bg-white/10 rounded-full active:scale-95 transition-transform"
              title="Informasi Kitab & Sanad"
              aria-label="Info Kitab"
            >
              <Info className="w-5 h-5 stroke-[2.2]" />
            </button>
          </div>
        </div>

        {/* Tosca Accent Sub-strip with Total Count */}
        <div className="bg-[#00796b] px-4 py-1.5 flex items-center justify-between text-[11px] text-teal-50 border-t border-teal-600/50">
          <span className="flex items-center gap-1.5 font-medium">
            <BookOpen className="w-3.5 h-3.5 text-teal-200" />
            <span>Koleksi Wirid & Istighotsah Resmi</span>
          </span>
          <span className="bg-teal-800/80 px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider">
            {BACAAN_LIST_ITEMS.length} Kitab
          </span>
        </div>
      </header>

      {/* Main Vintage Ivory Paper Content Area */}
      <main className="flex-1 w-full px-4 sm:px-6 pt-4 space-y-4 max-w-3xl mx-auto">
        {/* Search & Filter Bar (Styled in Vintage Paper Aesthetics) */}
        <div className="space-y-2.5">
          {/* Vintage Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#8c7b64] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari bacaan, nama kiai, atau doa..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#fffef9] border border-[#e5dcce] text-xs text-[#2c2720] placeholder-[#9f917c] focus:outline-none focus:ring-1.5 focus:ring-[#00897b] focus:border-[#00897b] shadow-2xs transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-stone-400 hover:text-stone-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {(['Semua', 'Hadlorot', 'Istighotsah', 'Rotib', 'Maulid'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all shrink-0 border ${
                  activeCategory === cat
                    ? 'bg-[#00897b] text-white border-[#00897b] shadow-2xs font-semibold'
                    : 'bg-[#fffef9] text-[#6e6353] border-[#e2d8c7] hover:border-[#00897b] hover:text-[#00897b]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Vintage Banner / Sanad Authenticity Box */}
        <div className="p-3.5 rounded-xl bg-[#f5efe1] border border-[#e2d6c1] text-[#4d4435] text-xs flex items-start gap-3 shadow-2xs">
          <div className="w-8 h-8 rounded-lg bg-[#00897b]/10 border border-[#00897b]/20 flex items-center justify-center shrink-0 mt-0.5 text-[#00897b]">
            <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div className="space-y-0.5 leading-relaxed">
            <h2 className="font-bold text-[#00897b] text-xs flex items-center gap-1">
              <span>Sanad Resmi An-Nahdliyyah</span>
            </h2>
            <p className="text-[11px] text-[#6b5f4d]">
              Disusun dari naskah asli Idarah Syu’biyyah JATMAN Kota Bekasi dan Lajnah Turotsil Mursyidin Bangkalan.
            </p>
          </div>
        </div>

        {/* List Bacaan MDS Cards */}
        <div className="space-y-3 pt-1">
          {filteredList.length === 0 ? (
            <div className="py-12 text-center text-[#8e816e] space-y-2 bg-[#fffef9] rounded-2xl border border-[#e8dfcf] p-6">
              <BookOpen className="w-8 h-8 mx-auto text-[#c2b49e] stroke-[1.5]" />
              <p className="text-xs font-semibold">Tidak ada bacaan yang cocok</p>
              <p className="text-[11px] text-[#a69986]">
                Coba gunakan kata kunci lain seperti "Hasyim", "Kholil", atau "Tawasul".
              </p>
            </div>
          ) : (
            filteredList.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedBagianIdx(item.index)}
                className="group relative bg-gradient-to-b from-[#ffffff] via-[#fdfcf7] to-[#f7f2e7] rounded-2xl border border-[#ded4c3] p-4 shadow-[0_5px_0_0_#cfbea0,0_8px_16px_rgba(80,60,30,0.1),inset_0_1px_0_0_rgba(255,255,255,0.95)] active:translate-y-[2px] active:shadow-[0_2px_0_0_#cfbea0] hover:border-[#00897b] transition-all cursor-pointer overflow-hidden"
              >
                {/* Vintage Left Bookmark Ribbon */}
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#00897b]/85 group-hover:bg-[#00897b] transition-colors" />

                {/* Top Row: Number, Badge & Section Counter */}
                <div className="flex items-center justify-between gap-2 pl-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#f2ecde] border border-[#d8ccba] text-[#5c503e] font-mono font-bold text-[11px] flex items-center justify-center shadow-2xs">
                      {item.numberStr}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#eef7f5] text-[#00796b] border border-[#b2dfdb] text-[10px] font-semibold tracking-wide shadow-2xs">
                      {item.badge}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono text-[#8d7f6b] bg-[#f8f4eb] px-2 py-0.5 rounded-full border border-[#e4d9c7]">
                    {item.sectionCount} {item.unitLabel || (item.coverImage ? 'Halaman' : 'Rangkaian')}
                  </span>
                </div>

                {/* Middle: Optional Cover Thumbnail + Arabic Title & Indonesian Title */}
                <div className={`pt-2.5 pb-1 pl-2 ${item.coverImage ? 'flex items-center gap-3' : 'space-y-1'}`}>
                  {item.coverImage && (
                    <div
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 border-amber-400/70 shadow-md ${
                        item.isCoverTransparent
                          ? 'bg-[radial-gradient(circle,#0d6033_0%,#042213_100%)] p-1 flex items-center justify-center'
                          : 'bg-[#06381e]'
                      }`}
                    >
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className={`w-full h-full ${item.isCoverTransparent ? 'object-contain' : 'object-cover'}`}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    {/* Arabic Calligraphy Header */}
                    <div
                      dir="rtl"
                      className="font-serif text-lg leading-relaxed text-[#1e4d3b] group-hover:text-[#00897b] transition-colors font-bold"
                      style={{ fontFamily: "'Scheherazade New', 'Amiri', serif" }}
                    >
                      {item.arabicTitle}
                    </div>

                    {/* Indonesian Title */}
                    <h3 className="font-bold text-sm text-[#27221b] group-hover:text-[#00897b] transition-colors flex items-center justify-between">
                      <span>{item.title}</span>
                    </h3>

                    {/* Subtitle */}
                    <p className="text-[11px] font-medium text-[#7a6d59]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Summary Description */}
                <p className="pl-2 pt-1 text-[11.5px] leading-relaxed text-[#594f41] line-clamp-2">
                  {item.summary}
                </p>

                {/* Highlight Pills */}
                <div className="pl-2 pt-2.5 flex flex-wrap items-center gap-1.5">
                  {item.highlightNotes.map((note, nIdx) => (
                    <span
                      key={nIdx}
                      className="px-2 py-0.5 rounded-md bg-[#f6f0e4] text-[#6d604e] text-[9.5px] font-medium border border-[#e2d6c3]"
                    >
                      • {note}
                    </span>
                  ))}
                </div>

                {/* Bottom Action Footer */}
                <div className="mt-3.5 pt-2.5 border-t border-[#f0e8da] flex items-center justify-between pl-2">
                  <span className="text-[10px] text-[#8a7c68] italic truncate max-w-[200px]">
                    ✍️ {item.author}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedBagianIdx(item.index);
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#00897b] text-white text-[11px] font-bold shadow-[0_2.5px_0_0_#005b52] hover:bg-[#00796b] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
                  >
                    <span>Buka Bacaan</span>
                    <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Vintage Paper Footer Information */}
        <div className="pt-4 pb-8 text-center space-y-2 text-xs text-[#7d705c]">
          <div className="w-16 h-0.5 bg-[#ded3bf] mx-auto rounded-full" />
          <p className="font-semibold text-[#4e4333]">
            Majelis Dzikir dan Sholawat Rijalul Ansor
          </p>
          <p className="text-[11px] text-[#8e816e] max-w-xs mx-auto leading-relaxed">
            PAC GP Ansor Rawalumbu — PC GP Ansor Kota Bekasi. Dipersembahkan untuk amaliah warga Nahdliyyin.
          </p>
        </div>
      </main>

      {/* Info & Sanad Modal */}
      {isInfoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-md bg-[#fffef9] rounded-2xl p-5 shadow-2xl space-y-4 text-[#2c2720] border border-[#dfd3bd]">
            <div className="flex items-center justify-between border-b border-[#ebdfcb] pb-3">
              <h3 className="font-bold text-sm text-[#00897b] flex items-center gap-2">
                <Info className="w-4 h-4" />
                <span>Sanad & Sumber Kitab Bacaan MDS</span>
              </h3>
              <button
                onClick={() => setIsInfoModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-[#5a4f3e]">
              <div className="bg-[#eef7f5] p-3 rounded-xl border border-[#b2dfdb] text-[#004d40] space-y-1">
                <p className="font-extrabold text-sm text-[#00796b]">
                  {HADLOROT_ISTIGHOTSAH_META.title}
                </p>
                <p className="font-semibold">{HADLOROT_ISTIGHOTSAH_META.subtitle}</p>
                <p className="text-[11px] opacity-90">{HADLOROT_ISTIGHOTSAH_META.source}</p>
              </div>

              <div className="space-y-2">
                <p className="font-bold text-[#2a241b]">
                  Delapan Kitab Utama Bacaan Majelis:
                </p>
                <ul className="space-y-1.5 text-[11.5px]">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00897b] shrink-0 mt-0.5" />
                    <span>
                      <strong>Bagian 1: Hadlorot An-Nahdliyyah</strong> — Tawasul Lengkap Masyayikh & Pendiri NU (Idarah Syu'biyyah JATMAN Kota Bekasi).
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00897b] shrink-0 mt-0.5" />
                    <span>
                      <strong>Bagian 2: Istighotsah Hadrotus Syeikh</strong> — KH. M. Hasyim Asy'ari (Asma'ul Husna & Dzikir 11x).
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00897b] shrink-0 mt-0.5" />
                    <span>
                      <strong>Bagian 3: Istighotsah KH. Romli Tamim</strong> — Benteng Perlindungan Hishnul Mukmin.
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00897b] shrink-0 mt-0.5" />
                    <span>
                      <strong>Bagian 4: Rotib Syaikhona Kholil Bangkalan</strong> — Istighfar, Arsy, Sholawat & Doa Ziarah.
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00897b] shrink-0 mt-0.5" />
                    <span>
                      <strong>Bagian 5: Maulid Al-Barzanji (Versi NU Online)</strong> — Syaikh Ja'far Al-Barzanji (20 Bab & Mahallul Qiyam).
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00897b] shrink-0 mt-0.5" />
                    <span>
                      <strong>Bagian 6: Maulid Al-Barzanji (Versi Manuskrip Asli)</strong> — Scan PDF kitab cetak asli lengkap 41 halaman (efek membuka mushaf 3D).
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00897b] shrink-0 mt-0.5" />
                    <span>
                      <strong>Bagian 7: Maulid Ad-Diba’i (Versi Teks Digital)</strong> — Imam Abdurrahman Ad-Diba’i (14 bagian: Arab, Latin, Arti & TTS).
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00897b] shrink-0 mt-0.5" />
                    <span>
                      <strong>Bagian 8: Maulid Ad-Diba’i (Versi Manuskrip Asli)</strong> — Scan PDF kitab Majmu‘ah Al-Mawalid lengkap 38 halaman (efek membuka mushaf 3D).
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-2 border-t border-[#ebdfcb] text-[11px] text-[#867761] italic space-y-0.5">
                <div>✅ Idarah Syu'biyyah JATMAN Kota Bekasi</div>
                <div>✅ Lajnah Turotsil Mursyidin Syaikhona Muhammad Kholil Bangkalan</div>
              </div>
            </div>

            <button
              onClick={() => setIsInfoModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#00897b] text-white font-bold text-xs hover:bg-[#00796b] active:scale-98 transition-transform"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
