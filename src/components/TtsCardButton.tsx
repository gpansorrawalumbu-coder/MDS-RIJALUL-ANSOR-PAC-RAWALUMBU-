import React from 'react';
import { Volume2, VolumeX, Pause, Play } from 'lucide-react';
import { useTextToSpeech, TtsTrackItem, TtsMode } from '../context/TextToSpeechContext';

interface TtsCardButtonProps {
  item: TtsTrackItem;
  playlist?: TtsTrackItem[];
  preferredMode?: TtsMode;
  compact?: boolean;
}

export const TtsCardButton: React.FC<TtsCardButtonProps> = ({
  item,
  playlist,
  preferredMode,
  compact = false,
}) => {
  const { isSupported, isItemPlaying, isPlaying, isPaused, playTrack, pause, resume } = useTextToSpeech();

  if (!isSupported) return null;

  const active = isItemPlaying(item.id);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (active) {
      if (isPlaying) {
        pause();
      } else {
        resume();
      }
    } else {
      playTrack(item, playlist, preferredMode);
    }
  };

  if (compact) {
    return (
      <button
        onClick={handleClick}
        className={`p-1.5 rounded-lg transition-all active:scale-95 flex items-center justify-center ${
          active
            ? isPlaying
              ? 'bg-amber-100 text-amber-800 ring-2 ring-amber-400 animate-pulse'
              : 'bg-emerald-100 text-emerald-800'
            : 'text-gray-400 hover:text-emerald-700 hover:bg-emerald-50'
        }`}
        title={
          active
            ? isPlaying
              ? 'Jeda Audio TTS'
              : 'Lanjutkan Audio TTS'
            : 'Dengarkan Audio (Text-to-Speech)'
        }
        aria-label="Text to speech"
      >
        {active ? (
          isPlaying ? (
            <Pause className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current" />
          )
        ) : (
          <Volume2 className="w-3.5 h-3.5" />
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 ${
        active
          ? isPlaying
            ? 'bg-amber-500 text-white shadow-sm ring-2 ring-amber-300 animate-pulse'
            : 'bg-emerald-600 text-white shadow-sm'
          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/80 shadow-2xs'
      }`}
      title={
        active
          ? isPlaying
            ? 'Jeda Audio TTS'
            : 'Lanjutkan Audio TTS'
          : 'Dengarkan Pelafalan (TTS)'
      }
    >
      {active ? (
        isPlaying ? (
          <>
            <Pause className="w-3 h-3 fill-current" />
            <span className="text-[11px]">Jeda Suara</span>
          </>
        ) : (
          <>
            <Play className="w-3 h-3 fill-current" />
            <span className="text-[11px]">Lanjut</span>
          </>
        )
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
          <span className="text-[11px]">Suara</span>
        </>
      )}
    </button>
  );
};
