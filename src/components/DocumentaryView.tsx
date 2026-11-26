import {
  Box,
  Compass,
  FileText,
  Film,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  Music,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AmbientSoundscapeEngine } from '../audio/ambientSoundscape';
import {
  DOCUMENTARY_CHAPTERS,
  DocumentaryMotion,
  DocumentaryScene,
  FINAL_MESSAGE,
  MASTER_AUDIO_DURATION,
  MASTER_AUDIO_URL,
  OPENING_HERO_IMAGE,
  SubtitleLang,
} from '../data/documentaryData';
import { Castle3DView } from './Castle3DView';
import { GoldenKeyWidget } from './GoldenKeyWidget';
import { ResilientImage } from './ResilientImage';

export interface DocumentaryPlayRequest {
  requestId: number;
  chapterId?: string;
  skipIntro?: boolean;
}

interface DocumentaryViewProps {
  unlockedChapterIds: string[];
  onUnlockChapter: (chapterId: string) => void;
  onResetUnlockedChapters: () => void;
  onOpenCastle3D: (fromChapter02: boolean) => void;
  onOpenExploration: () => void;
  activeChapterIndex: number;
  onChangeChapterIndex: (idx: number) => void;
  playRequest: DocumentaryPlayRequest | null;
  onChapter023DActiveChange?: (active: boolean) => void;
}

type DocumentaryStage = 'idle' | 'intro' | 'chapter' | 'completed';
type Chapter02VisualMode = 'mix' | 'guided3d' | 'photos';

const INTRO_DURATION_SEC = 3.2;

const MOTION_CLASS_MAP: Record<DocumentaryMotion, string> = {
  'push-in': 'cam-push-in',
  'pull-back': 'cam-pull-back',
  'pan-right': 'cam-pan-right',
  'pan-left': 'cam-pan-left',
  'drift-diagonal': 'cam-drift-diagonal',
  'tilt-up': 'cam-tilt-up',
  'rack-focus': 'cam-rack-focus',
};

