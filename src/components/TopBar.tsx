import { Menu, Play, X } from 'lucide-react';
import { useState } from 'react';
import { AppMode } from '../data/documentaryData';

interface TopBarProps {
  activeMode: AppMode;
  onNavigate: (mode: AppMode) => void;
  onStartDocumentary: () => void;
}

const NAV_ITEMS: { id: AppMode; label: string }[] = [
  { id: 'documentary', label: 'Documental' },
  { id: 'castle3d', label: 'Castillo 3D' },
  { id: 'exploration', label: 'Exploración' },
  { id: 'context', label: 'Contexto' },
];

export function TopBar({
  activeMode,
  onNavigate,
  onStartDocumentary,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (mode: AppMode) => {
    onNavigate(mode);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#151515]/95 border-b border-[#C6A15B]/20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('documentary')}
          className="font-display text-xl md:text-2xl font-semibold tracking-tight text-[#F5EBDD] hover:text-[#E9C178] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178] rounded-sm cursor-pointer"
        >
          Zuheros
        </button>

        {/* Zone 2: 4 single-line Spanish navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178] rounded-sm cursor-pointer ${
                  isActive
                    ? 'text-[#E9C178]'
                    : 'text-[#C9BBA5] hover:text-[#F5EBDD]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C6A15B]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onStartDocumentary();
              setMobileOpen(false);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] bg-[#C6A15B] text-[#101010] rounded-sm hover:bg-[#E9C178] hover:shadow-[0_0_16px_rgba(198,161,91,0.4)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EBDD] cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Ver Documental</span>
          </button>

          <button
            type="button"
            aria-label={
              mobileOpen
                ? 'Cerrar menú de navegación'
                : 'Abrir menú de navegación'
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#F5EBDD] border border-[#C6A15B]/25 rounded-sm hover:border-[#C6A15B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C178]"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden bg-[#151515] border-t border-[#C6A15B]/15 px-5 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left py-2.5 px-3 text-sm font-medium rounded-sm transition-colors ${
                  isActive
                    ? 'bg-[#C6A15B]/12 text-[#E9C178]'
                    : 'text-[#C9BBA5] hover:text-[#F5EBDD] hover:bg-[#1C1B1B]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
