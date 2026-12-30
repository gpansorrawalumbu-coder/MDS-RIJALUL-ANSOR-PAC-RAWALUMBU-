import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  Calendar,
  Clock,
  MapPin,
  User,
  Share2,
  CheckCircle2,
  ExternalLink,
  Plus,
  Trash2,
  Image as ImageIcon,
  Video as VideoIcon,
  Download,
  Instagram,
  Youtube,
  Facebook,
  Music2,
  MessageCircle,
  Sparkles,
  X,
  Maximize2,
} from 'lucide-react';
import { JadwalItem } from '../types';
import { AddJadwalModal } from './AddJadwalModal';
import {
  getAllJadwalFromStorage,
  saveJadwalToStorage,
  deleteJadwalFromStorage,
} from '../utils/jadwalStorage';
import {
  shareJadwalToWhatsAppWithMedia,
  generateJadwalBroadcastText,
  dataUrlToFile,
} from '../utils/shareUtils';

interface JadwalMdsViewProps {
  onBack: () => void;
}

export const JadwalMdsView: React.FC<JadwalMdsViewProps> = ({ onBack }) => {
  const [jadwalList, setJadwalList] = useState<JadwalItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedPreviewImage, setSelectedPreviewImage] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [sharingWaId, setSharingWaId] = useState<string | null>(null);
  const [desktopWaGuideItem, setDesktopWaGuideItem] = useState<JadwalItem | null>(null);

  const categories = ['Semua', 'Rutinan', 'Kajian', 'PHBI', 'Ranting'];

  // Load schedules from persistent storage
  const loadJadwal = async () => {
    setIsLoading(true);
    try {
      const items = await getAllJadwalFromStorage();
      setJadwalList(items);
    } catch (err) {
      console.error('Failed to load jadwal:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadJadwal();
  }, []);

  const handleSaveNewJadwal = async (newItem: JadwalItem) => {
    await saveJadwalToStorage(newItem);
    setJadwalList((prev) => [newItem, ...prev.filter((i) => i.id !== newItem.id)]);
    showToast('Jadwal baru berhasil disimpan!');
  };

  const handleDeleteJadwal = async (id: string) => {
    await deleteJadwalFromStorage(id);
    setJadwalList((prev) => prev.filter((i) => i.id !== id));
    setDeleteConfirmId(null);
    showToast('Jadwal berhasil dihapus.');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Format WhatsApp broadcast text
  const generateWaText = (item: JadwalItem) => {
    return (
      `*MAJELIS DZIKIR DAN SHOLAWAT RIJALUL ANSOR*\n` +
      `*PAC GP ANSOR KECAMATAN RAWALUMBU*\n` +
      `═════════════════════════\n` +
      `📢 *UNDANGAN KEGIATAN & JADWAL MAJELIS*\n\n` +
      `📌 *Tema/Kegiatan:* ${item.title}\n` +
      `🏷️ *Kategori:* ${item.category}\n` +
      `🗓️ *Hari / Tanggal:* ${item.date}\n` +
      `⏰ *Waktu:* ${item.time}\n` +
      `🕌 *Tempat:* ${item.location}\n` +
      `📍 *Alamat:* ${item.address}\n` +
      `👤 *Khodim / Penceramah:* ${item.khodim}\n` +
      (item.notes ? `📝 *Catatan / Agenda:* ${item.notes}\n` : '') +
      `═════════════════════════\n` +
      `📲 *Akun Resmi Media Sosial PAC GP Ansor Rawalumbu (@gpansor.rawalumbu):*\n` +
      `• Instagram: https://instagram.com/gpansor.rawalumbu\n` +
      `• YouTube: https://youtube.com/@gpansor.rawalumbu\n` +
      `• Facebook: https://facebook.com/gpansor.rawalumbu\n` +
      `• TikTok: https://tiktok.com/@gpansor.rawalumbu\n\n` +
      `_Mari hadiri dan syiarkan bersama untuk menghidupkan tradisi amaliyah Ahlussunnah Wal Jama'ah An-Nahdliyyah._\n\n` +
      `#MDSRijalulAnsor #PACGPAnsorRawalumbu #RawalumbuBerdzikir #GPAnsorRawalumbu`
    );
  };

  // Handle Share to WhatsApp (Including original uploaded photo/video)
  const handleShareWa = async (item: JadwalItem) => {
    setSharingWaId(item.id);
    try {
      const result = await shareJadwalToWhatsAppWithMedia(item);
      if (result.method === 'fallback') {
        setDesktopWaGuideItem(item);
      }
      showToast(result.message);
    } catch (err: any) {
      console.error('Error sharing to WhatsApp:', err);
      showToast('Terjadi kendala saat membuka WhatsApp.');
    } finally {
      setSharingWaId(null);
    }
  };

  // Handle Share to Instagram & Social Media PAC Rawalumbu
  const handleShareInstagram = async (item: JadwalItem) => {
    const text = generateJadwalBroadcastText(item);

    // If media exists, also try sharing with file
    if (item.media && item.media.url) {
      try {
        const file = await dataUrlToFile(
          item.media.url,
          item.media.name || `pamflet-${item.id}.${item.media.type === 'video' ? 'mp4' : 'jpg'}`
        );
        if (
          navigator.canShare &&
          typeof navigator.canShare === 'function' &&
          navigator.canShare({ files: [file] })
        ) {
          await navigator.share({
            files: [file],
            title: item.title,
            text: text,
          });
          showToast('Foto pamflet & teks jadwal berhasil dibagikan!');
          return;
        }
      } catch (err: any) {
        if (err.name === 'AbortError') return;
      }
    }

    // Copy caption text to clipboard
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 3000);
    } catch {
      // ignore
    }

    // Try Web Share API on mobile if supported
    if (navigator.share && typeof navigator.canShare === 'function') {
      try {
        await navigator.share({
          title: item.title,
          text: text,
          url: 'https://instagram.com/gpansor.rawalumbu',
        });
        showToast('Teks jadwal berhasil dibagikan!');
        return;
      } catch {
        // Fallback to opening IG link
      }
    }

    // Show feedback toast and open Instagram
    showToast('Teks caption tersalin! Membuka Instagram @gpansor.rawalumbu...');
    window.open('https://www.instagram.com/gpansor.rawalumbu/', '_blank');
  };

  // Handle Download Media
  const handleDownloadMedia = (mediaUrl: string, fileName?: string) => {
    const a = document.createElement('a');
    a.href = mediaUrl;
    a.download = fileName || 'media-jadwal-mds-rawalumbu';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('Media berhasil diunduh ke perangkat.');
  };

  const openGoogleMaps = (location: string, address: string) => {
    const query = encodeURIComponent(`${location}, ${address}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const filteredJadwal = jadwalList.filter((item) => {
    if (activeCategory === 'Semua') return true;
    return item.category === activeCategory;
  });

  return (
    <div className="w-full min-h-full bg-stone-50 pb-[calc(6.5rem+env(safe-area-inset-bottom))] text-slate-800 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-[max(1rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-50 bg-stone-900/95 text-white text-xs px-4 py-2.5 rounded-full shadow-xl border border-stone-700 flex items-center gap-2 animate-fadeIn pointer-events-none">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#09532e] text-white shadow-md px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-white/10 active:bg-white/20 text-xs font-semibold transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Beranda</span>
        </button>

        <h1 className="text-sm sm:text-base font-bold font-display uppercase tracking-wide">
          JADWAL MDS
        </h1>

        {/* Action button to Add Schedule */}
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-1 py-1.5 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 active:scale-95 text-stone-900 text-xs font-bold shadow-xs transition-all"
        >
          <Plus className="w-3.5 h-3.5 stroke-[3]" />
          <span>Tambah</span>
        </button>
      </header>

      {/* Intro Banner */}
      <div className="p-4 bg-gradient-to-br from-[#09532e] via-[#074726] to-[#042d18] text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Agenda Majelis Dzikir & Sholawat</span>
            </span>
            <span className="text-[10px] text-emerald-200 font-mono font-semibold">
              @gpansor.rawalumbu
            </span>
          </div>

          <h2 className="text-base sm:text-lg font-bold font-display mt-0.5">
            PAC GP Ansor Rawalumbu
          </h2>
          <p className="text-xs text-emerald-100/90 mt-1 leading-relaxed">
            Daftar kegiatan majelis dzikir & sholawat. Tambahkan pamflet atau video dari galeri HP dan publikasikan ke grup WhatsApp serta media sosial resmi (@gpansor.rawalumbu).
          </p>

          {/* Official Social Media Chips */}
          <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-medium text-emerald-200/90 mr-0.5">Medsos:</span>
            <a
              id="jadwal-link-ig"
              href="https://www.instagram.com/gpansor.rawalumbu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-[10px] text-white font-medium transition-colors"
            >
              <Instagram className="w-3 h-3 text-rose-300" />
              <span>Instagram</span>
            </a>

            <a
              id="jadwal-link-yt"
              href="https://www.youtube.com/@gpansor.rawalumbu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-[10px] text-white font-medium transition-colors"
            >
              <Youtube className="w-3 h-3 text-red-400" />
              <span>YouTube</span>
            </a>

            <a
              id="jadwal-link-fb"
              href="https://www.facebook.com/gpansor.rawalumbu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-[10px] text-white font-medium transition-colors"
            >
              <Facebook className="w-3 h-3 text-blue-300" />
              <span>Facebook</span>
            </a>

            <a
              id="jadwal-link-tt"
              href="https://www.tiktok.com/@gpansor.rawalumbu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-[10px] text-white font-medium transition-colors"
            >
              <Music2 className="w-3 h-3 text-stone-200" />
              <span>TikTok</span>
            </a>
          </div>
        </div>
      </div>

      {/* Filter Category Chips */}
      <div className="px-4 py-2.5 bg-white border-b border-stone-200 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar horizontal-scroll-smooth touch-pan-x">
        <div className="flex items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-[#09532e] text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <span className="text-[11px] font-semibold text-stone-500 shrink-0">
          {filteredJadwal.length} Jadwal
        </span>
      </div>

      {/* Main Schedule Content */}
      <div className="p-4 max-w-3xl mx-auto space-y-4">
        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center text-stone-500 gap-3">
            <div className="w-7 h-7 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-medium">Memuat jadwal kegiatan...</span>
          </div>
        ) : filteredJadwal.length === 0 ? (
          /* EMPTY STATE */
          <div className="my-6 p-6 sm:p-8 rounded-2xl bg-white border-2 border-dashed border-stone-200 text-center space-y-4 shadow-xs">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shadow-inner">
              <Calendar className="w-8 h-8" />
            </div>

            <div className="max-w-md mx-auto space-y-1.5">
              <h3 className="text-base font-bold text-stone-800 font-display">
                Belum Ada Jadwal Kegiatan MDS
              </h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                {activeCategory === 'Semua'
                  ? 'Daftar jadwal kegiatan MDS Rijalul Ansor saat ini masih kosong. Klik tombol di bawah untuk menambahkan jadwal baru lengkap dengan foto pamflet atau video dari galeri HP Anda, lalu publikasikan langsung via WhatsApp dan Instagram resmi @gpansor.rawalumbu.'
                  : `Belum ada jadwal untuk kategori "${activeCategory}".`}
              </p>
            </div>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#09532e] to-[#0d6e3e] text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-950/20 active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Tambah Jadwal MDS Sekarang</span>
            </button>
          </div>
        ) : (
          /* SCHEDULE CARDS */
          filteredJadwal.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-gradient-to-b from-[#ffffff] via-[#fdfcf8] to-[#f6f0e3] border border-[#ded4c3] shadow-[0_5px_0_0_#cfbea0,0_8px_16px_rgba(80,60,30,0.08),inset_0_1px_0_0_rgba(255,255,255,0.95)] overflow-hidden relative transition-all"
            >
              {/* Status Strip */}
              {item.isUpcoming && (
                <div className="absolute top-0 right-0 z-10">
                  <span className="text-[9px] font-bold px-3 py-1 bg-amber-400 text-stone-900 rounded-bl-xl uppercase tracking-wider shadow-xs border-b border-l border-amber-500/50">
                    Segera Hadir
                  </span>
                </div>
              )}

              {/* MEDIA SECTION (Image or Video) */}
              {item.media && (
                <div className="relative bg-stone-900 border-b border-stone-200">
                  {item.media.type === 'image' ? (
                    <div className="relative max-h-72 w-full overflow-hidden flex items-center justify-center bg-stone-950/90 group">
                      <img
                        src={item.media.url}
                        alt={`Poster ${item.title}`}
                        className="max-h-72 w-auto object-contain transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />

                      {/* Image overlay buttons */}
                      <div className="absolute bottom-2 right-2 flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setSelectedPreviewImage(item.media!.url)}
                          className="p-1.5 rounded-lg bg-black/60 hover:bg-black/80 text-white text-[10px] font-medium flex items-center gap-1 backdrop-blur-xs transition-colors"
                          title="Perbesar gambar"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Perbesar</span>
                        </button>
                        <button
                          onClick={() => handleDownloadMedia(item.media!.url, `pamflet-${item.id}.jpg`)}
                          className="p-1.5 rounded-lg bg-black/60 hover:bg-black/80 text-white text-[10px] font-medium flex items-center gap-1 backdrop-blur-xs transition-colors"
                          title="Unduh ke galeri"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Unduh</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full bg-black">
                      <video
                        src={item.media.url}
                        controls
                        playsInline
                        className="w-full max-h-72 object-contain"
                      />
                      <div className="p-1.5 bg-black/80 flex items-center justify-between text-[11px] text-stone-300 px-3">
                        <span className="flex items-center gap-1 text-amber-300">
                          <VideoIcon className="w-3.5 h-3.5" />
                          <span>Video Dokumentasi / Teaser Kegiatan</span>
                        </span>
                        <button
                          onClick={() => handleDownloadMedia(item.media!.url, `video-${item.id}.mp4`)}
                          className="text-white hover:text-amber-300 flex items-center gap-1 transition-colors"
                        >
                          <Download className="w-3 h-3" />
                          <span>Unduh Video</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* CARD DETAILS */}
              <div className="p-4 space-y-3">
                {/* Category Badge & Actions */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 uppercase">
                      {item.category}
                    </span>
                    {item.media && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-800 font-semibold border border-amber-200 flex items-center gap-1">
                        {item.media.type === 'image' ? (
                          <ImageIcon className="w-3 h-3" />
                        ) : (
                          <VideoIcon className="w-3 h-3" />
                        )}
                        <span>{item.media.type === 'image' ? 'Foto Pamflet' : 'Video'}</span>
                      </span>
                    )}
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={() => setDeleteConfirmId(item.id)}
                    className="p-1 rounded-md text-stone-400 hover:text-red-600 hover:bg-red-50 active:bg-red-100 transition-colors"
                    title="Hapus jadwal"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-[#094c2a] leading-snug font-display">
                  {item.title}
                </h3>

                {/* Meta Information */}
                <div className="space-y-2 text-xs text-stone-600 pt-1">
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span className="font-semibold text-stone-800">{item.date}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{item.time}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-stone-800">{item.location}</p>
                      <p className="text-[11px] text-stone-500 leading-snug mt-0.5">
                        {item.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <User className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      Khodim / Penceramah: <strong className="text-stone-800">{item.khodim}</strong>
                    </span>
                  </div>
                </div>

                {/* Notes */}
                {item.notes && (
                  <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/80 text-[11px] text-stone-600 leading-relaxed">
                    <strong>Catatan / Agenda:</strong> {item.notes}
                  </div>
                )}

                {/* PUBLISH & SOCIAL MEDIA ACTIONS */}
                <div className="pt-3 border-t border-stone-200/90 space-y-2">
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider flex items-center justify-between">
                    <span>Aksi & Publikasi Resmi</span>
                    <span className="text-emerald-700">@gpansor.rawalumbu</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {/* WhatsApp Publish Button (With Original Media) */}
                    <button
                      onClick={() => handleShareWa(item)}
                      disabled={sharingWaId === item.id}
                      className="py-2 px-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-75"
                    >
                      {sharingWaId === item.id ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span className="text-[11px]">Menyiapkan Foto...</span>
                        </>
                      ) : (
                        <>
                          <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                          <span className="truncate">
                            {item.media ? 'Kirim WA + Foto Asli' : 'Kirim ke WA'}
                          </span>
                        </>
                      )}
                    </button>

                    {/* Instagram Official Publish Button */}
                    <button
                      onClick={() => handleShareInstagram(item)}
                      className="py-2 px-3 rounded-xl bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-90 active:scale-95 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      {copiedId === item.id ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-white" />
                          <span>Teks Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Instagram className="w-4 h-4" />
                          <span>Publikasi IG</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 pt-0.5">
                    {/* Google Maps Button */}
                    <button
                      onClick={() => openGoogleMaps(item.location, item.address)}
                      className="flex-1 py-1.5 px-2.5 rounded-xl border border-emerald-600/30 text-[#09532e] text-[11px] font-semibold hover:bg-emerald-50 active:bg-emerald-100 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Peta Lokasi</span>
                    </button>

                    {/* Copy Text Only */}
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generateWaText(item));
                        setCopiedId(item.id);
                        showToast('Teks jadwal berhasil disalin ke clipboard!');
                        setTimeout(() => setCopiedId(null), 2500);
                      }}
                      className="flex-1 py-1.5 px-2.5 rounded-xl border border-stone-300 text-stone-700 text-[11px] font-semibold hover:bg-stone-100 active:bg-stone-200 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Salin Teks</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Add Schedule Action Button (FAB) */}
      <button
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-[calc(5.65rem+env(safe-area-inset-bottom))] right-4 z-40 p-3.5 rounded-full bg-gradient-to-tr from-[#09532e] via-[#0d6e3e] to-emerald-500 text-white shadow-xl shadow-emerald-950/40 active:scale-90 transition-transform flex items-center justify-center border-2 border-amber-300/60"
        title="Tambah Jadwal MDS"
        aria-label="Tambah Jadwal MDS"
      >
        <Plus className="w-6 h-6 stroke-[3]" />
      </button>

      {/* Add Jadwal Modal */}
      <AddJadwalModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveNewJadwal}
      />

      {/* Image Preview Modal */}
      {selectedPreviewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-3 animate-fadeIn"
          onClick={() => setSelectedPreviewImage(null)}
        >
          <div className="w-full max-w-2xl flex items-center justify-between text-white p-2">
            <span className="text-xs font-semibold">Pamflet Kegiatan MDS</span>
            <button
              onClick={() => setSelectedPreviewImage(null)}
              className="p-1 rounded-full hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <img
            src={selectedPreviewImage}
            alt="Perbesar Pamflet"
            className="max-h-[85vh] max-w-full object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="w-full max-w-sm bg-white rounded-2xl p-5 shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-800">Hapus Jadwal Kegiatan?</h3>
              <p className="text-xs text-stone-500 mt-1">
                Jadwal kegiatan ini akan dihapus dari daftar aplikasi. Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="py-2 px-3 rounded-xl border border-stone-300 text-stone-700 font-semibold text-xs hover:bg-stone-100"
              >
                Batal
              </button>
              <button
                onClick={() => handleDeleteJadwal(deleteConfirmId)}
                className="py-2 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Desktop WhatsApp Media Guide Modal (when opened on browser without native share) */}
      {desktopWaGuideItem && desktopWaGuideItem.media && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-2xl p-5 shadow-2xl space-y-4 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#09532e] mx-auto flex items-center justify-center">
              <MessageCircle className="w-8 h-8 fill-emerald-600 text-white" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-stone-800 font-display">
                Foto Asli Berhasil Diunduh!
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Berkas <strong>{desktopWaGuideItem.media.name || 'foto-pamflet.jpg'}</strong> telah tersimpan di perangkat Anda.
              </p>
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-left text-xs text-stone-700 space-y-1.5 mt-2">
                <p className="font-bold text-emerald-800">Cara mengirim ke WhatsApp Web:</p>
                <ol className="list-decimal list-inside space-y-1 text-[11px] text-stone-600">
                  <li>Buka jendela chat WhatsApp yang telah terbuka.</li>
                  <li>Tekan tombol <strong>Ctrl + V</strong> (Paste) atau klik ikon <strong>+ / Lampiran</strong> di WhatsApp lalu pilih foto yang baru diunduh.</li>
                  <li>Teks undangan kegiatan sudah otomatis tersalin dan siap dikirim bersama fotonya!</li>
                </ol>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setDesktopWaGuideItem(null)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#09532e] hover:bg-[#074726] text-white font-bold text-xs shadow-md shadow-emerald-950/20 active:scale-95 transition-all"
              >
                Mengerti & Lanjutkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