function formatTimecode(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getChapterIndexForTime(sec: number): number {
  for (let i = 0; i < DOCUMENTARY_CHAPTERS.length; i += 1) {
    const ch = DOCUMENTARY_CHAPTERS[i];
    if (
      sec >= ch.audioStartSec &&
      (sec < ch.audioEndSec || i === DOCUMENTARY_CHAPTERS.length - 1)
    ) {
      return i;
    }
  }
  return 0;
}

export function DocumentaryView({
  unlockedChapterIds,
  onUnlockChapter,
  onResetUnlockedChapters,
  onOpenCastle3D,
  onOpenExploration,
  activeChapterIndex,
  onChangeChapterIndex,
  playRequest,
  onChapter023DActiveChange,
}: DocumentaryViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioPrimedRef = useRef(false);
  const pendingSeekRef = useRef<number | null>(null);
  const ambientEngineRef = useRef<AmbientSoundscapeEngine | null>(null);

  const [stage, setStage] = useState<DocumentaryStage>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [introElapsedSec, setIntroElapsedSec] = useState(0);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(MASTER_AUDIO_DURATION);
  const [volume, setVolume] = useState(0.92);
  const [isMuted, setIsMuted] = useState(false);

  // Ambient score state
  const [ambientEnabled, setAmbientEnabled] = useState(true);
  const [ambientVolume, setAmbientVolume] = useState(0.28);

  // Subtitles & Transcript
  const [subtitleLang, setSubtitleLang] = useState<SubtitleLang>('es');
  const [showTranscriptDrawer, setShowTranscriptDrawer] = useState(false);

  // Chapter 02 cinema choreography mode (mix combines photos + reconstructions + live 3D)
  const [chapter02VisualMode, setChapter02VisualMode] =
    useState<Chapter02VisualMode>('mix');

  // Double-buffered cross-dissolve state
  const [outgoingScene, setOutgoingScene] = useState<DocumentaryScene | null>(null);
  const prevActiveSceneRef = useRef<DocumentaryScene | null>(null);

  // Presentation / Kiosk Fullscreen mode
  const [isPresentationMode, setIsPresentationMode] = useState(false);

  const [needsPlayGesture, setNeedsPlayGesture] = useState(false);

  const activeChapter =
    DOCUMENTARY_CHAPTERS[activeChapterIndex] ?? DOCUMENTARY_CHAPTERS[0];

  // Derive active scene strictly from global audioTime inside activeChapter
  const activeScene = useMemo(() => {
    const list = activeChapter.scenes;
    if (!list.length) return null;
    const exact = list.find(
      (s) => audioTime >= s.startSec && audioTime < s.endSec
    );
    if (exact) return exact;
    if (audioTime < list[0].startSec) return list[0];
    return list[list.length - 1];
  }, [activeChapter, audioTime]);

  const isChapter023DVisible =
    stage === 'chapter' &&
    activeChapter.has3DCastle === true &&
    (chapter02VisualMode === 'guided3d' ||
      (chapter02VisualMode === 'mix' && activeScene?.visualMode === '3d'));

  useEffect(() => {
    onChapter023DActiveChange?.(isChapter023DVisible);
  }, [isChapter023DVisible, onChapter023DActiveChange]);

  // Trigger velvet cross-dissolve whenever photographic scene changes
  useEffect(() => {
    if (!activeScene) return;
    const prev = prevActiveSceneRef.current;
    if (prev && prev.id !== activeScene.id) {
      setOutgoingScene(prev);
      prevActiveSceneRef.current = activeScene;
      const timer = window.setTimeout(() => {
        setOutgoingScene(null);
      }, 980);
      return () => window.clearTimeout(timer);
    }
    prevActiveSceneRef.current = activeScene;
  }, [activeScene]);

  // Initialize & dispose AmbientSoundscapeEngine cleanly
  useEffect(() => {
    const engine = new AmbientSoundscapeEngine();
    ambientEngineRef.current = engine;
    return () => {
      engine.dispose();
      ambientEngineRef.current = null;
    };
  }, []);

  // Sync ambient volume, enablement, and auto-ducking whenever narration speaks
  useEffect(() => {
    const engine = ambientEngineRef.current;
    if (!engine) return;
    engine.setEnabled(ambientEnabled);
    engine.setVolume(ambientVolume);
    const narratorSpeaking = isPlaying && !isMuted && stage === 'chapter';
    engine.setDucking(narratorSpeaking);
  }, [ambientEnabled, ambientVolume, isPlaying, isMuted, stage]);

  const ensureAmbientStarted = useCallback(() => {
    if (!ambientEnabled) return;
    ambientEngineRef.current?.start();
  }, [ambientEnabled]);

  // Sync chapter index & Golden Key unlocks continuously from audioTime
  const unlockedRef = useRef(unlockedChapterIds);
  unlockedRef.current = unlockedChapterIds;

  useEffect(() => {
    if (stage !== 'chapter') return;
    const idx = getChapterIndexForTime(audioTime);
    if (idx !== activeChapterIndex) {
      onChangeChapterIndex(idx);
    }
    const ch = DOCUMENTARY_CHAPTERS[idx];
    if (ch && !unlockedRef.current.includes(ch.id)) {
      onUnlockChapter(ch.id);
    }
  }, [stage, audioTime, activeChapterIndex, onChangeChapterIndex, onUnlockChapter]);

  // Keep audio element volume & mute synchronized
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  const stopAudioImmediately = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
  }, []);

  const primeAudioFromGesture = useCallback(() => {
    ensureAmbientStarted();
    if (audioPrimedRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.muted = true;
      const p = audio.play();
      if (p) {
        p.then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = isMuted;
          audioPrimedRef.current = true;
        }).catch(() => {
          audio.muted = isMuted;
        });
      }
    } catch {
      audio.muted = isMuted;
    }
  }, [ensureAmbientStarted, isMuted]);

  const seekMasterAndPlay = useCallback(
    (targetSec: number, autoPlay: boolean) => {
      ensureAmbientStarted();
      const clamped = Math.max(0, Math.min(targetSec, MASTER_AUDIO_DURATION));
      setAudioTime(clamped);
      setNeedsPlayGesture(false);

      const audio = audioRef.current;
      if (!audio) return;

      if (audio.readyState >= 1) {
        audio.currentTime = clamped;
        pendingSeekRef.current = null;
      } else {
        pendingSeekRef.current = clamped;
        audio.load();
      }

      audio.volume = volume;
      audio.muted = isMuted;

      if (autoPlay) {
        const playPromise = audio.play();
        if (playPromise) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              setNeedsPlayGesture(false);
            })
            .catch(() => {
              setIsPlaying(false);
              setNeedsPlayGesture(true);
            });
        } else {
          setIsPlaying(true);
        }
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    },
    [ensureAmbientStarted, volume, isMuted]
  );

  const startChapter = useCallback(
    (index: number, autoPlay = true) => {
      const clamped = Math.max(
        0,
        Math.min(index, DOCUMENTARY_CHAPTERS.length - 1)
      );
      const target = DOCUMENTARY_CHAPTERS[clamped];
      onChangeChapterIndex(clamped);
      onUnlockChapter(target.id);
      setStage('chapter');
      seekMasterAndPlay(target.audioStartSec, autoPlay);
    },
    [onChangeChapterIndex, onUnlockChapter, seekMasterAndPlay]
  );

  const startFinale = useCallback(() => {
    ensureAmbientStarted();
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
    }
    DOCUMENTARY_CHAPTERS.forEach((ch) => onUnlockChapter(ch.id));
    setIsPlaying(false);
    setAudioTime(MASTER_AUDIO_DURATION);
    setStage('completed');
  }, [ensureAmbientStarted, onUnlockChapter]);

  const startFullDocumentary = useCallback(() => {
    primeAudioFromGesture();
    stopAudioImmediately();
    onChangeChapterIndex(0);
    setIntroElapsedSec(0);
    setAudioTime(0);
    setStage('intro');
    setIsPlaying(true);
    setNeedsPlayGesture(false);
  }, [onChangeChapterIndex, primeAudioFromGesture, stopAudioImmediately]);

  const restartDocumentary = useCallback(() => {
    onResetUnlockedChapters();
    startFullDocumentary();
  }, [onResetUnlockedChapters, startFullDocumentary]);

  // Handle external navigation / play requests
  const lastHandledRequestIdRef = useRef<number>(0);
  useEffect(() => {
    if (!playRequest || playRequest.requestId === lastHandledRequestIdRef.current) {
      return;
    }
    lastHandledRequestIdRef.current = playRequest.requestId;

    if (playRequest.chapterId) {
      const idx = DOCUMENTARY_CHAPTERS.findIndex(
        (c) => c.id === playRequest.chapterId
      );
      startChapter(idx >= 0 ? idx : 0, true);
    } else if (playRequest.skipIntro) {
      startChapter(0, true);
    } else {
      startFullDocumentary();
    }
  }, [playRequest, startChapter, startFullDocumentary]);

  // Pause audio cleanly if component unmounts
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
      onChapter023DActiveChange?.(false);
    };
  }, [onChapter023DActiveChange]);

  // Opening Intro animation timer
  useEffect(() => {
    if (stage !== 'intro' || !isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      setIntroElapsedSec((prev) => {
        const next = prev + dt;
        return next >= INTRO_DURATION_SEC ? INTRO_DURATION_SEC : next;
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [stage, isPlaying]);

  useEffect(() => {
    if (stage === 'intro' && introElapsedSec >= INTRO_DURATION_SEC) {
      startChapter(0, true);
    }
  }, [stage, introElapsedSec, startChapter]);

  // Single 60fps clock polling audio.currentTime while playing
  useEffect(() => {
    if (stage !== 'chapter' || !isPlaying) return;
    let rafId = 0;

    const syncClock = () => {
      const audio = audioRef.current;
      if (audio) {
        setAudioTime(audio.currentTime);
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setAudioDuration(audio.duration);
        }
      }
      rafId = window.requestAnimationFrame(syncClock);
    };

    rafId = window.requestAnimationFrame(syncClock);
    return () => window.cancelAnimationFrame(rafId);
  }, [stage, isPlaying]);

  const handleTogglePlayPause = useCallback(() => {
    ensureAmbientStarted();
    if (stage === 'idle') {
      startFullDocumentary();
      return;
    }
    if (stage === 'completed') {
      restartDocumentary();
      return;
    }
    if (stage === 'intro') {
      setIsPlaying((prev) => !prev);
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      const p = audio.play();
      if (p) {
        p.then(() => {
          setIsPlaying(true);
          setNeedsPlayGesture(false);
        }).catch(() => {
          setIsPlaying(false);
          setNeedsPlayGesture(true);
        });
      } else {
        setIsPlaying(true);
      }
    }
  }, [
    ensureAmbientStarted,
    isPlaying,
    restartDocumentary,
    stage,
    startFullDocumentary,
  ]);

  const togglePresentationMode = useCallback(() => {
    setIsPresentationMode((prev) => {
      const next = !prev;
      const el = containerRef.current;
      if (next) {
        if (el && typeof el.requestFullscreen === 'function') {
          el.requestFullscreen().catch(() => {
            // CSS fixed overlay fallback already active via isPresentationMode
          });
        }
      } else if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsPresentationMode(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Keyboard shortcuts for Presentation / Kiosk & Accessibility
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === ' ') {
        e.preventDefault();
        handleTogglePlayPause();
      } else if (e.key === 'm' || e.key === 'M') {
        setIsMuted((m) => !m);
      } else if (e.key === 'a' || e.key === 'A') {
        setAmbientEnabled((a) => {
          const next = !a;
          if (next) ambientEngineRef.current?.start();
          return next;
        });
      } else if (e.key === 's' || e.key === 'S') {
        const order: SubtitleLang[] = ['es', 'en', 'fr', 'off'];
        setSubtitleLang((prev) => order[(order.indexOf(prev) + 1) % order.length]);
      } else if (e.key === 'f' || e.key === 'F') {
        togglePresentationMode();
      } else if (e.key === 'Escape' && isPresentationMode) {
        setIsPresentationMode(false);
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        primeAudioFromGesture();
        startChapter(Number(e.key) - 1, true);
      } else if (e.key === 'ArrowLeft' && stage === 'chapter') {
        startChapter(Math.max(0, activeChapterIndex - 1), true);
      } else if (e.key === 'ArrowRight' && stage === 'chapter') {
        if (activeChapterIndex < DOCUMENTARY_CHAPTERS.length - 1) {
          startChapter(activeChapterIndex + 1, true);
        } else {
          startFinale();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeChapterIndex,
    handleTogglePlayPause,
    isPresentationMode,
    primeAudioFromGesture,
    stage,
    startChapter,
    startFinale,
    togglePresentationMode,
  ]);

  const handleGlobalSeek = (nextSec: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const maxDur = audioDuration || MASTER_AUDIO_DURATION;
    const clamped = Math.max(0, Math.min(nextSec, maxDur));
    if (stage === 'completed') {
      setStage('chapter');
    }
    audio.currentTime = clamped;
    setAudioTime(clamped);
    const idx = getChapterIndexForTime(clamped);
    onChangeChapterIndex(idx);
    onUnlockChapter(DOCUMENTARY_CHAPTERS[idx].id);
  };

  const handleAudioEnded = () => {
    DOCUMENTARY_CHAPTERS.forEach((ch) => onUnlockChapter(ch.id));
    setIsPlaying(false);
    setAudioTime(audioDuration || MASTER_AUDIO_DURATION);
    setStage('completed');
  };

  const handleOpenCastleFromDoc = () => {
    const audio = audioRef.current;
    if (audio && isPlaying) {
      audio.pause();
    }
    setIsPlaying(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsPresentationMode(false);
    onOpenCastle3D(activeChapter.id === 'chapter-02');
  };

  // Derive active subtitle cue object strictly from global audioTime
  const activeSubtitleCueObj = useMemo(() => {
    if (stage !== 'chapter') return null;
    const match = activeChapter.subtitles.find(
      (cue) => audioTime >= cue.startSec && audioTime <= cue.endSec
    );
    if (match) return match;
    if (audioTime < activeChapter.subtitles[0].startSec) {
      return activeChapter.subtitles[0];
    }
    return activeChapter.subtitles[activeChapter.subtitles.length - 1];
  }, [stage, activeChapter, audioTime]);

  const activeSubtitleDisplayText = useMemo(() => {
    if (subtitleLang === 'off') return null;
    if (stage === 'completed') {
      if (subtitleLang === 'en') return FINAL_MESSAGE.optionalEnglish;
      if (subtitleLang === 'fr') return FINAL_MESSAGE.optionalFrench;
      return FINAL_MESSAGE.text;
    }
    if (!activeSubtitleCueObj) return null;
    if (subtitleLang === 'en') return activeSubtitleCueObj.en;
    if (subtitleLang === 'fr') return activeSubtitleCueObj.fr;
    return activeSubtitleCueObj.text;
  }, [subtitleLang, stage, activeSubtitleCueObj]);

  const activeGuidedHotspotId = useMemo(() => {
    if (stage !== 'chapter' || !activeChapter.has3DCastle) return null;
    return (
      activeScene?.guidedHotspotId ??
      activeSubtitleCueObj?.guidedHotspotId ??
      'barbican'
    );
  }, [stage, activeChapter.has3DCastle, activeScene, activeSubtitleCueObj]);

  const chapterLocalElapsed = Math.max(
    0,
    Math.min(activeChapter.durationSec, audioTime - activeChapter.audioStartSec)
  );

  const activeMotionClass = useMemo(() => {
    if (!activeScene) return '';
    return `${MOTION_CLASS_MAP[activeScene.motion]} ${!isPlaying ? 'kb-paused' : ''}`;
  }, [activeScene, isPlaying]);

  const outgoingMotionClass = useMemo(() => {
    if (!outgoingScene) return '';
    return `${MOTION_CLASS_MAP[outgoingScene.motion]} kb-paused`;
  }, [outgoingScene]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full bg-[#101010] flex flex-col ${
        isPresentationMode
          ? 'fixed inset-0 z-50 h-screen overflow-y-auto'
          : 'min-h-[calc(100vh-4rem)]'
      }`}
    >
      {/* Single Master Audio Track (ElevenLabs Spanish Narration, untouched 246.9s) */}
      <audio
        ref={audioRef}
        src={MASTER_AUDIO_URL}
        preload="auto"
        onTimeUpdate={() => {
          if (audioRef.current) {
            setAudioTime(audioRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          const audio = audioRef.current;
          if (!audio) return;
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setAudioDuration(audio.duration);
          }
          if (pendingSeekRef.current !== null) {
            audio.currentTime = pendingSeekRef.current;
            pendingSeekRef.current = null;
          }
        }}
        onEnded={handleAudioEnded}
      />

      {/* STAGE 0: IDLE / OPENING COVER */}
      {stage === 'idle' && (
        <section
          aria-label="Inicio del Documental Zuheros — La Llave del Tiempo"
          className="relative flex-1 flex items-center justify-center overflow-hidden min-h-[calc(100vh-4rem)] py-12 px-5 md:px-12"
        >
          <div className="absolute inset-0">
            <ResilientImage
              src={OPENING_HERO_IMAGE}
              alt="Vista panorámica de Zuheros y las Sierras Subbéticas"
              fallbackTitle="Zuheros — La Llave del Tiempo"
              fallbackSubtitle="Sierras Subbéticas · Córdoba"
              className="w-full h-full object-cover documentary-grade opacity-45"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/70 to-[#101010]/50"
            />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E9C178]">
                Documental Histórico Interactivo · Cinco Capítulos
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#F5EBDD] tracking-tight text-balance">
                Zuheros — La Llave del Tiempo
              </h1>
              <p className="text-sm sm:text-base text-[#C9BBA5] max-w-2xl mx-auto leading-relaxed">
                Un recorrido audiovisual narrado en español a través de la geografía,
                la fortaleza medieval, la evolución urbana y el patrimonio protegido de
                Zuheros en las Sierras Subbéticas.
              </p>
            </div>

            <GoldenKeyWidget
              unlockedChapterIds={unlockedChapterIds}
              variant="cinematic"
              isAssembled={false}
              onSelectChapter={(idx) => {
                primeAudioFromGesture();
                startChapter(idx, true);
              }}
            />

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={startFullDocumentary}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] hover:shadow-[0_0_24px_rgba(198,161,91,0.45)] transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Comenzar Experiencia</span>
              </button>

              <button
                type="button"
                onClick={onOpenExploration}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#151515]/90 text-[#F5EBDD] border border-[#C6A15B]/35 rounded-sm hover:border-[#E9C178] hover:text-[#E9C178] transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>Modo Exploración</span>
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#C9BBA5]/75 tabular-nums">
              <span>5 Capítulos Oficiales · 41 Escenas</span>
              <span>·</span>
              <span>Narración Maestra Española + Ambiente Sonoro</span>
              <span>·</span>
              <span>Duración {formatTimecode(MASTER_AUDIO_DURATION)}</span>
            </div>
          </div>
        </section>
      )}

      {/* STAGE 1: CINEMATIC OPENING GOLDEN KEY INTRO */}
      {stage === 'intro' && (
        <section
          aria-label="Introducción cinematográfica La Llave del Tiempo"
          className="relative flex-1 flex items-center justify-center overflow-hidden min-h-[calc(100vh-4rem)] px-5 md:px-12 bg-[#101010]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 spotlight-vignette opacity-90"
          />
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E9C178]">
              Sierras Subbéticas · Provincia de Córdoba
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5EBDD] tracking-tight">
              La Llave del Tiempo
            </h2>

            <GoldenKeyWidget
              unlockedChapterIds={[]}
              variant="cinematic"
              isAssembled={introElapsedSec > 1.0}
            />

            <p className="text-sm sm:text-base text-[#C9BBA5] max-w-xl mx-auto leading-relaxed">
              Cada capítulo desbloquea un fragmento de la memoria histórica,
              arquitectónica y viva de Zuheros.
            </p>

            {/* Intro Progress Bar */}
            <div className="max-w-xs mx-auto space-y-3">
              <div className="h-1 w-full bg-[#201F1F] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#E9C178] transition-[width] duration-75"
                  style={{
                    width: `${Math.min(100, (introElapsedSec / INTRO_DURATION_SEC) * 100)}%`,
                  }}
                />
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] border border-[#C6A15B]/30 rounded-sm text-[#C9BBA5] hover:text-[#F5EBDD] hover:border-[#E9C178]"
                >
                  {isPlaying ? 'Pausar' : 'Reanudar'}
                </button>
                <button
                  type="button"
                  onClick={() => startChapter(0, true)}
                  className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] border border-[#C6A15B] rounded-sm text-[#E9C178] hover:bg-[#C6A15B] hover:text-[#101010] transition-colors"
                >
                  Ir al Capítulo 01
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* STAGE 2 & 3: CHAPTER PLAYBACK OR COMPLETED KEY ASSEMBLY */}
      {(stage === 'chapter' || stage === 'completed') && (
        <section
          aria-label="Reproductor Documental"
          className={`flex-1 flex flex-col justify-between max-w-[1440px] w-full mx-auto px-4 sm:px-6 md:px-10 gap-4 ${
            isPresentationMode ? 'py-4' : 'py-4 md:py-6'
          }`}
        >
          {/* Top Chapter Info + Golden Key HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E9C178]">
                {stage === 'chapter'
                  ? `Capítulo ${activeChapter.number} de 05 · ${activeChapter.subtitle}`
                  : 'Epílogo · La Llave Completa'}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5EBDD] tracking-tight">
                {stage === 'chapter' ? activeChapter.title : FINAL_MESSAGE.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <GoldenKeyWidget
                unlockedChapterIds={unlockedChapterIds}
                activeChapterId={stage === 'chapter' ? activeChapter.id : null}
                isAssembled={stage === 'completed'}
                variant="compact"
              />

              <button
                type="button"
                onClick={togglePresentationMode}
                title="Modo Presentación / Pantalla Completa (F)"
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] border rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                  isPresentationMode
                    ? 'bg-[#C6A15B] border-[#C6A15B] text-[#101010]'
                    : 'bg-[#151515] border-[#C6A15B]/30 text-[#C9BBA5] hover:border-[#E9C178] hover:text-[#F5EBDD]'
                }`}
              >
                {isPresentationMode ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5 text-[#C6A15B]" />
                )}
                <span className="hidden sm:inline">
                  {isPresentationMode ? 'Salir Presentación' : 'Presentación (F)'}
                </span>
              </button>

              {!isPresentationMode && (
                <button
                  type="button"
                  onClick={onOpenExploration}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] bg-[#151515] border border-[#C6A15B]/30 text-[#C9BBA5] rounded-sm hover:border-[#E9C178] hover:text-[#F5EBDD] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Modo Exploración</span>
                </button>
              )}
            </div>
          </div>

          {/* Main Cinema Stage */}
          <div
            className={`relative w-full bg-[#0B0B0B] border border-[#C6A15B]/25 rounded-sm overflow-hidden specimen-elevation ${
              isPresentationMode
                ? 'h-[62vh] min-h-[420px]'
                : 'h-[54vh] min-h-[380px] max-h-[620px]'
            }`}
          >
            {stage === 'chapter' && (
              <>
                {/* Chapter 02 Live 3D Flythrough OR Double-Buffered Cross-Dissolve Cinema Visuals */}
                {isChapter023DVisible ? (
                  <Castle3DView
                    embedded
                    minimalHud
                    guidedHotspotId={activeGuidedHotspotId}
                    autoOrbit={isPlaying}
                  />
                ) : (
                  activeScene && (
                    <div className="relative w-full h-full overflow-hidden">
                      {/* Outgoing layer (holds underneath during 950ms velvet dissolve) */}
                      {outgoingScene && outgoingScene.id !== activeScene.id && (
                        <div className="absolute inset-0 z-0 overflow-hidden">
                          <ResilientImage
                            key={`out-${outgoingScene.id}`}
                            src={outgoingScene.image}
                            alt={outgoingScene.caption}
                            fallbackTitle={activeChapter.title}
                            fallbackSubtitle={activeChapter.subtitle}
                            className={`w-full h-full object-cover documentary-grade ${outgoingMotionClass}`}
                          />
                        </div>
                      )}

                      {/* Incoming active scene (fades in smoothly over outgoing layer) */}
                      <div
                        key={`in-${activeScene.id}`}
                        className="absolute inset-0 z-10 overflow-hidden scene-dissolve-in"
                      >
                        <ResilientImage
                          src={activeScene.image}
                          alt={activeScene.caption}
                          fallbackTitle={activeChapter.title}
                          fallbackSubtitle={activeChapter.subtitle}
                          className={`w-full h-full object-cover documentary-grade ${activeMotionClass}`}
                        />
                      </div>

                      {/* Subtle cinema letterbox shadow & vignette (pointer-events-none) */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 z-15 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/65 pointer-events-none"
                      />
                    </div>
                  )
                )}

                {/* Top Overlay: Location Lower-Third / Reconstruction Badge & Chapter 02 3D Mode Controls */}
                <div className="absolute top-4 left-4 right-4 flex flex-wrap items-start justify-between gap-3 pointer-events-none z-20">
                  <div className="space-y-1.5 max-w-xl">
                    {activeScene?.badgeLabel && !isChapter023DVisible && (
                      <div className="inline-flex items-center gap-1.5 bg-[#1C160C]/95 border border-[#E9C178]/65 px-2.5 py-1 rounded-sm">
                        <Sparkles className="w-3 h-3 text-[#E9C178]" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#E9C178]">
                          {activeScene.badgeLabel}
                        </span>
                      </div>
                    )}

                    <div className="bg-[#101010]/88 border border-[#C6A15B]/25 px-3 py-1.5 rounded-sm">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#E9C178]">
                        {isChapter023DVisible
                          ? 'Vista 3D guiada sincronizada · Arrastra para orbitar'
                          : activeScene?.locationTag}
                      </p>
                      <p className="text-[11px] text-[#C9BBA5] leading-snug mt-0.5">
                        {activeScene?.caption}
                      </p>
                    </div>
                  </div>

                  {/* Chapter 02 Dual/Triple Visual Controls + Fullscreen 3D */}
                  {activeChapter.has3DCastle && (
                    <div className="pointer-events-auto flex flex-wrap items-center gap-2">
                      <div className="inline-flex bg-[#151515]/95 border border-[#C6A15B]/30 rounded-sm p-0.5">
                        <button
                          type="button"
                          onClick={() => setChapter02VisualMode('mix')}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-sm transition-colors cursor-pointer ${
                            chapter02VisualMode === 'mix'
                              ? 'bg-[#C6A15B] text-[#101010]'
                              : 'text-[#C9BBA5] hover:text-[#F5EBDD]'
                          }`}
                        >
                          <Film className="w-3.5 h-3.5" />
                          <span>Mix</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setChapter02VisualMode('guided3d')}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-sm transition-colors cursor-pointer ${
                            chapter02VisualMode === 'guided3d'
                              ? 'bg-[#C6A15B] text-[#101010]'
                              : 'text-[#C9BBA5] hover:text-[#F5EBDD]'
                          }`}
                        >
                          <Box className="w-3.5 h-3.5" />
                          <span>3D Guiado</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setChapter02VisualMode('photos')}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-sm transition-colors cursor-pointer ${
                            chapter02VisualMode === 'photos'
                              ? 'bg-[#C6A15B] text-[#101010]'
                              : 'text-[#C9BBA5] hover:text-[#F5EBDD]'
                          }`}
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Escenas</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleOpenCastleFromDoc}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] bg-[#151515]/95 border border-[#E9C178] text-[#E9C178] rounded-sm hover:bg-[#E9C178] hover:text-[#101010] transition-colors cursor-pointer"
                      >
                        <Box className="w-3.5 h-3.5" />
                        <span>Inspector 3D Completo</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Browser Autoplay Gesture Prompt (only if blocked) */}
                {needsPlayGesture && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#101010]/70 z-30">
                    <button
                      type="button"
                      onClick={handleTogglePlayPause}
                      className="inline-flex items-center gap-2.5 px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] transition-colors cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Reproducir Narración</span>
                    </button>
                  </div>
                )}

                {/* Synchronized Line-by-Line Subtitles (ES default, EN/FR optional) */}
                {activeSubtitleDisplayText && (
                  <div
                    aria-live="polite"
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(860px,92%)] z-20 pointer-events-none"
                  >
                    <div className="bg-[#101010]/92 border border-[#C6A15B]/30 rounded-sm px-5 py-3 text-center shadow-2xl">
                      <p className="text-sm sm:text-base md:text-lg font-medium text-[#F5EBDD] leading-snug">
                        {activeSubtitleDisplayText}
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* COMPLETED / EPILOGUE KEY ASSEMBLY STAGE */}
            {stage === 'completed' && (
              <div className="relative w-full h-full flex flex-col items-center justify-center p-6 md:p-10 text-center">
                <div className="absolute inset-0">
                  <ResilientImage
                    src="/images/zuheros/zuheros-panoramio-wide.jpg"
                    alt="Panorámica de Zuheros entre las Sierras Subbéticas"
                    fallbackTitle="Zuheros"
                    className="w-full h-full object-cover documentary-grade opacity-30"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#101010]/75"
                  />
                </div>

                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E9C178]">
                    Cinco Fragmentos Reunidos · La Llave del Tiempo
                  </p>

                  <GoldenKeyWidget
                    unlockedChapterIds={DOCUMENTARY_CHAPTERS.map((c) => c.id)}
                    variant="cinematic"
                    isAssembled={true}
                  />

                  <blockquote className="font-display text-xl sm:text-2xl md:text-3xl text-[#F5EBDD] italic leading-snug text-balance">
                    «
                    {subtitleLang === 'en'
                      ? FINAL_MESSAGE.optionalEnglish
                      : subtitleLang === 'fr'
                        ? FINAL_MESSAGE.optionalFrench
                        : FINAL_MESSAGE.text}
                    »
                  </blockquote>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={restartDocumentary}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reiniciar Documental</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenCastle3D(false)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#151515] border border-[#C6A15B]/40 text-[#E9C178] rounded-sm hover:border-[#E9C178] transition-colors cursor-pointer"
                    >
                      <Box className="w-3.5 h-3.5" />
                      <span>Explorar Castillo 3D</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (document.fullscreenElement) {
                          document.exitFullscreen().catch(() => {});
                        }
                        setIsPresentationMode(false);
                        onOpenExploration();
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#151515] border border-[#C6A15B]/25 text-[#F5EBDD] rounded-sm hover:border-[#E9C178] transition-colors cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Modo Exploración</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Documentary Timeline & Controls Console */}
          <div className="bg-[#151515] border border-[#C6A15B]/25 rounded-sm p-3.5 sm:p-4 space-y-3">
            {/* Master Timeline Scrubber with Chapter Boundary Markers */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-medium text-[#E9C178] tabular-nums w-11 shrink-0">
                {formatTimecode(audioTime)}
              </span>

              <div className="relative flex-1 flex items-center">
                <input
                  type="range"
                  min={0}
                  max={audioDuration || MASTER_AUDIO_DURATION}
                  step={0.05}
                  value={Math.min(audioTime, audioDuration || MASTER_AUDIO_DURATION)}
                  onChange={(e) => handleGlobalSeek(parseFloat(e.target.value))}
                  aria-label="Línea temporal completa del documental"
                  className="w-full h-1.5 accent-[#C6A15B] bg-[#26231E] rounded-sm cursor-pointer relative z-10"
                />
                {/* Subtle vertical chapter boundary ticks */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                >
                  {DOCUMENTARY_CHAPTERS.slice(1).map((ch) => {
                    const pct =
                      (ch.audioStartSec / (audioDuration || MASTER_AUDIO_DURATION)) *
                      100;
                    return (
                      <span
                        key={ch.id}
                        style={{ left: `${pct}%` }}
                        className="absolute top-1/2 -translate-y-1/2 w-0.5 h-3 bg-[#E9C178]/55 rounded-full"
                      />
                    );
                  })}
                </div>
              </div>

              <span className="text-[11px] text-[#C9BBA5]/75 tabular-nums shrink-0">
                {formatTimecode(audioDuration || MASTER_AUDIO_DURATION)}
                {stage === 'chapter' && (
                  <span className="hidden sm:inline text-[#C9BBA5]/50">
                    {' '}
                    · Cap. {activeChapter.number} ({formatTimecode(chapterLocalElapsed)} /{' '}
                    {formatTimecode(activeChapter.durationSec)})
                  </span>
                )}
              </span>
            </div>

            {/* Playback Controls + Ambient Sound + Multilingual Subtitles */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => startChapter(Math.max(0, activeChapterIndex - 1), true)}
                  disabled={stage === 'chapter' && activeChapterIndex === 0}
                  title="Capítulo anterior (Flecha izquierda)"
                  aria-label="Capítulo anterior"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[#C6A15B]/25 bg-[#101010] text-[#C9BBA5] hover:text-[#F5EBDD] hover:border-[#E9C178] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleTogglePlayPause}
                  title="Reproducir o pausar (Espacio)"
                  className="inline-flex items-center gap-2 px-4 h-9 text-xs font-bold uppercase tracking-[0.1em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>Pausar</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>
                        {stage === 'completed' ? 'Repetir' : 'Reproducir'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (stage === 'chapter') {
                      if (activeChapterIndex < DOCUMENTARY_CHAPTERS.length - 1) {
                        startChapter(activeChapterIndex + 1, true);
                      } else {
                        startFinale();
                      }
                    }
                  }}
                  disabled={stage === 'completed'}
                  title="Capítulo siguiente (Flecha derecha)"
                  aria-label="Capítulo siguiente"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[#C6A15B]/25 bg-[#101010] text-[#C9BBA5] hover:text-[#F5EBDD] hover:border-[#E9C178] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <SkipForward className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={restartDocumentary}
                  title="Reiniciar documental desde el principio"
                  className="inline-flex items-center gap-1.5 px-3 h-9 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-sm border border-[#C6A15B]/25 bg-[#101010] text-[#C9BBA5] hover:text-[#F5EBDD] hover:border-[#E9C178] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Reiniciar</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Master Narration Volume */}
                <div className="flex items-center gap-2 bg-[#101010] border border-[#C6A15B]/20 px-2.5 h-9 rounded-sm">
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'Activar voz' : 'Silenciar voz'}
                    title="Voz (M)"
                    className="text-[#C9BBA5] hover:text-[#E9C178] cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4 text-[#A75E42]" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#E9C178]" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      const next = parseFloat(e.target.value);
                      setVolume(next);
                      if (next > 0 && isMuted) setIsMuted(false);
                    }}
                    aria-label="Volumen de la narración"
                    className="w-14 h-1 accent-[#C6A15B] cursor-pointer"
                  />
                </div>

                {/* Procedural Ambient Soundtrack Toggle */}
                <div className="flex items-center gap-2 bg-[#101010] border border-[#C6A15B]/20 px-2.5 h-9 rounded-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setAmbientEnabled((prev) => {
                        const next = !prev;
                        if (next) ambientEngineRef.current?.start();
                        return next;
                      });
                    }}
                    title="Música y ambiente sonoro (A)"
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] cursor-pointer ${
                      ambientEnabled ? 'text-[#E9C178]' : 'text-[#C9BBA5]/55'
                    }`}
                  >
                    <Music className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">Ambiente</span>
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={0.6}
                    step={0.02}
                    value={ambientEnabled ? ambientVolume : 0}
                    onChange={(e) => {
                      const next = parseFloat(e.target.value);
                      setAmbientVolume(next);
                      if (next > 0 && !ambientEnabled) {
                        setAmbientEnabled(true);
                        ambientEngineRef.current?.start();
                      }
                    }}
                    aria-label="Volumen de ambiente sonoro"
                    className="w-12 h-1 accent-[#C6A15B] cursor-pointer hidden sm:block"
                  />
                </div>

                {/* Line-by-line Subtitle Language Selector (ES default, EN/FR optional) */}
                <div
                  role="group"
                  aria-label="Idioma de subtítulos"
                  className="inline-flex items-center gap-1 px-2 h-9 rounded-sm border border-[#C6A15B]/20 bg-[#101010]"
                >
                  <Subtitles className="w-3.5 h-3.5 text-[#C6A15B] mr-0.5" />
                  {(['es', 'en', 'fr', 'off'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSubtitleLang(lang)}
                      className={`px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                        subtitleLang === lang
                          ? 'bg-[#C6A15B] text-[#101010]'
                          : 'text-[#C9BBA5]/75 hover:text-[#F5EBDD]'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowTranscriptDrawer((t) => !t)}
                  aria-expanded={showTranscriptDrawer}
                  className={`inline-flex items-center gap-1.5 px-3 h-9 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-sm border transition-colors cursor-pointer ${
                    showTranscriptDrawer
                      ? 'border-[#E9C178] bg-[#E9C178]/15 text-[#E9C178]'
                      : 'border-[#C6A15B]/20 bg-[#101010] text-[#C9BBA5]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Guion</span>
                </button>
              </div>
            </div>

            {/* 5 Mandatory Chapters + Epílogo Navigation Strip */}
            <div className="pt-2 border-t border-[#C6A15B]/15 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {DOCUMENTARY_CHAPTERS.map((ch, idx) => {
                const isCurrent = stage === 'chapter' && activeChapterIndex === idx;
                const isUnlocked = unlockedChapterIds.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => startChapter(idx, true)}
                    className={`text-left px-3 py-2 rounded-sm border transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#C6A15B]/15 border-[#E9C178] text-[#F5EBDD]'
                        : isUnlocked
                          ? 'bg-[#101010] border-[#C6A15B]/35 text-[#C9BBA5] hover:border-[#E9C178] hover:text-[#F5EBDD]'
                          : 'bg-[#101010]/70 border-[#C6A15B]/15 text-[#C9BBA5]/70 hover:border-[#C6A15B]/45 hover:text-[#F5EBDD]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.12em] tabular-nums">
                      <span className={isCurrent ? 'text-[#E9C178]' : 'text-[#C6A15B]'}>
                        Cap. {ch.number}
                      </span>
                      <span className="text-[#C9BBA5]/60">
                        {formatTimecode(ch.durationSec)}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium truncate mt-0.5">
                      {ch.title}
                    </p>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={startFinale}
                className={`text-left px-3 py-2 rounded-sm border transition-colors cursor-pointer ${
                  stage === 'completed'
                    ? 'bg-[#C6A15B]/15 border-[#E9C178] text-[#F5EBDD]'
                    : 'bg-[#101010]/70 border-[#C6A15B]/15 text-[#C9BBA5]/70 hover:border-[#C6A15B]/45 hover:text-[#F5EBDD]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.12em] tabular-nums">
                  <span
                    className={
                      stage === 'completed' ? 'text-[#E9C178]' : 'text-[#C6A15B]'
                    }
                  >
                    Epílogo
                  </span>
                  <span className="text-[#C9BBA5]/60">Llave</span>
                </div>
                <p className="text-[11px] font-medium truncate mt-0.5">
                  La Llave Completa
                </p>
              </button>
            </div>

            {isPresentationMode && (
              <p className="text-[11px] text-[#C9BBA5]/60 text-center pt-1 tabular-nums">
                Atajos: Espacio Reproducir/Pausar · 1–5 Capítulos · S Subtítulos · A Ambiente · M Silenciar · F Salir de Presentación
              </p>
            )}

            {/* Expandable Full Narration Script Panel */}
            {showTranscriptDrawer && (
              <div className="pt-3 border-t border-[#C6A15B]/15 text-xs sm:text-sm text-[#C9BBA5] space-y-2 leading-relaxed">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9C178]">
                  Narración completa ·{' '}
                  {stage === 'chapter'
                    ? `${activeChapter.number} — ${activeChapter.title}`
                    : FINAL_MESSAGE.title}
                </p>
                <p className="text-[#F5EBDD]/95">
                  {stage === 'chapter'
                    ? activeChapter.narrationText
                    : FINAL_MESSAGE.text}
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
