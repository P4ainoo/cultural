import { DOCUMENTARY_CHAPTERS } from '../data/documentaryData';

interface GoldenKeyWidgetProps {
  unlockedChapterIds: string[];
  activeChapterId?: string | null;
  variant?: 'compact' | 'cinematic';
  isAssembled?: boolean;
  onSelectChapter?: (chapterIndex: number) => void;
}

const FRAGMENT_SHAPES = [
  {
    id: 'chapter-01',
    label: '01',
    shortName: 'Sierra',
    // Ornate bow / anillo de la llave (left side)
    path: 'M 22 44 C 22 27 35 16 52 16 C 65 16 76 23 81 34 L 92 34 L 92 54 L 81 54 C 76 65 65 72 52 72 C 35 72 22 61 22 44 Z M 35 44 C 35 53 42 59 52 59 C 62 59 69 53 69 44 C 69 35 62 29 52 29 C 42 29 35 35 35 44 Z',
    disassembledOffset: { x: -18, y: -6, r: -4 },
  },
  {
    id: 'chapter-02',
    label: '02',
    shortName: 'Castillo',
    // Turret crown / corona defensiva
    path: 'M 94 28 L 106 28 L 106 34 L 114 34 L 114 28 L 126 28 L 126 34 L 134 34 L 134 28 L 146 28 L 146 60 L 134 60 L 134 54 L 126 54 L 126 60 L 114 60 L 114 54 L 106 54 L 106 60 L 94 60 Z',
    disassembledOffset: { x: -9, y: 7, r: 3 },
  },
  {
    id: 'chapter-03',
    label: '03',
    shortName: 'Trazado',
    // Central shaft / fuste arquitectónico
    path: 'M 148 37 L 236 37 L 236 51 L 148 51 Z M 162 42 L 222 42 L 222 46 L 162 46 Z',
    disassembledOffset: { x: 0, y: -7, r: -2 },
  },
  {
    id: 'chapter-04',
    label: '04',
    shortName: 'Decreto',
    // Collar ring / collarín
    path: 'M 238 26 L 254 26 L 254 62 L 238 62 Z M 256 35 L 274 35 L 274 53 L 256 53 Z',
    disassembledOffset: { x: 9, y: 6, r: 2 },
  },
  {
    id: 'chapter-05',
    label: '05',
    shortName: 'Memoria',
    // Warded architectural bit / paletón final
    path: 'M 276 37 L 336 37 L 336 51 L 328 51 L 328 73 L 315 73 L 315 61 L 306 61 L 306 73 L 292 73 L 292 56 L 284 56 L 284 68 L 276 68 Z',
    disassembledOffset: { x: 18, y: -5, r: 4 },
  },
];

export function GoldenKeyWidget({
  unlockedChapterIds,
  activeChapterId = null,
  variant = 'compact',
  isAssembled = false,
  onSelectChapter,
}: GoldenKeyWidgetProps) {
  const unlockedCount = unlockedChapterIds.length;
  const allUnlocked = unlockedCount >= DOCUMENTARY_CHAPTERS.length;

  if (variant === 'cinematic') {
    return (
      <div className="flex flex-col items-center gap-4 select-none">
        <div
          className={`relative w-full max-w-[460px] transition-all duration-1000 ${
            isAssembled || allUnlocked
              ? 'drop-shadow-[0_0_28px_rgba(233,193,120,0.42)]'
              : 'drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]'
          }`}
        >
          <svg
            viewBox="0 0 360 88"
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label={`Llave Dorada de Zuheros: ${unlockedCount} de 5 fragmentos desbloqueados`}
          >
            <defs>
              <linearGradient id="goldenKeyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5EBDD" />
                <stop offset="32%" stopColor="#E9C178" />
                <stop offset="70%" stopColor="#C6A15B" />
                <stop offset="100%" stopColor="#8E6B2E" />
              </linearGradient>
              <linearGradient id="sealedKeyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2A2620" />
                <stop offset="100%" stopColor="#1A1815" />
              </linearGradient>
            </defs>

            {FRAGMENT_SHAPES.map((frag, index) => {
              const isUnlocked = unlockedChapterIds.includes(frag.id) || isAssembled;
              const isActive = activeChapterId === frag.id;
              const offset = isAssembled
                ? { x: 0, y: 0, r: 0 }
                : frag.disassembledOffset;

              return (
                <g
                  key={frag.id}
                  className="transition-transform duration-1000 ease-out"
                  style={{
                    transform: `translate(${offset.x}px, ${offset.y}px) rotate(${offset.r}deg)`,
                    transformOrigin: 'center center',
                  }}
                >
                  <path
                    d={frag.path}
                    fill={isUnlocked ? 'url(#goldenKeyGrad)' : 'url(#sealedKeyGrad)'}
                    stroke={
                      isActive
                        ? '#F5EBDD'
                        : isUnlocked
                          ? '#E9C178'
                          : 'rgba(198,161,91,0.32)'
                    }
                    strokeWidth={isActive ? '1.6' : '1'}
                    strokeDasharray={isUnlocked ? undefined : '3 2'}
                    opacity={isUnlocked ? 1 : 0.72}
                    className={onSelectChapter ? 'cursor-pointer' : undefined}
                    onClick={
                      onSelectChapter ? () => onSelectChapter(index) : undefined
                    }
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] uppercase tracking-[0.14em]">
          {FRAGMENT_SHAPES.map((frag, idx) => {
            const isUnlocked = unlockedChapterIds.includes(frag.id) || isAssembled;
            const isActive = activeChapterId === frag.id;
            return (
              <button
                key={frag.id}
                type="button"
                disabled={!onSelectChapter}
                onClick={() => onSelectChapter?.(idx)}
                className={`px-2 py-1 rounded-sm border transition-colors tabular-nums ${
                  isActive
                    ? 'border-[#E9C178] bg-[#E9C178]/15 text-[#E9C178]'
                    : isUnlocked
                      ? 'border-[#C6A15B]/45 bg-[#1C1A17] text-[#F5EBDD]'
                      : 'border-[#C6A15B]/15 bg-[#151515]/80 text-[#C9BBA5]/50'
                } ${onSelectChapter ? 'hover:border-[#E9C178] cursor-pointer' : 'cursor-default'}`}
              >
                {frag.label} · {frag.shortName}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 bg-[#151515]/90 border border-[#C6A15B]/25 rounded-sm px-3 py-1.5">
      <svg
        viewBox="0 0 360 88"
        className="w-24 sm:w-28 h-auto shrink-0"
        aria-hidden="true"
      >
        {FRAGMENT_SHAPES.map((frag) => {
          const isUnlocked = unlockedChapterIds.includes(frag.id) || isAssembled;
          const isActive = activeChapterId === frag.id;
          return (
            <path
              key={frag.id}
              d={frag.path}
              fill={isUnlocked ? '#E9C178' : '#25221D'}
              stroke={
                isActive
                  ? '#F5EBDD'
                  : isUnlocked
                    ? '#C6A15B'
                    : 'rgba(198,161,91,0.3)'
              }
              strokeWidth={isActive ? '2.2' : '1.2'}
              opacity={isUnlocked ? 1 : 0.6}
            />
          );
        })}
      </svg>

      <div className="flex flex-col leading-tight">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#E9C178] whitespace-nowrap">
          Llave del Tiempo
        </span>
        <span className="text-[11px] text-[#C9BBA5] tabular-nums whitespace-nowrap">
          {unlockedCount} / {DOCUMENTARY_CHAPTERS.length} fragmentos
        </span>
      </div>
    </div>
  );
}
