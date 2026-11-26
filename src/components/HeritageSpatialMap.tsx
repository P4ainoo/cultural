import { Box, Compass, MapPin, Play, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

interface SpatialLandmark {
  id: string;
  code: string;
  name: string;
  era: string;
  elevation: string;
  xPct: number;
  yPct: number;
  chapterId: string;
  chapterLabel: string;
  summary: string;
  isCastle?: boolean;
}

const SPATIAL_LANDMARKS: SpatialLandmark[] = [
  {
    id: 'castle',
    code: '01',
    name: 'Castillo-Palacio de Zuheros',
    era: 'Origen medieval · Torre S. XII · Reformas S. XVI',
    elevation: '662 m',
    xPct: 26,
    yPct: 34,
    chapterId: 'chapter-02',
    chapterLabel: 'Capítulo 02 · Sus Orígenes y su Historia',
    summary:
      'Su estructura conserva elementos defensivos de origen árabe, entre ellos una torre del siglo XII. En el siglo XVI experimentó transformaciones que dieron lugar a su carácter renacentista.',
    isCastle: true,
  },
  {
    id: 'casco',
    code: '02',
    name: 'Casco Antiguo de Trazado Islámico',
    era: 'Origen islámico · Ampliaciones S. XVIII',
    elevation: '656 m',
    xPct: 48,
    yPct: 46,
    chapterId: 'chapter-03',
    chapterLabel: 'Capítulo 03 · Arquitectura y Evolución Urbana',
    summary:
      'Núcleo más antiguo con trazado irregular de origen islámico, ampliaciones especialmente del siglo XVIII y viviendas de piedra, ladrillo y patios interiores.',
  },
  {
    id: 'iglesia',
    code: '03',
    name: 'Iglesia de Nuestra Señora de los Remedios',
    era: 'Finales del Siglo XVII · Modificaciones posteriores',
    elevation: '651 m',
    xPct: 62,
    yPct: 54,
    chapterId: 'chapter-03',
    chapterLabel: 'Capítulo 03 · Arquitectura y Evolución Urbana',
    summary:
      'Construida a finales del siglo XVII y modificada posteriormente, forma parte esencial del conjunto histórico urbano de Zuheros.',
  },
  {
    id: 'perimetro',
    code: '04',
    name: 'Perímetro Protegido — Decreto 190/2003',
    era: 'Bien de Interés Cultural · 24 de junio de 2003',
    elevation: '645–662 m',
    xPct: 45,
    yPct: 69,
    chapterId: 'chapter-04',
    chapterLabel: 'Capítulo 04 · Un Patrimonio Protegido',
    summary:
      'Delimitación oficial del Conjunto Histórico aprobada por la Junta de Andalucía para proteger sus calles, viviendas, espacios públicos y su relación con el paisaje.',
  },
  {
    id: 'sierra',
    code: '05',
    name: 'Entorno de las Sierras Subbéticas',
    era: 'Paisaje Natural y Cultural · Provincia de Córdoba',
    elevation: '656 m+',
    xPct: 77,
    yPct: 31,
    chapterId: 'chapter-01',
    chapterLabel: 'Capítulo 01 · El Descubrimiento de Zuheros',
    summary:
      'El relieve calizo de las Sierras Subbéticas enmarca el caserío blanco, definiendo la identidad histórica y paisajística que hoy se conserva viva.',
  },
];

interface HeritageSpatialMapProps {
  onPlayChapterInDocumentary: (chapterId: string) => void;
  onOpenCastle3D: () => void;
}

export function HeritageSpatialMap({
  onPlayChapterInDocumentary,
  onOpenCastle3D,
}: HeritageSpatialMapProps) {
  const [selectedId, setSelectedId] = useState<string>(SPATIAL_LANDMARKS[0].id);

  const activeLandmark =
    SPATIAL_LANDMARKS.find((l) => l.id === selectedId) ?? SPATIAL_LANDMARKS[0];

  return (
    <div className="bg-[#151515] border border-[#C6A15B]/25 rounded-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-[#C6A15B]/15 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#E9C178]" />
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E9C178]">
            Plano Espacial · Conjunto Histórico (Decreto 190/2003)
          </p>
        </div>
        <span className="text-[11px] text-[#C9BBA5]/75 tabular-nums">
          Sierras Subbéticas · 656 m · Pulsa cada hito
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive SVG Topographic & Protected Perimeter Canvas */}
        <div className="lg:col-span-7 relative aspect-[16/10] bg-[#0D1014] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#C6A15B]/15">
          <svg
            viewBox="0 0 800 500"
            className="w-full h-full block"
            role="img"
            aria-label="Plano topográfico esquemático del Conjunto Histórico de Zuheros"
          >
            {/* Subtle cartographic grid */}
            <defs>
              <pattern
                id="mapGrid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="rgba(198,161,91,0.06)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="800" height="500" fill="url(#mapGrid)" />

            {/* Limestone ridge contour lines */}
            <path
              d="M 60 120 C 180 65, 340 85, 490 135 C 620 175, 700 130, 770 165"
              fill="none"
              stroke="rgba(201,187,165,0.14)"
              strokeWidth="1.2"
            />
            <path
              d="M 40 190 C 175 135, 345 145, 485 205 C 615 260, 710 210, 780 250"
              fill="none"
              stroke="rgba(201,187,165,0.18)"
              strokeWidth="1.2"
            />
            <path
              d="M 75 275 C 210 215, 360 225, 515 290 C 640 345, 715 310, 775 340"
              fill="none"
              stroke="rgba(201,187,165,0.15)"
              strokeWidth="1.2"
            />
            <path
              d="M 90 365 C 245 310, 390 320, 560 385 C 655 415, 720 400, 770 420"
              fill="none"
              stroke="rgba(201,187,165,0.11)"
              strokeWidth="1.2"
            />

            {/* Historic Irregular Street Fabric Schematic */}
            <g stroke="rgba(245,235,221,0.16)" strokeWidth="2" fill="none">
              <path d="M 220 175 Q 310 195 385 230 T 505 275" />
              <path d="M 285 215 Q 355 255 445 290" />
              <path d="M 350 185 Q 415 215 475 245" />
              <path d="M 325 270 Q 410 315 510 325" />
            </g>

            {/* BIC Decree 190/2003 Protected Perimeter */}
            <path
              d="M 155 155 C 185 110, 335 115, 465 155 C 575 190, 610 265, 575 335 C 535 400, 365 395, 255 345 C 165 305, 130 205, 155 155 Z"
              fill="rgba(198,161,91,0.08)"
              stroke="#E9C178"
              strokeWidth="1.75"
              strokeDasharray="6 5"
            />

            {/* Castle spur polygon */}
            <polygon
              points="190,152 232,144 242,182 204,192"
              fill="rgba(167,94,66,0.45)"
              stroke="#E9C178"
              strokeWidth="1.4"
            />

            {/* Church footprint */}
            <rect
              x="485"
              y="256"
              width="26"
              height="18"
              rx="2"
              fill="rgba(198,161,91,0.38)"
              stroke="#F5EBDD"
              strokeWidth="1.2"
            />

            {/* Compass Rose Hint */}
            <g transform="translate(740,56)" opacity="0.7">
              <circle
                cx="0"
                cy="0"
                r="22"
                fill="none"
                stroke="rgba(198,161,91,0.35)"
                strokeWidth="1"
              />
              <path d="M 0 -16 L 4 0 L 0 16 L -4 0 Z" fill="#E9C178" />
              <text
                x="0"
                y="-26"
                textAnchor="middle"
                fill="#E9C178"
                fontSize="10"
                fontWeight="700"
              >
                N
              </text>
            </g>

            {/* Subtle legend inside SVG */}
            <text
              x="24"
              y="472"
              fill="rgba(201,187,165,0.65)"
              fontSize="11"
              letterSpacing="1.5"
            >
              DELIMITACIÓN BIC · DECRETO 190/2003 (JUNTA DE ANDALUCÍA)
            </text>
          </svg>

          {/* Interactive Landmark Markers */}
          {SPATIAL_LANDMARKS.map((spot) => {
            const isSelected = spot.id === activeLandmark.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedId(spot.id)}
                style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                aria-label={`Seleccionar ${spot.name}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 group flex items-center gap-1.5 px-2.5 py-1 rounded-sm border text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#C6A15B] border-[#F5EBDD] text-[#101010] shadow-[0_0_16px_rgba(233,193,120,0.5)] z-20 scale-105'
                    : 'bg-[#101010]/90 border-[#C6A15B]/45 text-[#F5EBDD] hover:border-[#E9C178] z-10'
                }`}
              >
                <MapPin className="w-3 h-3 shrink-0" />
                <span className="tabular-nums">{spot.code}</span>
                <span className="hidden sm:inline max-w-[140px] truncate">
                  {spot.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Landmark Detail Panel */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9C178] tabular-nums">
              <span>Hito {activeLandmark.code} · {activeLandmark.elevation}</span>
              <Compass className="w-3.5 h-3.5 text-[#C6A15B]" />
            </div>

            <h3 className="font-display text-2xl font-medium text-[#F5EBDD]">
              {activeLandmark.name}
            </h3>

            <p className="text-xs uppercase tracking-[0.1em] text-[#C9BBA5]/75">
              {activeLandmark.era}
            </p>

            <p className="text-sm text-[#C9BBA5] leading-relaxed pt-1">
              {activeLandmark.summary}
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#C6A15B]/15">
            <p className="text-[11px] text-[#C9BBA5]/70">
              Vinculado a: <span className="text-[#F5EBDD]">{activeLandmark.chapterLabel}</span>
            </p>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onPlayChapterInDocumentary(activeLandmark.chapterId)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Ver en Documental</span>
              </button>

              {activeLandmark.isCastle && (
                <button
                  type="button"
                  onClick={onOpenCastle3D}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] bg-[#101010] border border-[#C6A15B]/45 text-[#E9C178] rounded-sm hover:border-[#E9C178] transition-colors cursor-pointer"
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>Abrir Modelo 3D</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
