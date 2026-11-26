import { Search, ZoomIn } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ArtifactCategory, ArtifactSpecimen, ERAS } from '../data/exhibitionData';
import { ResilientImage } from './ResilientImage';

interface ArtifactsViewProps {
  artifacts: ArtifactSpecimen[];
  initialEraFilter: string | null;
  onClearEraFilter: () => void;
  onSelectSpecimen: (specimen: ArtifactSpecimen) => void;
}

const CATEGORIES: ArtifactCategory[] = [
  'All',
  'Prehistory',
  'Al-Andalus',
  'Medieval',
  'Ethnography',
];

export function ArtifactsView({
  artifacts,
  initialEraFilter,
  onClearEraFilter,
  onSelectSpecimen,
}: ArtifactsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ArtifactCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArtifacts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return artifacts.filter((item) => {
      if (initialEraFilter && item.eraId !== initialEraFilter) {
        return false;
      }
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.accessionNumber.toLowerCase().includes(query) ||
        item.material.toLowerCase().includes(query) ||
        item.periodLabel.toLowerCase().includes(query) ||
        item.description.en.toLowerCase().includes(query)
      );
    });
  }, [artifacts, initialEraFilter, selectedCategory, searchQuery]);

  const activeEraName = initialEraFilter
    ? ERAS.find((e) => e.id === initialEraFilter)?.title
    : null;

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    onClearEraFilter();
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 md:px-12 py-8 md:py-12 pb-28 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#C6A15B]/20 pb-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
            Permanent Collection · Municipal & Cave Catalog
          </p>
          <h1 className="font-display text-3xl md:text-[40px] md:leading-[48px] font-medium text-[#F5EBDD] mt-1">
            Archaeological & Cultural Specimens
          </h1>
        </div>
        <p className="text-xs uppercase tracking-[0.12em] text-[#C9BBA5]/80 tabular-nums">
          Showing {filteredArtifacts.length} of {artifacts.length} Catalogued Items
        </p>
      </div>

      {/* Curatorial Search & Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Interactive Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter specimens by era category">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] rounded-sm border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178] ${
                  isActive
                    ? 'bg-[#C6A15B] border-[#C6A15B] text-[#101010]'
                    : 'bg-[#151515] border-[#C6A15B]/20 text-[#C9BBA5] hover:border-[#C6A15B]/50 hover:text-[#F5EBDD]'
                }`}
              >
                {category}
              </button>
            );
          })}

          {activeEraName && (
            <button
              type="button"
              onClick={onClearEraFilter}
              className="px-3.5 py-2 text-xs font-medium rounded-sm border border-[#A75E42] bg-[#A75E42]/15 text-[#FFB59A] hover:bg-[#A75E42]/25 transition-colors whitespace-nowrap shrink-0"
            >
              Era: {activeEraName} ×
            </button>
          )}
        </div>

        {/* Bottom-line Border Curatorial Search Field */}
        <div className="relative w-full lg:w-80">
          <Search
            className="w-4 h-4 text-[#C9BBA5]/60 absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search accession, material, or title..."
            aria-label="Search museum artifacts"
            className="w-full bg-transparent pl-7 pr-2 py-2 text-sm text-[#F5EBDD] placeholder:text-[#C9BBA5]/40 border-b border-[#C9BBA5]/50 focus:border-[#E9C178] focus:shadow-[0_2px_8px_rgba(233,193,120,0.2)] focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Specimen Grid */}
      {filteredArtifacts.length === 0 ? (
        <div className="bg-[#151515] border border-[#C6A15B]/18 rounded-sm p-12 text-center space-y-4">
          <p className="font-display text-2xl text-[#F5EBDD]">No Specimens Match Your Query</p>
          <p className="text-sm text-[#C9BBA5]/80 max-w-md mx-auto">
            Try clearing the search terms or switching back to all chronological categories.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredArtifacts.map((specimen) => (
            <article
              key={specimen.id}
              className="group bg-[#151515] border border-[#C6A15B]/18 rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#C6A15B]/50 transition-colors"
            >
              <button
                type="button"
                onClick={() => onSelectSpecimen(specimen)}
                className="text-left flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E9C178]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101010]">
                  <ResilientImage
                    src={specimen.image}
                    alt={specimen.title}
                    fallbackTitle={specimen.title}
                    fallbackSubtitle={specimen.accessionNumber}
                    className="w-full h-full object-cover documentary-grade transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#151515]/80 via-transparent to-transparent opacity-80"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#E9C178] opacity-0 group-hover:opacity-100 transition-opacity bg-[#101010]/85 px-2.5 py-1 rounded-sm border border-[#C6A15B]/30">
                    <ZoomIn className="w-3 h-3" />
                    <span>Inspect</span>
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    {/* Zero-pill unboxed metadata */}
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#C6A15B] tabular-nums">
                      {specimen.accessionNumber} · {specimen.yearLabel}
                    </p>
                    <h2 className="font-display text-lg font-medium text-[#F5EBDD] mt-1.5 group-hover:text-[#E9C178] transition-colors">
                      {specimen.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-[#C9BBA5]/80 mt-2 line-clamp-3">
                      {specimen.description.en}
                    </p>
                  </div>

                  <p className="text-[11px] text-[#C9BBA5]/60 pt-3 border-t border-[#C6A15B]/12">
                    {specimen.category} · {specimen.periodLabel}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
