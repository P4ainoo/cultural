import { ArrowRight, Box, Headphones, KeyRound, Lock } from 'lucide-react';
import { EraChapter, HERO_MEDIA } from '../data/exhibitionData';
import { ElevationDial } from './ElevationDial';
import { ResilientImage } from './ResilientImage';

interface ExhibitionHeroViewProps {
  eras: EraChapter[];
  unlockedEraIds: string[];
  onSelectEra: (eraId: string) => void;
  onUnlockEra: (eraId: string) => void;
  onPlayNarration: (eraId: string) => void;
  onOpenArchive: () => void;
  onOpenCastle3D: () => void;
}

export function ExhibitionHeroView({
  eras,
  unlockedEraIds,
  onSelectEra,
  onUnlockEra,
  onPlayNarration,
  onOpenArchive,
  onOpenCastle3D,
}: ExhibitionHeroViewProps) {
  const nextLockedEra = eras.find((e) => !unlockedEraIds.includes(e.id));

  return (
    <div className="space-y-16 md:space-y-24 pb-24">
      {/* Letterboxed Widescreen Cinematic Hero */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-12 pt-6 md:pt-10">
        <div className="relative overflow-hidden rounded-sm border border-[#C6A15B]/25 bg-[#151515] aspect-[16/10] md:aspect-[21/9] min-h-[420px] md:min-h-[520px] flex items-end">
          <ResilientImage
            src={HERO_MEDIA.image}
            alt={HERO_MEDIA.alt}
            fallbackTitle="Zuheros — La Llave del Tiempo"
            fallbackSubtitle="Sierras Subbéticas · Córdoba"
            className="absolute inset-0 w-full h-full object-cover documentary-grade scale-[1.01]"
          />

          {/* Measured contrast scrim + directional gallery spotlight */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/65 to-[#101010]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#101010]/90 via-[#101010]/45 to-transparent"
          />

          <div className="relative z-10 w-full p-6 md:p-12 lg:p-14 max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9C178] mb-3">
              Digital Museum · Córdoba, Spain · 4500 A.C. – Present
            </p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-[56px] md:leading-[64px] font-semibold tracking-[-0.02em] text-[#F5EBDD] text-balance">
              Zuheros — La Llave del Tiempo
            </h1>
            <p className="mt-4 text-base md:text-lg leading-[1.7] text-[#C9BBA5] max-w-2xl">
              An architectural and archaeological chronicle carved into the limestone crags of the
              Subbética. Turn the iron key to unlock four millennia of cave sanctuaries, Caliphate
              watchtowers, and frontier stone keeps.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  if (nextLockedEra) {
                    onUnlockEra(nextLockedEra.id);
                    onSelectEra(nextLockedEra.id);
                  } else {
                    onSelectEra(eras[0].id);
                  }
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] hover:shadow-[0_0_16px_rgba(198,161,91,0.4)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBDD]"
              >
                <KeyRound className="w-4 h-4" strokeWidth={2} />
                <span>{nextLockedEra ? `Unlock Chapter ${nextLockedEra.roman}` : 'Enter Timeline'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenCastle3D}
                className="inline-flex items-center gap-2.5 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] bg-[#151515]/85 border border-[#C6A15B] text-[#F5EBDD] rounded-sm hover:bg-[#A75E42]/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178]"
              >
                <Box className="w-4 h-4 text-[#E9C178]" strokeWidth={1.75} />
                <span>Inspect 3D Castle</span>
              </button>

              <button
                type="button"
                onClick={() => onPlayNarration(eras[0].id)}
                className="inline-flex items-center gap-2.5 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] bg-transparent border border-[#C6A15B]/45 text-[#C9BBA5] rounded-sm hover:border-[#C6A15B] hover:text-[#F5EBDD] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178]"
              >
                <Headphones className="w-4 h-4 text-[#E9C178]" strokeWidth={1.75} />
                <span>Play Audio Guide</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Operational & Spatial Telemetry Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 border border-[#C6A15B]/18 bg-[#151515] rounded-sm divide-y lg:divide-y-0 lg:divide-x divide-[#C6A15B]/15">
          <div className="p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C9BBA5]/70">
              Citadel Altitude
            </p>
            <p className="font-display text-2xl text-[#F5EBDD] tabular-nums mt-1">656 m</p>
          </div>
          <div className="p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C9BBA5]/70">
              Coordinates
            </p>
            <p className="font-display text-2xl text-[#F5EBDD] tabular-nums mt-1">
              37°32′N 4°18′W
            </p>
          </div>
          <div className="p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C9BBA5]/70">
              Chronological Span
            </p>
            <p className="font-display text-2xl text-[#F5EBDD] tabular-nums mt-1">
              6,500 Years
            </p>
          </div>
          <div className="p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C9BBA5]/70">
              Curated Chapters
            </p>
            <p className="font-display text-2xl text-[#E9C178] tabular-nums mt-1">
              {unlockedEraIds.length} / {eras.length} Unlocked
            </p>
          </div>
        </div>
      </section>

      {/* Asymmetric Editorial Spread + Elevation Dial */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
              Curatorial Prologue · Sierras Subbéticas
            </p>
            <h2 className="font-display text-3xl md:text-[40px] md:leading-[48px] font-medium text-[#F5EBDD] text-balance">
              Stone Fortified by Light, Memory Kept by a Single Key
            </h2>
            <p className="text-base md:text-lg leading-[1.75] text-[#C9BBA5] max-w-2xl first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:text-[#E9C178] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
              Suspended upon a sheer Jurassic limestone crag between Córdoba and Granada, Zuheros
              preserves six millennia of continuous human shelter. From Neolithic ochre murals deep
              within the Cueva de los Murciélagos to Umayyad dry-stone ramparts and Castilian
              battlements, each stratum endures inside the living rock.
            </p>

            <blockquote className="py-5 border-y border-[#C6A15B]/20 max-w-2xl">
              <p className="font-display italic text-xl md:text-2xl text-[#F5EBDD] leading-relaxed">
                “In Zuheros, the mountain is never a backdrop; the cliff itself is the primary wall
                of the fortress.”
              </p>
              <footer className="mt-2 text-xs uppercase tracking-[0.12em] text-[#C9BBA5]/75">
                Curatorial Archive · Exhibition Monograph I
              </footer>
            </blockquote>

            <div>
              <button
                type="button"
                onClick={onOpenArchive}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#E9C178] hover:text-[#F5EBDD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178] rounded-sm py-1"
              >
                <span>Read Full Archival Essays</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <ElevationDial />
          </div>
        </div>
      </section>

      {/* Four Sequential Era Chapters */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#C6A15B]/20 mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
              Chronological Chapters
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-medium text-[#F5EBDD] mt-1">
              Four Eras of the Crag
            </h2>
          </div>
          <p className="text-sm text-[#C9BBA5]/80 max-w-md">
            Select any chapter placard to examine its historical dossier, or use the antique key to
            unlock sealed eras sequentially.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {eras.map((era) => {
            const isUnlocked = unlockedEraIds.includes(era.id);
            return (
              <article
                key={era.id}
                className="group relative bg-[#151515] border border-[#C6A15B]/18 rounded-sm overflow-hidden chamfer-tr flex flex-col justify-between transition-colors hover:border-[#C6A15B]/45"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#101010]">
                  <ResilientImage
                    src={era.image}
                    alt={era.title}
                    fallbackTitle={era.title}
                    fallbackSubtitle={era.yearLabel}
                    className={`w-full h-full object-cover documentary-grade transition-transform duration-500 group-hover:scale-[1.03] ${
                      isUnlocked ? 'opacity-95' : 'opacity-45 grayscale'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/25 to-transparent"
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="font-display text-lg text-[#F5EBDD] tabular-nums drop-shadow">
                      {era.yearLabel}
                    </span>
                    <button
                      type="button"
                      aria-label={isUnlocked ? `${era.title} unlocked` : `Unlock ${era.title}`}
                      onClick={() => {
                        if (!isUnlocked) {
                          onUnlockEra(era.id);
                        } else {
                          onSelectEra(era.id);
                        }
                      }}
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-sm border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178] ${
                        isUnlocked
                          ? 'bg-[#151515]/80 border-[#C6A15B]/50 text-[#E9C178]'
                          : 'bg-[#C6A15B] border-[#C6A15B] text-[#101010] hover:bg-[#E9C178]'
                      }`}
                    >
                      {isUnlocked ? (
                        <KeyRound className="w-4 h-4" strokeWidth={1.75} />
                      ) : (
                        <Lock className="w-4 h-4" strokeWidth={2} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#C6A15B]">
                      <span>{era.eraKicker}</span>
                      <span aria-hidden="true">·</span>
                      <span className={isUnlocked ? 'text-[#C9BBA5]' : 'text-[#FFB59A]'}>
                        {isUnlocked ? 'Unlocked' : 'Sealed'}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-medium text-[#F5EBDD] mt-1.5">
                      {era.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#C9BBA5]/85 mt-2">{era.lead}</p>
                  </div>

                  <div className="pt-4 border-t border-[#C6A15B]/12 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        if (!isUnlocked) onUnlockEra(era.id);
                        onSelectEra(era.id);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#E9C178] hover:text-[#F5EBDD] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178] rounded-sm py-1"
                    >
                      <span>{isUnlocked ? 'Open Dossier' : 'Unlock & Enter'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onPlayNarration(era.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9BBA5] hover:text-[#F5EBDD] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178] rounded-sm py-1"
                    >
                      <Headphones className="w-3.5 h-3.5 text-[#A75E42]" />
                      <span>Narration</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
