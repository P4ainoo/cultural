import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ArtifactSpecimen } from '../data/exhibitionData';
import { ResilientImage } from './ResilientImage';

interface SpecimenModalProps {
  specimen: ArtifactSpecimen | null;
  allSpecimens: ArtifactSpecimen[];
  onClose: () => void;
  onSelectSpecimen: (specimen: ArtifactSpecimen) => void;
}

export function SpecimenModal({
  specimen,
  allSpecimens,
  onClose,
  onSelectSpecimen,
}: SpecimenModalProps) {
  const [zoomLevel, setZoomLevel] = useState<1 | 1.5 | 2>(1);
  const [lang, setLang] = useState<'en' | 'es'>('en');

  useEffect(() => {
    setZoomLevel(1);
  }, [specimen?.id]);

  useEffect(() => {
    if (!specimen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [specimen, onClose]);

  if (!specimen) return null;

  const currentIndex = allSpecimens.findIndex((s) => s.id === specimen.id);
  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + allSpecimens.length) % allSpecimens.length;
    onSelectSpecimen(allSpecimens[prevIdx]);
  };
  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % allSpecimens.length;
    onSelectSpecimen(allSpecimens[nextIdx]);
  };

  const toggleZoom = () => {
    setZoomLevel((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="specimen-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#101010]/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#1C1A17] border border-[#C6A15B]/30 rounded-sm specimen-elevation"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#1C1A17]/95 backdrop-blur-md border-b border-[#C6A15B]/18">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9C178] tabular-nums">
              {specimen.accessionNumber}
            </span>
            <span aria-hidden="true" className="text-[#C9BBA5]/40">
              ·
            </span>
            <span className="text-xs text-[#C9BBA5]">{specimen.category}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous specimen"
              className="inline-flex items-center justify-center w-9 h-9 border border-[#C6A15B]/25 text-[#F5EBDD] rounded-sm hover:border-[#C6A15B] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next specimen"
              className="inline-flex items-center justify-center w-9 h-9 border border-[#C6A15B]/25 text-[#F5EBDD] rounded-sm hover:border-[#C6A15B] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close specimen inspection"
              className="inline-flex items-center justify-center w-9 h-9 border border-[#C6A15B]/25 text-[#F5EBDD] rounded-sm hover:border-[#C6A15B] hover:bg-[#A75E42]/20 transition-colors ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Modal Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Zoomable Specimen Plate */}
          <div className="lg:col-span-7 bg-[#101010] p-5 md:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C6A15B]/15">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#C6A15B]/15 bg-[#0e0e0e]">
              <ResilientImage
                src={specimen.image}
                alt={specimen.title}
                fallbackTitle={specimen.title}
                fallbackSubtitle={specimen.accessionNumber}
                className="w-full h-full object-cover documentary-grade transition-transform duration-300"
              />
              {zoomLevel > 1 && (
                <div
                  className="absolute inset-0 pointer-events-none transition-transform duration-300"
                  style={{ transform: `scale(${zoomLevel})` }}
                >
                  <ResilientImage
                    src={specimen.image}
                    alt=""
                    className="w-full h-full object-cover documentary-grade"
                  />
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="font-display italic text-xs text-[#C9BBA5]/85">{specimen.caption}</p>
              <button
                type="button"
                onClick={toggleZoom}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] border border-[#C6A15B]/35 text-[#E9C178] rounded-sm hover:border-[#C6A15B] transition-colors whitespace-nowrap"
              >
                {zoomLevel > 1 ? (
                  <ZoomOut className="w-3.5 h-3.5" />
                ) : (
                  <ZoomIn className="w-3.5 h-3.5" />
                )}
                <span className="tabular-nums">Zoom {zoomLevel}×</span>
              </button>
            </div>
          </div>

          {/* Right: Accession Metadata Grid & Curatorial Notes */}
          <div className="lg:col-span-5 p-6 md:p-8 space-y-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
                {specimen.periodLabel} · {specimen.yearLabel}
              </p>
              <h2
                id="specimen-modal-title"
                className="font-display text-2xl md:text-3xl font-medium text-[#F5EBDD] mt-1.5"
              >
                {specimen.title}
              </h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C9BBA5]/70">
                  Curatorial Note
                </span>
                <div className="inline-flex border border-[#C6A15B]/25 rounded-sm overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
                      lang === 'en' ? 'bg-[#C6A15B] text-[#101010]' : 'text-[#C9BBA5]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('es')}
                    className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
                      lang === 'es' ? 'bg-[#C6A15B] text-[#101010]' : 'text-[#C9BBA5]'
                    }`}
                  >
                    ES
                  </button>
                </div>
              </div>
              <p className="text-sm leading-[1.75] text-[#F5EBDD]/90">
                {specimen.description[lang]}
              </p>
            </div>

            {/* Museum Accession Metadata Definition List */}
            <dl className="border-t border-[#C6A15B]/18 divide-y divide-[#C6A15B]/12 text-xs">
              <div className="py-3 grid grid-cols-3 gap-2">
                <dt className="uppercase tracking-[0.1em] text-[#C9BBA5]/65">Accession</dt>
                <dd className="col-span-2 text-[#F5EBDD] tabular-nums font-medium">
                  {specimen.accessionNumber}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-2">
                <dt className="uppercase tracking-[0.1em] text-[#C9BBA5]/65">Chronology</dt>
                <dd className="col-span-2 text-[#F5EBDD] tabular-nums">{specimen.yearLabel}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-2">
                <dt className="uppercase tracking-[0.1em] text-[#C9BBA5]/65">Medium</dt>
                <dd className="col-span-2 text-[#F5EBDD]">{specimen.material}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-2">
                <dt className="uppercase tracking-[0.1em] text-[#C9BBA5]/65">Dimensions</dt>
                <dd className="col-span-2 text-[#F5EBDD] tabular-nums">{specimen.dimensions}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-2">
                <dt className="uppercase tracking-[0.1em] text-[#C9BBA5]/65">Provenance</dt>
                <dd className="col-span-2 text-[#C9BBA5] leading-relaxed">
                  {specimen.provenance}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
