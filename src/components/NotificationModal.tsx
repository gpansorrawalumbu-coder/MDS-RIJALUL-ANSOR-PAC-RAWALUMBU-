import React from 'react';
import { X, Bell, Calendar, Sparkles, CheckCheck } from 'lucide-react';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToJadwal: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  onNavigateToJadwal,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-4 bg-gradient-to-r from-[#09532e] to-[#0c6b3c] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-300" />
            <h2 className="text-sm font-bold font-display">Pemberitahuan & Wara-Wara</h2>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto no-scrollbar">
          {/* Notification 1 */}
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-600 text-white font-bold uppercase">
                Pengumuman Rutinan
              </span>
              <span className="text-[10px] text-stone-400">Terbaru</span>
            </div>
            <h3 className="text-xs font-bold text-[#094c2a]">
              Rutinan MDS Rijalul Ansor PAC Rawalumbu
            </h3>
            <p className="text-[11px] text-stone-600 leading-relaxed">
              Dzikir Ratib Al-Haddad & Kajian Kitab Fathul Qorib akan dilaksanakan pada Kamis Malam Jumat di Masjid Jami' Al-Ikhlas Bojong Rawalumbu.
            </p>
            <button
              onClick={() => {
                onClose();
                onNavigateToJadwal();
              }}
              className="text-xs font-bold text-emerald-700 flex items-center gap-1 hover:underline pt-1"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Lihat Detail Agenda</span>
            </button>
          </div>

          {/* Notification 2 */}
          <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500 text-white font-bold uppercase">
                Peringatan PHBI
              </span>
              <span className="text-[10px] text-stone-400">Pekan Depan</span>
            </div>
            <h3 className="text-xs font-bold text-stone-800">
              Gema 10.000 Sholawat Rijalul Ansor
            </h3>
            <p className="text-[11px] text-stone-600 leading-relaxed">
              Persiapan peringatan Maulid Nabi Muhammad SAW bersama Pimpinan Ranting Bojong Rawalumbu, Sepanjang Jaya, Bojong Menteng, dan Pengasinan.
            </p>
          </div>

          {/* Notification 3 */}
          <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
            <div className="flex items-center gap-1.5 text-[#09532e] text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Aplikasi Offline Ready</span>
            </div>
            <p className="text-[11px] text-stone-600 leading-relaxed">
              Seluruh teks bacaan sholawat, surat Yasin, dan kitab dapat diakses kapan pun tanpa memerlukan koneksi internet.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-stone-50 border-t border-stone-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#09532e] text-white text-xs font-bold shadow-xs hover:bg-[#074726] transition-colors flex items-center gap-1.5"
          >
            <CheckCheck className="w-4 h-4" />
            <span>Tutup</span>
          </button>
        </div>
      </div>
    </div>
  );
};
