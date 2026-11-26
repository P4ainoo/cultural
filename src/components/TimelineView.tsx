import { ArrowRight, ChevronLeft, ChevronRight, Headphones, KeyRound, Lock } from 'lucide-react';
import { useState } from 'react';
import { EraChapter } from '../data/exhibitionData';
import { ResilientImage } from './ResilientImage';

interface TimelineViewProps {
  eras: EraChapter[];
  activeEraId: string;
  unlockedEraIds: string[];
  onSelectEra: (eraId: string) => void;
  onUnlockEra: (eraId: string) => void;
  onPlayNarration: (eraId: string) => void;
  onInspectEraArtifacts: (eraId: string) => void;
}

export function TimelineView({
  eras,
  activeEraId,
  unlockedEraIds,
  onSelectEra,
  onUnlockEra,
  onPlayNarration,
  onInspectEraArtifacts,
}: TimelineViewProps) {
  const [lang, setLang] = useState<'en' | 'es'>('en');
  const activeIndex = Math.max(
    0,
    eras.findIndex((e) => e.id === activeEraId)
  );
  const activeEra = eras[activeIndex];
  const isUnlocked = unlockedEraIds.includes(activeEra.id);

  const goPrev = () => {
    const prevIdx = (activeIndex - 1 + eras.length) % eras.length;
    onSelectEra(eras[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (activeIndex + 1) % eras.length;
    onSelectEra(eras[nextIdx].id);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-12 py-8 md:py-12 pb-28 space-y-10">
      {/* Header & Chronometer Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
            Chronological Scrubber · Zuheros Archive
          </p>
          <h1 className="font-display text-3xl md:text-[40px] md:leading-[48px] font-medium text-[#F5EBDD] mt-1">
            La Llave del Tiempo
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous historical era"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#C6A15B]/30 text-[#F5EBDD] rounded-sm hover:border-[#C6A15B] hover:bg-[#1C1B1B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-display text-sm text-[#C9BBA5] tabular-nums px-2 whitespace-nowrap">
            Chapter {activeEra.roman} of IV
          </span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next historical era"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#C6A15B]/30 text-[#F5EBDD] rounded-sm hover:border-[#C6A15B] hover:bg-[#1C1B1B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Chronological Scrubber Rail with Diamond Era Nodes */}
      <div className="bg-[#151515] border border-[#C6A15B]/20 rounded-sm px-6 py-7">
        <div className="relative">
          {/* Continuous Stone Beige Axis */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-4 left-8 right-8 h-px bg-[#C9BBA5]/25"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
            {eras.map((era) => {
              const selected = era.id === activeEra.id;
              const unlocked = unlockedEraIds.includes(era.id);
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => onSelectEra(era.id)}
                  className="group flex flex-col items-start md:items-center text-left md:text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178] rounded-sm p-1"
                >
                  {/* Diamond Marker */}
                  <div className="relative flex items-center justify-center w-8 h-8 mb-3">
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-[#E9C178]/50 bg-[#C6A15B]/15"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`w-3 h-3 rotate-45 border transition-all ${
                        selected
                          ? 'bg-[#E9C178] border-[#E9C178] shadow-[0_0_12px_rgba(233,193,120,0.65)] scale-110'
                          : unlocked
                          ? 'bg-[#151515] border-[#C6A15B] group-hover:bg-[#C6A15B]/30'
                          : 'bg-[#101010] border-[#C9BBA5]/35 group-hover:border-[#C6A15B]/60'
                      }`}
                    />
                  </div>

                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.14em] tabular-nums ${
                      selected ? 'text-[#E9C178]' : 'text-[#C9BBA5]/75'
                    }`}
                  >
                    {era.yearLabel}
                  </span>
                  <span
                    className={`font-display text-base mt-1 transition-colors ${
                      selected
                        ? 'text-[#F5EBDD]'
                        : 'text-[#C9BBA5]/80 group-hover:text-[#F5EBDD]'
                    }`}
                  >
                    {era.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Chapter Dossier Staging */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Widescreen Visual Plate & Architectural Specs */}
        <div className="lg:col-span-7 space-y-5">
          <div className="relative bg-[#151515] border border-[#C6A15B]/20 rounded-sm overflow-hidden chamfer-tr">
            <div className="relative aspect-[16/10] bg-[#101010]">
              <ResilientImage
                src={activeEra.image}
                alt={activeEra.title}
                fallbackTitle={activeEra.title}
                fallbackSubtitle={activeEra.yearLabel}
                className={`w-full h-full object-cover documentary-grade transition-all duration-500 ${
                  isUnlocked ? 'opacity-100' : 'opacity-30 blur-[2px] grayscale'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent"
              />

              {!isUnlocked && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#101010]/55 backdrop-blur-[2px]">
                  <Lock className="w-8 h-8 text-[#E9C178] mb-3" strokeWidth={1.5} />
                  <p className="font-display text-2xl text-[#F5EBDD]">
                    Chapter {activeEra.roman} Sealed
                  </p>
                  <p className="text-sm text-[#C9BBA5] mt-1 max-w-md">
                    Turn the historic key to illuminate this chronological stratum and access full
                    archival records.
                  </p>
                  <button
                    type="button"
                    onClick={() => onUnlockEra(activeEra.id)}
                    className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] transition-colors"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Unlock Chapter {activeEra.roman}</span>
                  </button>
                </div>
              )}
            </div>

            <div className="p-4 md:px-6 border-t border-[#C6A15B]/15 flex flex-wrap items-center justify-between gap-3 text-xs text-[#C9BBA5]/80">
              <span className="italic font-display text-[#C9BBA5]">{activeEra.imageCaption}</span>
              <span className="tabular-nums uppercase tracking-[0.12em] text-[#E9C178]">
                {activeEra.elevation} · {activeEra.coordinates}
              </span>
            </div>
          </div>

          {/* Architectural Note & Milestones */}
          <div className="bg-[#151515] border border-[#C6A15B]/18 rounded-sm p-6 md:p-8 space-y-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
                Structural & Geological Context
              </p>
              <p className="text-sm md:text-base text-[#F5EBDD] leading-relaxed mt-2">
                {activeEra.architecturalNote}
              </p>
            </div>

            <div className="border-t border-[#C6A15B]/15 pt-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B] mb-4">
                Key Chronological Milestones
              </p>
              <div className="space-y-4">
                {activeEra.milestones.map((m) => (
                  <div
                    key={m.year}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 pb-4 border-b border-[#C6A15B]/10 last:border-b-0 last:pb-0"
                  >
                    <div className="sm:col-span-3 font-display text-sm text-[#E9C178] tabular-nums">
                      {m.year}
                    </div>
                    <div className="sm:col-span-9">
                      <p className="text-sm font-semibold text-[#F5EBDD]">{m.title}</p>
                      <p className="text-xs leading-relaxed text-[#C9BBA5]/80 mt-0.5">
                        {m.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Narrative Dossier & Bilingual Transcript */}
        <div className="lg:col-span-5 bg-[#151515] border border-[#C6A15B]/20 rounded-sm p-6 md:p-8 space-y-6 spotlight-vignette">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
                {activeEra.eraKicker}
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-medium text-[#F5EBDD] mt-1">
                {activeEra.title}
              </h2>
              <p className="text-sm text-[#C9BBA5] mt-1">{activeEra.subtitle}</p>
            </div>
            <span className="font-display text-xl text-[#E9C178] tabular-nums shrink-0">
              {activeEra.yearLabel}
            </span>
          </div>

          <div className="space-y-4 border-t border-[#C6A15B]/15 pt-5">
            <p className="text-base leading-[1.75] text-[#F5EBDD]">{activeEra.lead}</p>
            {activeEra.narrative.map((para, i) => (
              <p key={i} className="text-sm md:text-[15px] leading-[1.75] text-[#C9BBA5]/90">
                {para}
              </p>
            ))}
          </div>

          {/* Bilingual Voiceover Excerpt */}
          <div className="border-t border-[#C6A15B]/15 pt-5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
                Documentary Voiceover Transcript
              </p>
              <div className="inline-flex border border-[#C6A15B]/25 rounded-sm overflow-hidden">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    lang === 'en'
                      ? 'bg-[#C6A15B] text-[#101010]'
                      : 'text-[#C9BBA5] hover:text-[#F5EBDD]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('es')}
                  className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    lang === 'es'
                      ? 'bg-[#C6A15B] text-[#101010]'
                      : 'text-[#C9BBA5] hover:text-[#F5EBDD]'
                  }`}
                >
                  ES
                </button>
              </div>
            </div>

            <div className="bg-[#101010] border border-[#C6A15B]/15 rounded-sm p-4 space-y-2">
              {activeEra.transcript[lang].map((line, idx) => (
                <p key={idx} className="text-xs md:text-sm leading-relaxed text-[#C9BBA5]">
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onPlayNarration(activeEra.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] bg-[#A75E42] text-[#F5EBDD] rounded-sm hover:bg-[#A75E42]/90 transition-colors whitespace-nowrap"
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>Play Audio Chapter</span>
            </button>

            <button
              type="button"
              onClick={() => onInspectEraArtifacts(activeEra.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] border border-[#C6A15B] text-[#F5EBDD] rounded-sm hover:bg-[#A75E42]/15 transition-colors whitespace-nowrap"
            >
              <span>Inspect Era Specimens</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#E9C178]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
