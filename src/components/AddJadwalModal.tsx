import React, { useState, useRef } from 'react';
import {
  X,
  Upload,
  Image as ImageIcon,
  Video as VideoIcon,
  Calendar,
  Clock,
  MapPin,
  User,
  FileText,
  Trash2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { JadwalItem, JadwalMedia } from '../types';

interface AddJadwalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newItem: JadwalItem) => void;
}

export const AddJadwalModal: React.FC<AddJadwalModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Rutinan' | 'Kajian' | 'PHBI' | 'Ranting'>('Rutinan');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19.30 WIB (Ba\'da Isya) s.d Selesai');
  const [location, setLocation] = useState('');
  const [address, setAddress] = useState('Kecamatan Rawalumbu, Kota Bekasi');
  const [khodim, setKhodim] = useState('');
  const [notes, setNotes] = useState('');
  const [isUpcoming, setIsUpcoming] = useState(true);

  // Media state
  const [media, setMedia] = useState<JadwalMedia | null>(null);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [mediaError, setMediaError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setMediaError(null);
    setMediaLoading(true);

    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');

    if (!isVideo && !isImage) {
      setMediaError('Harap pilih file gambar (JPG/PNG/WEBP) atau video (MP4/MOV).');
      setMediaLoading(false);
      return;
    }

    // Check size limit: max 40MB for video, 15MB for image
    const maxSize = isVideo ? 40 * 1024 * 1024 : 15 * 1024 * 1024;
    if (file.size > maxSize) {
      setMediaError(
        `Ukuran file terlalu besar (${(file.size / (1024 * 1024)).toFixed(1)}MB). Maksimal ${
          isVideo ? '40MB untuk video' : '15MB untuk foto'
        }.`
      );
      setMediaLoading(false);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setMedia({
        type: isVideo ? 'video' : 'image',
        url: reader.result as string,
        name: file.name,
        size: file.size,
      });
      setMediaLoading(false);
    };

    reader.onerror = () => {
      setMediaError('Gagal membaca file dari galeri.');
      setMediaLoading(false);
    };

    reader.readAsDataURL(file);
  };

  const handleRemoveMedia = () => {
    setMedia(null);
    setMediaError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date.trim() || !location.trim()) {
      alert('Mohon lengkapi Judul Kegiatan, Tanggal, dan Lokasi!');
      return;
    }

    const newItem: JadwalItem = {
      id: 'jadwal-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      title: title.trim(),
      category,
      date: date.trim(),
      time: time.trim() || '19.30 WIB s.d Selesai',
      location: location.trim(),
      address: address.trim() || 'Kecamatan Rawalumbu, Kota Bekasi',
      khodim: khodim.trim() || 'Keluarga Besar MDS Rijalul Ansor PAC Rawalumbu',
      notes: notes.trim() || undefined,
      isUpcoming,
      media: media || undefined,
      createdAt: Date.now(),
    };

    onSave(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-[#09532e] to-[#0d6e3e] text-white flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <h2 className="text-sm sm:text-base font-bold font-display uppercase tracking-wide">
              Tambah Jadwal Kegiatan MDS
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/20 active:bg-white/30 text-white/90 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 overflow-y-auto space-y-4 text-stone-800 text-xs sm:text-sm">
          {/* Judul Kegiatan */}
          <div>
            <label className="block font-bold text-stone-700 mb-1">
              Nama / Judul Kegiatan <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Rutinan Dzikir & Sholawat Ranting Bojong Rawalumbu"
              className="w-full px-3 py-2.5 rounded-xl border border-stone-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden bg-stone-50/50"
            />
          </div>

          {/* Kategori */}
          <div>
            <label className="block font-bold text-stone-700 mb-1">Kategori Kegiatan</label>
            <div className="grid grid-cols-4 gap-1.5">
              {(['Rutinan', 'Kajian', 'PHBI', 'Ranting'] as const).map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all ${
                    category === cat
                      ? 'bg-[#09532e] text-white border-[#09532e] shadow-xs'
                      : 'bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Media Upload from Gallery (Foto & Video) */}
          <div className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <label className="block font-bold text-emerald-950 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-emerald-700" />
                <span>Foto Pamflet / Video dari Galeri HP</span>
              </label>
              <span className="text-[10px] text-emerald-700 font-medium">Opsional</span>
            </div>

            <p className="text-[11px] text-stone-500 leading-snug">
              Pilih gambar pamflet/poster atau video teaser kegiatan langsung dari galeri HP Anda untuk dipublikasikan.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {!media ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={mediaLoading}
                className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-emerald-400/80 bg-white hover:bg-emerald-50/60 active:bg-emerald-100 transition-colors flex flex-col items-center justify-center gap-1.5 text-emerald-800 font-semibold cursor-pointer shadow-xs"
              >
                {mediaLoading ? (
                  <div className="flex items-center gap-2 text-xs text-emerald-700">
                    <div className="w-4 h-4 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                    <span>Memuat media dari galeri...</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <Upload className="w-4 h-4 text-emerald-600" />
                      <span className="text-xs">Buka Galeri HP (Foto / Video)</span>
                    </div>
                    <span className="text-[10px] text-stone-400 font-normal">
                      Mendukung Foto Pamflet (JPG/PNG) & Video Singkat (MP4/MOV)
                    </span>
                  </>
                )}
              </button>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-emerald-300 bg-white p-2">
                {media.type === 'image' ? (
                  <div className="relative max-h-56 overflow-hidden rounded-lg bg-stone-100 flex items-center justify-center">
                    <img
                      src={media.url}
                      alt="Preview Poster"
                      className="max-h-56 w-auto object-contain rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="relative rounded-lg overflow-hidden bg-black flex items-center justify-center">
                    <video
                      src={media.url}
                      controls
                      className="max-h-56 w-full rounded-lg"
                    />
                  </div>
                )}

                <div className="mt-2 flex items-center justify-between text-xs px-1">
                  <div className="flex items-center gap-1.5 text-stone-600 font-medium truncate max-w-[200px]">
                    {media.type === 'image' ? (
                      <ImageIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    ) : (
                      <VideoIcon className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    )}
                    <span className="truncate">{media.name || 'Media terlampir'}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-[11px] font-semibold text-emerald-700 hover:underline"
                    >
                      Ganti
                    </button>
                    <button
                      type="button"
                      onClick={handleRemoveMedia}
                      className="p-1 rounded-md text-red-600 hover:bg-red-50 transition-colors"
                      title="Hapus media"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {mediaError && (
              <div className="flex items-center gap-1.5 text-red-600 text-[11px] pt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{mediaError}</span>
              </div>
            )}
          </div>

          {/* Tanggal & Waktu */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-stone-700 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                <span>Hari & Tanggal <span className="text-red-500">*</span></span>
              </label>
              <input
                type="text"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="Contoh: Kamis Malam Jumat, 17 Sept 2026"
                className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden bg-stone-50/50"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-emerald-700" />
                <span>Waktu / Pukul</span>
              </label>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="Contoh: 19.30 WIB s.d Selesai"
                className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden bg-stone-50/50"
              />
            </div>
          </div>

          {/* Lokasi & Alamat */}
          <div>
            <label className="block font-bold text-stone-700 mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              <span>Lokasi / Masjid / Musholla / Rumah <span className="text-red-500">*</span></span>
            </label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Contoh: Masjid Jami' Al-Ikhlas"
              className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden bg-stone-50/50"
            />
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Alamat Lengkap</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Contoh: Jl. Raya Narogong, Bojong Rawalumbu, Kota Bekasi"
              className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden bg-stone-50/50"
            />
          </div>

          {/* Khodim / Penceramah */}
          <div>
            <label className="block font-bold text-stone-700 mb-1 flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-emerald-700" />
              <span>Khodim / Penceramah / Pembaca Wirid</span>
            </label>
            <input
              type="text"
              value={khodim}
              onChange={(e) => setKhodim(e.target.value)}
              placeholder="Contoh: Ust. M. Ridwan, S.Pd.I / Kyai Ahmad Fauzi"
              className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden bg-stone-50/50"
            />
          </div>

          {/* Catatan / Agenda */}
          <div>
            <label className="block font-bold text-stone-700 mb-1 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-emerald-700" />
              <span>Catatan / Agenda Acara</span>
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Pembacaan Ratib Al-Haddad, Istighotsah & Tahlil, dilanjutkan ramah tamah."
              className="w-full px-3 py-2 rounded-xl border border-stone-300 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-hidden bg-stone-50/50 text-xs"
            />
          </div>

          {/* Upcoming check */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="isUpcomingCheck"
              checked={isUpcoming}
              onChange={(e) => setIsUpcoming(e.target.checked)}
              className="w-4 h-4 rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
            />
            <label htmlFor="isUpcomingCheck" className="text-xs text-stone-700 font-medium">
              Tandai sebagai kegiatan yang akan segera hadir (badge "Segera Hadir")
            </label>
          </div>

          {/* Modal Footer Buttons */}
          <div className="pt-3 border-t border-stone-200 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-stone-300 text-stone-600 hover:bg-stone-100 font-semibold text-xs transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#09532e] to-[#0c6b3c] text-white font-bold text-xs shadow-md shadow-emerald-950/20 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Simpan Jadwal Kegiatan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
