import { Headphones } from 'lucide-react';
import { ARCHIVE_CHRONICLES, ERAS } from '../data/exhibitionData';
import { ResilientImage } from './ResilientImage';

interface ArchiveViewProps {
  onPlayNarration: (eraId: string) => void;
  onSelectEra: (eraId: string) => void;
}

export function ArchiveView({ onPlayNarration, onSelectEra }: ArchiveViewProps) {
  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-12 py-8 md:py-12 pb-28 space-y-16">
      {/* Header */}
      <div className="border-b border-[#C6A15B]/20 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
            Institutional Monographs · Archival Dossiers
          </p>
          <h1 className="font-display text-3xl md:text-[40px] md:leading-[48px] font-medium text-[#F5EBDD] mt-1">
            Historical Chronicles of Zuheros
          </h1>
        </div>
        <p className="text-xs uppercase tracking-[0.12em] text-[#C9BBA5]/75">
          Bilingual Documentary Collection · ES / EN
        </p>
      </div>

      {/* Long-form Asymmetric Monographs */}
      <div className="space-y-20">
        {ARCHIVE_CHRONICLES.map((chronicle, index) => (
          <article
            key={chronicle.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-16 border-b border-[#C6A15B]/15 last:border-b-0"
          >
            {/* 70% Main Essay Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
                  {chronicle.volume}
                </p>
                <h2 className="font-display text-2xl md:text-4xl font-medium text-[#F5EBDD] text-balance">
                  {chronicle.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#C9BBA5]/75 pt-1">
                  <span>{chronicle.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{chronicle.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{chronicle.readingTime}</span>
                </div>
              </div>

              <div className="space-y-5 max-w-2xl">
                {chronicle.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-base leading-[1.8] text-[#C9BBA5] ${
                      pIdx === 0
                        ? 'first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:text-[#E9C178] first-letter:float-left first-letter:mr-3 first-letter:mt-1 text-[#F5EBDD]'
                        : ''
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <blockquote className="py-5 border-y border-[#C6A15B]/20 max-w-2xl">
                <p className="font-display italic text-xl md:text-2xl text-[#F5EBDD] leading-relaxed">
                  “{chronicle.pullQuote}”
                </p>
              </blockquote>

              <p className="text-xs text-[#C9BBA5]/65 max-w-2xl leading-relaxed">
                <sup className="text-[#E9C178] mr-1">{index + 1}</sup>
                {chronicle.footnote}
              </p>
            </div>

            {/* 30% Margin Figure & Audio Launch Callout */}
            <aside className="lg:col-span-4 space-y-6">
              <figure className="bg-[#151515] border border-[#C6A15B]/20 rounded-sm overflow-hidden">
                <div className="aspect-[4/3] bg-[#101010]">
                  <ResilientImage
                    src={chronicle.image}
                    alt={chronicle.title}
                    fallbackTitle={chronicle.title}
                    fallbackSubtitle={chronicle.volume}
                    className="w-full h-full object-cover documentary-grade"
                  />
                </div>
                <figcaption className="p-4 font-display italic text-xs text-[#C9BBA5]/85 border-t border-[#C6A15B]/15">
                  {chronicle.figureCaption}
                </figcaption>
              </figure>

              <div className="bg-[#151515] border border-[#C6A15B]/18 rounded-sm p-5 space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
                  Companion Audio Dossier
                </p>
                <p className="text-sm text-[#F5EBDD] font-display">
                  {ERAS[index === 0 ? 1 : 3].audioTitle}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onPlayNarration(ERAS[index === 0 ? 1 : 3].id)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.1em] bg-[#A75E42] text-[#F5EBDD] rounded-sm hover:bg-[#A75E42]/90 transition-colors"
                  >
                    <Headphones className="w-3.5 h-3.5" />
                    <span>Listen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectEra(ERAS[index === 0 ? 1 : 3].id)}
                    className="inline-flex items-center px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] border border-[#C6A15B]/40 text-[#F5EBDD] rounded-sm hover:border-[#C6A15B] transition-colors"
                  >
                    Open Era
                  </button>
                </div>
              </div>
            </aside>
          </article>
        ))}
      </div>
    </div>
  );
}
