import { ArrowRight, Box, Clock, Landmark, Play, ShieldCheck } from 'lucide-react';
import {
  DOCUMENTARY_CHAPTERS,
  ExplorationTab,
  SUPPORTING_TIMELINE,
  VILLAGE_SPOTS,
} from '../data/documentaryData';
import { ArchitectureComparisonSlider } from './ArchitectureComparisonSlider';
import { ElevationDial } from './ElevationDial';
import { GoldenKeyWidget } from './GoldenKeyWidget';
import { HeritageSpatialMap } from './HeritageSpatialMap';
import { ResilientImage } from './ResilientImage';

interface ExplorationViewProps {
  activeTab: ExplorationTab;
  onChangeTab: (tab: ExplorationTab) => void;
  unlockedChapterIds: string[];
  onPlayChapterInDocumentary: (chapterId: string) => void;
  onOpenCastle3D: () => void;
  onOpenContext: () => void;
}

const PROTECTION_PILLARS = [
  {
    title: 'Calles y Trazado Urbano',
    detail:
      'Preservación del trazado irregular de origen islámico adaptado a la pendiente del espolón rocoso y de las expansiones urbanas iniciadas a partir del siglo XVIII.',
  },
  {
    title: 'Viviendas Tradicionales y Patios',
    detail:
      'Protección de la arquitectura popular que combina piedra, ladrillo y patios interiores en diálogo directo con la luz y la topografía serrana.',
  },
  {
    title: 'Espacios Públicos y Monumentos',
    detail:
      'Resguardo del Castillo-Palacio de Zuheros, la Iglesia de Nuestra Señora de los Remedios y los ámbitos colectivos que articulan el casco antiguo.',
  },
  {
    title: 'Relación con el Paisaje',
    detail:
      'Tutela de la silueta blanca integrada en las Sierras Subbéticas como unidad inseparable entre patrimonio construido y entorno natural.',
  },
];

