import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { JadwalItem } from '../types';

/**
 * Converts a data URL (base64) to a standard HTML5 File object
 */
export async function dataUrlToFile(dataUrl: string, filename: string): Promise<File> {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  const mimeType = blob.type || (dataUrl.includes('image/') ? 'image/jpeg' : 'video/mp4');
  return new File([blob], filename, { type: mimeType });
}

/**
 * Converts a data URL (base64) to a standard HTML5 Blob
 */
export async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return await res.blob();
}

/**
 * Copies an image Blob to system clipboard (supported on modern browsers for PNG/JPEG)
 */
export async function copyImageToClipboard(blob: Blob): Promise<boolean> {
  try {
    if (!navigator.clipboard || !window.ClipboardItem) return false;
    // ClipboardItem standard expects image/png or image/jpeg in some browsers
    const type = blob.type.startsWith('image/') ? blob.type : 'image/png';
    await navigator.clipboard.write([
      new ClipboardItem({
        [type]: blob,
      }),
    ]);
    return true;
  } catch {
    return false;
  }
}

/**
 * Generates the official formatted text broadcast for WhatsApp & Instagram
 */
export function generateJadwalBroadcastText(item: JadwalItem): string {
  return (
    `*MAJELIS DZIKIR DAN SHOLAWAT RIJALUL ANSOR*\n` +
    `*PAC GP ANSOR KECAMATAN RAWALUMBU*\n` +
    `═════════════════════════\n` +
    `📢 *UNDANGAN KEGIATAN & JADWAL MAJELIS*\n\n` +
    `📌 *Tema / Kegiatan:* ${item.title}\n` +
    `🏷️ *Kategori:* ${item.category}\n` +
    `🗓️ *Hari / Tanggal:* ${item.date}\n` +
    `⏰ *Waktu:* ${item.time}\n` +
    `🕌 *Tempat:* ${item.location}\n` +
    `📍 *Alamat:* ${item.address}\n` +
    `👤 *Khodim / Penceramah:* ${item.khodim}\n` +
    (item.notes ? `📝 *Catatan / Susunan Acara:* ${item.notes}\n` : '') +
    `═════════════════════════\n` +
    `📲 *Akun Resmi Media Sosial PAC GP Ansor Rawalumbu (@gpansor.rawalumbu):*\n` +
    `• Instagram: https://instagram.com/gpansor.rawalumbu\n` +
    `• YouTube: https://youtube.com/@gpansor.rawalumbu\n` +
    `• Facebook: https://facebook.com/gpansor.rawalumbu\n` +
    `• TikTok: https://tiktok.com/@gpansor.rawalumbu\n\n` +
    `_Mari hadir dan syiarkan bersama untuk menghidupkan tradisi amaliyah Ahlussunnah Wal Jama'ah An-Nahdliyyah._\n\n` +
    `#MDSRijalulAnsor #PACGPAnsorRawalumbu #RawalumbuBerdzikir #GPAnsorRawalumbu`
  );
}

export interface ShareResult {
  success: boolean;
  method: 'native-share' | 'wa-url' | 'fallback';
  message: string;
}

/**
 * Shares Jadwal to WhatsApp WITH the original uploaded photo/video
 */
export async function shareJadwalToWhatsAppWithMedia(item: JadwalItem): Promise<ShareResult> {
  const captionText = generateJadwalBroadcastText(item);

  // If there is NO uploaded media, just share via standard WhatsApp text url
  if (!item.media || !item.media.url) {
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(captionText)}`;
    window.open(waUrl, '_blank');
    return {
      success: true,
      method: 'wa-url',
      message: 'Membuka WhatsApp dengan teks undangan kegiatan...',
    };
  }

  const isVideo = item.media.type === 'video';
  const ext = isVideo ? 'mp4' : 'jpg';
  const filename = item.media.name || `pamflet-${item.id}.${ext}`;

  // 1. CAPACITOR NATIVE ANDROID/IOS SHARING
  if (Capacitor.isNativePlatform()) {
    try {
      // Write file into temporary cache directory
      const base64Data = item.media.url.includes(',')
        ? item.media.url.split(',')[1]
        : item.media.url;

      const savedFile = await Filesystem.writeFile({
        path: filename,
        data: base64Data,
        directory: Directory.Cache,
      });

      // Trigger native share sheet with file attached
      await Share.share({
        title: item.title,
        text: captionText,
        files: [savedFile.uri],
        dialogTitle: 'Kirim via WhatsApp (Pilih WhatsApp)',
      });

      return {
        success: true,
        method: 'native-share',
        message: 'Foto/video asli berhasil dilampirkan ke WhatsApp!',
      };
    } catch (nativeErr: any) {
      console.warn('Capacitor native share error, trying Web Share API fallback:', nativeErr);
    }
  }

  // 2. WEB SHARE API (Mobile Chrome / Safari / Edge / Android Web)
  try {
    const file = await dataUrlToFile(item.media.url, filename);

    // Check if navigator.canShare supports files
    if (
      navigator.canShare &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        files: [file],
        title: item.title,
        text: captionText,
      });

      return {
        success: true,
        method: 'native-share',
        message: 'Foto/video asli berhasil dilampirkan ke WhatsApp!',
      };
    }
  } catch (webShareErr: any) {
    // If user cancelled the share dialog, do not treat as fatal error
    if (webShareErr.name === 'AbortError') {
      return {
        success: true,
        method: 'native-share',
        message: 'Pengiriman dibatalkan.',
      };
    }
    console.warn('Web Share API error:', webShareErr);
  }

  // 3. DESKTOP / BROWSER FALLBACK:
  // Since desktop browsers don't allow arbitrary file attachments via URL schemes:
  // - Download the original file automatically
  // - Try to copy image to clipboard
  // - Copy caption text to clipboard
  // - Open WhatsApp Web
  try {
    const blob = await dataUrlToBlob(item.media.url);
    await copyImageToClipboard(blob);

    // Download original file to device
    const downloadLink = document.createElement('a');
    downloadLink.href = item.media.url;
    downloadLink.download = filename;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);

    // Open WhatsApp
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(captionText)}`;
    window.open(waUrl, '_blank');

    return {
      success: true,
      method: 'fallback',
      message: 'Foto asli telah diunduh! Teks telah disiapkan di WhatsApp.',
    };
  } catch {
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(captionText)}`;
    window.open(waUrl, '_blank');
    return {
      success: true,
      method: 'wa-url',
      message: 'Membuka WhatsApp...',
    };
  }
}
