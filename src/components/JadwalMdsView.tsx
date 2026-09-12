import React, { useState } from 'react';
import { ChevronLeft, Calendar, Clock, MapPin, User, Share2, CheckCircle2, ExternalLink } from 'lucide-react';
import { JADWAL_MDS_DATA } from '../data/appData';
import { JadwalItem } from '../types';

interface JadwalMdsViewProps {
  onBack: () => void;
}

export const JadwalMdsView: React.FC<JadwalMdsViewProps> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['Semua', 'Rutinan', 'Kajian', 'PHBI', 'Ranting'];

  const filteredJadwal = JADWAL_MDS_DATA.filter((item) => {
    if (activeCategory === 'Semua') return true;
    return item.category === activeCategory;
  });

  const handleShareJadwal = (item: JadwalItem) => {
    const text = `*JADWAL MDS RIJALUL ANSOR PAC RAWALUMBU*\n\n📌 *${item.title}*\n🗓️ *Hari/Tgl:* ${item.date}\n⏰ *Waktu:* ${item.time}\n🕌 *Lokasi:* ${item.location}\n📍 *Alamat:* ${item.address}\n👤 *Khodim:* ${item.khodim}\n📝 *Catatan:* ${item.notes || '-'}\n\n_Mari ajak keluarga dan sahabat meramaikan majelis dzikir & sholawat._\n#MDSRijalulAnsor #PACRawalumbu`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const openGoogleMaps = (location: string, address: string) => {
    const query = encodeURIComponent(`${location}, ${address}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <div className="w-full min-h-screen bg-stone-50 pb-28 text-slate-800">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#09532e] text-white shadow-md px-4 py-3.5 flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-white/10 active:bg-white/20 text-xs font-semibold"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Beranda</span>
        </button>
        <h1 className="text-base font-bold font-display uppercase tracking-wide">
          JADWAL MDS
        </h1>
        <div className="w-16" />
      </header>

      {/* Intro Banner */}
      <div className="p-4 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 text-white">
        <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
          Agenda Kegiatan & Majelis Rutin
        </span>
        <h2 className="text-lg font-bold font-display mt-0.5">
          PAC GP Ansor Rawalumbu
        </h2>
        <p className="text-xs text-emerald-100/90 mt-1 leading-relaxed">
          Ikuti majelis dzikir dan sholawat keliling se-Kecamatan Rawalumbu (Bojong Rawalumbu, Sepanjang Jaya, Bojong Menteng, Pengasinan).
        </p>
      </div>

      {/* Filter Category Chips (Scrollable Kanan & Kiri) */}
      <div className="px-4 py-3 bg-white border-b border-stone-200 flex gap-2 overflow-x-auto no-scrollbar horizontal-scroll-smooth touch-pan-x">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? 'bg-[#09532e] text-white shadow-xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Schedule List with 3D Card Styling */}
      <div className="p-4 space-y-4">
        {filteredJadwal.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl bg-gradient-to-b from-[#ffffff] via-[#fdfcf8] to-[#f6f0e3] border border-[#ded4c3] shadow-[0_5px_0_0_#cfbea0,0_8px_16px_rgba(80,60,30,0.1),inset_0_1px_0_0_rgba(255,255,255,0.95)] space-y-3 relative overflow-hidden"
          >
            {/* Status Strip */}
            {item.isUpcoming && (
              <div className="absolute top-0 right-0">
                <span className="text-[9px] font-bold px-3 py-1 bg-amber-400 text-stone-900 rounded-bl-xl uppercase tracking-wider shadow-xs border-b border-l border-amber-500/50">
                  Segera Hadir
                </span>
              </div>
            )}

            {/* Category badge */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 uppercase">
                {item.category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-base font-bold text-[#094c2a] leading-snug font-display pr-12">
              {item.title}
            </h3>

            {/* Meta Grid */}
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
                <span>Khodim: <strong className="text-stone-800">{item.khodim}</strong></span>
              </div>
            </div>

            {/* Notes */}
            {item.notes && (
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/80 text-[11px] text-stone-600 leading-relaxed">
                <strong>Agenda:</strong> {item.notes}
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
              <button
                onClick={() => openGoogleMaps(item.location, item.address)}
                className="flex-1 py-1.5 px-2.5 rounded-xl border border-emerald-600/30 text-[#09532e] text-xs font-semibold hover:bg-emerald-50 active:bg-emerald-100 transition-colors flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Buka Peta</span>
              </button>

              <button
                onClick={() => handleShareJadwal(item)}
                className="flex-1 py-1.5 px-2.5 rounded-xl bg-[#09532e] text-white text-xs font-semibold hover:bg-[#074726] active:scale-95 transition-all flex items-center justify-center gap-1.5 shadow-xs"
              >
                {copiedId === item.id ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Salin Jadwal</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
