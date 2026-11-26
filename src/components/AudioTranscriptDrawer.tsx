import { ChevronDown, ChevronUp, Pause, Play, Volume2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EraChapter } from '../data/exhibitionData';

interface AudioTranscriptDrawerProps {
  activeEra: EraChapter | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onClose: () => void;
  onSelectChapter: (eraId: string) => void;
  eras: EraChapter[];
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function AudioTranscriptDrawer({
  activeEra,
  isPlaying,
  onTogglePlay,
  onClose,
  onSelectChapter,
  eras,
}: AudioTranscriptDrawerProps) {
  const [expanded, setExpanded] = useState(false);
  const [lang, setLang] = useState<'es' | 'en'>('en');
  const [elapsed, setElapsed] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Reset elapsed when switching era chapters
  useEffect(() => {
    setElapsed(0);
  }, [activeEra?.id]);

  // Soft documentary chime cue via Web Audio when user initiates playback
  useEffect(() => {
    if (!isPlaying || !activeEra) return;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(293.66, ctx.currentTime); // D4 museum chime
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.85);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.9);
      }
    } catch {
      // Ignore Web Audio restrictions cleanly
    }

    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= activeEra.audioDurationSeconds) {
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, activeEra]);

  if (!activeEra) return null;

  const progressPct = Math.min(
    100,
    (elapsed / activeEra.audioDurationSeconds) * 100
  );

  return (
    <aside
      aria-label="Bilingual Documentary Audio Guide"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#151515]/96 border-t border-[#C6A15B]/25"
    >
      {/* Expanded Bilingual Transcript Panel */}
      {expanded && (
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 py-5 border-b border-[#C6A15B]/15 space-y-4 max-h-64 overflow-y-auto">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {eras.map((era) => (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => onSelectChapter(era.id)}
                  className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] rounded-sm border transition-colors ${
                    era.id === activeEra.id
                      ? 'bg-[#C6A15B] border-[#C6A15B] text-[#101010]'
                      : 'border-[#C6A15B]/20 text-[#C9BBA5] hover:border-[#C6A15B]/50'
                  }`}
                >
                  {era.roman}. {era.yearLabel}
                </button>
              ))}
            </div>

            <div className="inline-flex border border-[#C6A15B]/25 rounded-sm overflow-hidden">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-[10px] font-bold uppercase ${
                  lang === 'en' ? 'bg-[#C6A15B] text-[#101010]' : 'text-[#C9BBA5]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`px-2.5 py-1 text-[10px] font-bold uppercase ${
                  lang === 'es' ? 'bg-[#C6A15B] text-[#101010]' : 'text-[#C9BBA5]'
                }`}
              >
                Español
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            {activeEra.transcript[lang].map((line, i) => (
              <p key={i} className="text-xs md:text-sm leading-relaxed text-[#F5EBDD]/90">
                {line}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Compact Letterbox Control Bar (keeps mobile height well under 15% cap) */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause narration' : 'Play narration'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-[#A75E42] text-[#F5EBDD] hover:bg-[#A75E42]/90 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178]"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {isPlaying ? (
                <span aria-hidden="true" className="inline-flex items-end gap-0.5 h-3">
                  <span className="w-0.5 h-full bg-[#E9C178] audio-wave-bar" />
                  <span className="w-0.5 h-full bg-[#E9C178] audio-wave-bar" />
                  <span className="w-0.5 h-full bg-[#E9C178] audio-wave-bar" />
                </span>
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" />
              )}
              <p className="text-xs font-semibold text-[#F5EBDD] truncate">
                {activeEra.audioTitle}
              </p>
            </div>
            <p className="text-[11px] text-[#C9BBA5]/75 truncate">
              Chapter {activeEra.roman} · {activeEra.yearLabel}
            </p>
          </div>
        </div>

        {/* Scrubber Track */}
        <div className="hidden md:flex items-center gap-3 flex-1 max-w-md">
          <span className="text-[11px] tabular-nums text-[#C9BBA5]/80">
            {formatTime(elapsed)}
          </span>
          <input
            type="range"
            min={0}
            max={activeEra.audioDurationSeconds}
            value={elapsed}
            aria-label="Audio guide progress"
            onChange={(e) => setElapsed(Number(e.target.value))}
            className="w-full h-1 accent-[#E9C178] bg-[#C9BBA5]/25 rounded-full cursor-pointer"
          />
          <span className="text-[11px] tabular-nums text-[#C9BBA5]/80">
            {formatTime(activeEra.audioDurationSeconds)}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] border border-[#C6A15B]/30 text-[#E9C178] rounded-sm hover:border-[#C6A15B] transition-colors whitespace-nowrap"
          >
            <span>Transcript</span>
            {expanded ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close audio drawer"
            className="inline-flex items-center justify-center w-8 h-8 text-[#C9BBA5] hover:text-[#F5EBDD] rounded-sm transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Subtle Progress Hairline */}
      <div className="h-0.5 w-full bg-[#101010]">
        <div
          className="h-full bg-[#C6A15B] transition-[width] duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </aside>
  );
}