export function ExplorationView({
  activeTab,
  onChangeTab,
  unlockedChapterIds,
  onPlayChapterInDocumentary,
  onOpenCastle3D,
  onOpenContext,
}: ExplorationViewProps) {
  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-12 py-8 md:py-12 pb-24 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#C6A15B]/20 pb-6">
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E9C178]">
            Modo Exploración · Zuheros, La Llave del Tiempo
          </p>
          <h1 className="font-display text-3xl md:text-[40px] md:leading-[46px] font-medium text-[#F5EBDD]">
            Arquitectura, Historia y Patrimonio
          </h1>
          <p className="text-sm text-[#C9BBA5] max-w-2xl">
            Explora libremente los enclaves arquitectónicos, la línea temporal de apoyo
            y la protección como Conjunto Histórico en relación con los cinco capítulos
            del documental.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <GoldenKeyWidget
            unlockedChapterIds={unlockedChapterIds}
            variant="compact"
          />
          <button
            type="button"
            onClick={onOpenCastle3D}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] transition-colors cursor-pointer"
          >
            <Box className="w-4 h-4" />
            <span>Explorar Castillo 3D</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div
        role="tablist"
        aria-label="Secciones del modo exploración"
        className="flex flex-wrap items-center gap-2 border-b border-[#C6A15B]/15 pb-4"
      >
        {(
          [
            {
              id: 'village' as const,
              label: 'Pueblo y Arquitectura',
              icon: Landmark,
            },
            {
              id: 'timeline' as const,
              label: 'Línea Temporal de Apoyo',
              icon: Clock,
            },
            {
              id: 'heritage' as const,
              label: 'Patrimonio Protegido (BIC 2003)',
              icon: ShieldCheck,
            },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] rounded-sm border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#C6A15B] border-[#C6A15B] text-[#101010]'
                  : 'bg-[#151515] border-[#C6A15B]/25 text-[#C9BBA5] hover:border-[#E9C178] hover:text-[#F5EBDD]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: VILLAGE & ARCHITECTURE */}
      {activeTab === 'village' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {VILLAGE_SPOTS.map((spot) => (
                <article
                  key={spot.id}
                  className="bg-[#151515] border border-[#C6A15B]/20 rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#C6A15B]/55 transition-colors"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101010]">
                      <ResilientImage
                        src={spot.image}
                        alt={spot.title}
                        fallbackTitle={spot.title}
                        className="w-full h-full object-cover documentary-grade"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent"
                      />
                    </div>

                    <div className="p-5 space-y-3">
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#E9C178]">
                        {spot.kicker}
                      </p>
                      <h2 className="font-display text-xl font-medium text-[#F5EBDD]">
                        {spot.title}
                      </h2>
                      <p className="text-xs leading-relaxed text-[#C9BBA5]">
                        {spot.description}
                      </p>
                      <ul className="space-y-1.5 pt-2 border-t border-[#C6A15B]/12 text-[11px] text-[#C9BBA5]/85">
                        {spot.architecturalDetails.map((detail) => (
                          <li key={detail} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[#C6A15B] mt-1.5 shrink-0"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2">
                    <button
                      type="button"
                      onClick={() => onPlayChapterInDocumentary(spot.chapterId)}
                      className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#E9C178] hover:text-[#F5EBDD] transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Escuchar capítulo en el documental</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <ElevationDial
                altitude="656 m"
                coordinates="37°32′36″N · 4°18′56″W"
                activeChapterLabel="Sierras Subbéticas · Córdoba"
              />

              <div className="bg-[#151515] border border-[#C6A15B]/20 p-6 rounded-sm space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9C178]">
                  Capítulo 02 · Fortaleza Estratégica
                </p>
                <h3 className="font-display text-xl font-medium text-[#F5EBDD]">
                  Castillo-Palacio de Zuheros en 3D
                </h3>
                <p className="text-xs leading-relaxed text-[#C9BBA5]">
                  Inspecciona en tres dimensiones los elementos defensivos medievales,
                  la torre del siglo XII y las transformaciones renacentistas del siglo XVI.
                </p>
                <button
                  type="button"
                  onClick={onOpenCastle3D}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] transition-colors cursor-pointer"
                >
                  <Box className="w-4 h-4" />
                  <span>Abrir Modelo 3D</span>
                </button>
              </div>

              <div className="bg-[#151515] border border-[#C6A15B]/15 p-5 rounded-sm space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C6A15B]">
                  Material Contextual Opcional
                </p>
                <p className="text-xs text-[#C9BBA5]/85 leading-relaxed">
                  ¿Deseas consultar piezas etnográficas y contexto de la Cueva de los
                  Murciélagos fuera de los cinco capítulos del documental?
                </p>
                <button
                  type="button"
                  onClick={onOpenContext}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9C178] hover:text-[#F5EBDD] cursor-pointer"
                >
                  <span>Ir a Material Contextual</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </aside>
          </div>

          <ArchitectureComparisonSlider />
        </div>
      )}

      {/* TAB 2: SUPPORTING TIMELINE (STRICTLY ALIGNED TO THE 5 CHAPTERS) */}
      {activeTab === 'timeline' && (
        <div className="space-y-6">
          <div className="bg-[#151515] border border-[#C6A15B]/20 p-5 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9C178]">
                Cronología de Apoyo al Documental
              </p>
              <p className="text-xs text-[#C9BBA5]">
                Hitos históricos y urbanos que respaldan el relato de los cinco
                capítulos de Zuheros — La Llave del Tiempo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onPlayChapterInDocumentary(DOCUMENTARY_CHAPTERS[0].id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] bg-[#101010] border border-[#C6A15B]/40 text-[#E9C178] rounded-sm hover:bg-[#C6A15B] hover:text-[#101010] transition-colors shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Reproducir desde Capítulo 01</span>
            </button>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l border-[#C6A15B]/30 space-y-6">
            {SUPPORTING_TIMELINE.map((entry) => (
              <div
                key={entry.id}
                className="relative bg-[#151515] border border-[#C6A15B]/20 rounded-sm p-5 sm:p-6 hover:border-[#C6A15B]/55 transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full bg-[#E9C178] border-2 border-[#101010]"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#E9C178] tabular-nums">
                    {entry.period}
                  </span>
                  <span className="text-[11px] text-[#C9BBA5]/75">
                    {entry.chapterLabel}
                  </span>
                </div>
                <h2 className="font-display text-xl font-medium text-[#F5EBDD]">
                  {entry.title}
                </h2>
                <p className="text-sm text-[#C9BBA5] leading-relaxed mt-2">
                  {entry.summary}
                </p>
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onPlayChapterInDocumentary(entry.chapterId)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#E9C178] hover:text-[#F5EBDD] cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Ver capítulo correspondiente</span>
                  </button>

                  {entry.chapterId === 'chapter-02' && (
                    <button
                      type="button"
                      onClick={onOpenCastle3D}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#C9BBA5] hover:text-[#E9C178] cursor-pointer"
                    >
                      <Box className="w-3.5 h-3.5" />
                      <span>Inspeccionar Castillo 3D</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PROTECTED HERITAGE (DECRETO 190/2003) */}
      {activeTab === 'heritage' && (
        <div className="space-y-8">
          <HeritageSpatialMap
            onPlayChapterInDocumentary={onPlayChapterInDocumentary}
            onOpenCastle3D={onOpenCastle3D}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[#151515] border border-[#C6A15B]/25 rounded-sm p-6 md:p-8 space-y-6">
              <div className="space-y-2 border-b border-[#C6A15B]/15 pb-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E9C178] tabular-nums">
                  Capítulo 04 · Junta de Andalucía · 24 de junio de 2003
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#F5EBDD]">
                  Bien de Interés Cultural — Conjunto Histórico
                </h2>
                <p className="text-xs uppercase tracking-[0.12em] text-[#C9BBA5]/75 tabular-nums">
                  Decreto 190/2003, de 24 de junio
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#F5EBDD]/90 leading-relaxed">
                El valor de Zuheros fue reconocido oficialmente en 2003, cuando la
                Junta de Andalucía lo declaró Bien de Interés Cultural, con la
                categoría de Conjunto Histórico, mediante el Decreto 190/2003, de 24
                de junio. La protección no se centra únicamente en edificios
                individuales, sino también en las calles, las viviendas, los espacios
                públicos y la relación entre todos estos elementos.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {PROTECTION_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="bg-[#101010] border border-[#C6A15B]/18 p-4 rounded-sm space-y-1.5"
                  >
                    <h3 className="font-display text-base font-medium text-[#E9C178]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#C9BBA5] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onPlayChapterInDocumentary('chapter-04')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Ver Capítulo 04 en Documental</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPlayChapterInDocumentary('chapter-05')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#101010] border border-[#C6A15B]/35 text-[#F5EBDD] rounded-sm hover:border-[#E9C178] transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Ver Capítulo 05: Presente y Futuro</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#151515] border border-[#C6A15B]/20 rounded-sm overflow-hidden">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src="/images/zuheros/zuheros-iglesia-remedios-tejados.jpg"
                    alt="Iglesia de Nuestra Señora de los Remedios, torre del castillo y conjunto histórico de Zuheros"
                    fallbackTitle="Conjunto Histórico de Zuheros"
                    className="w-full h-full object-cover documentary-grade"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#E9C178]">
                    Integración Urbana y Paisaje
                  </p>
                  <p className="text-xs text-[#C9BBA5] leading-relaxed">
                    La declaración de Conjunto Histórico protege tanto la arquitectura
                    monumental y popular como el diálogo visual del caserío blanco con
                    las Sierras Subbéticas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
