import { ArrowLeftRight } from 'lucide-react';
import { useState } from 'react';
import { ResilientImage } from './ResilientImage';

interface ComparisonPreset {
  id: string;
  label: string;
  title: string;
  description: string;
  beforeLabel: string;
  beforeSub: string;
  beforeImage: string;
  afterLabel: string;
  afterSub: string;
  afterImage: string;
}

const COMPARISON_PRESETS: ComparisonPreset[] = [
  {
    id: 'castle-evolution',
    label: 'Fortaleza y Castillo-Palacio',
    title: 'De la Torre Medieval al Conjunto Renacentista',
    description:
      'Desliza el divisor para comparar la defensa medieval y su torre del siglo XII con la silueta del Castillo-Palacio transformado en el siglo XVI sobre el peñón.',
    beforeLabel: 'Reconstrucción Medieval · Torre S. XII',
    beforeSub: 'Control estratégico entre Córdoba y Granada',
    beforeImage: '/src/assets/images/recon_andalus_fortress_1795717847535.jpg',
    afterLabel: 'Castillo-Palacio Actual · S. XII y XVI',
    afterSub: 'Fotografía real sobre el espolón rocoso',
    afterImage: '/images/zuheros/zuheros-castillo-vista-general.jpg',
  },
  {
    id: 'urban-architecture',
    label: 'Trazado Urbano y Vivienda',
    title: 'Del Trazado Islámico a las Viviendas y Patios',
    description:
      'Compara la trama irregular de origen islámico adaptada a la pendiente con la arquitectura tradicional de piedra, ladrillo y patios interiores.',
    beforeLabel: 'Trazado Irregular · Origen Islámico',
    beforeSub: 'Calle Cerrillo adaptada a la pendiente',
    beforeImage: '/images/zuheros/zuheros-calle-003.jpg',
    afterLabel: 'Viviendas · Piedra, Ladrillo y Patios',
    afterSub: 'Expansión desde el siglo XVIII',
    afterImage: '/images/zuheros/zuheros-corner-facade.jpg',
  },
];

export function ArchitectureComparisonSlider() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(50);

  const preset = COMPARISON_PRESETS[presetIdx];

  return (
    <div className="bg-[#151515] border border-[#C6A15B]/25 rounded-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-[#C6A15B]/15 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9C178]">
            Comparativa Visual Arquitectónica
          </p>
          <h3 className="font-display text-lg sm:text-xl font-medium text-[#F5EBDD] mt-0.5">
            {preset.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {COMPARISON_PRESETS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setPresetIdx(idx);
                setSplitPct(50);
              }}
              className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-sm border transition-colors cursor-pointer ${
                idx === presetIdx
                  ? 'bg-[#C6A15B] border-[#C6A15B] text-[#101010]'
                  : 'bg-[#101010] border-[#C6A15B]/25 text-[#C9BBA5] hover:border-[#E9C178]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Split Comparison Viewport */}
      <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#0D0D0D] select-none">
        {/* Right / After Image (Full background) */}
        <ResilientImage
          src={preset.afterImage}
          alt={preset.afterLabel}
          fallbackTitle={preset.afterLabel}
          className="absolute inset-0 w-full h-full object-cover documentary-grade"
        />

        {/* Left / Before Image (Clipped by splitPct) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          <ResilientImage
            src={preset.beforeImage}
            alt={preset.beforeLabel}
            fallbackTitle={preset.beforeLabel}
            className="w-full h-full object-cover documentary-grade"
          />
        </div>

        {/* Bottom scrim for readable captions */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#101010]/90 to-transparent pointer-events-none"
        />

        {/* Vertical Brass Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-0.5 bg-[#E9C178] shadow-[0_0_12px_rgba(233,193,120,0.65)] pointer-events-none"
          style={{ left: `${splitPct}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#151515] border-2 border-[#E9C178] flex items-center justify-center text-[#E9C178] shadow-lg">
            <ArrowLeftRight className="w-4 h-4" />
          </div>
        </div>

        {/* Interactive Full-Area Range Input for Mouse, Touch, and Keyboard */}
        <input
          type="range"
          min={5}
          max={95}
          value={splitPct}
          onChange={(e) => setSplitPct(Number(e.target.value))}
          aria-label="Deslizador de comparativa arquitectónica"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />

        {/* Left / Right Corner Labels */}
        <div className="absolute bottom-3 left-4 pointer-events-none z-10 bg-[#101010]/85 border border-[#C6A15B]/25 px-3 py-1.5 rounded-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#E9C178]">
            {preset.beforeLabel}
          </p>
          <p className="text-[10px] text-[#C9BBA5] hidden sm:block">
            {preset.beforeSub}
          </p>
        </div>

        <div className="absolute bottom-3 right-4 text-right pointer-events-none z-10 bg-[#101010]/85 border border-[#C6A15B]/25 px-3 py-1.5 rounded-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#F5EBDD]">
            {preset.afterLabel}
          </p>
          <p className="text-[10px] text-[#C9BBA5] hidden sm:block">
            {preset.afterSub}
          </p>
        </div>
      </div>

      <div className="px-5 py-3 bg-[#101010]/60 flex flex-wrap items-center justify-between gap-2 text-xs text-[#C9BBA5]">
        <p>{preset.description}</p>
        <span className="text-[11px] text-[#E9C178] tabular-nums shrink-0">
          Divisor: {splitPct}%
        </span>
      </div>
    </div>
  );
}
