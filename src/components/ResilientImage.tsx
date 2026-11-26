import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Archival Plate',
  fallbackSubtitle = 'Zuheros Collection',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1A17] via-[#151515] to-[#101010] border border-[#C6A15B]/20 p-6 text-center ${className}`}
      >
        <Landmark className="w-8 h-8 text-[#C6A15B]/60 mb-3" strokeWidth={1.25} />
        <p className="font-display text-base text-[#F5EBDD]">{fallbackTitle}</p>
        <p className="text-xs uppercase tracking-[0.14em] text-[#C9BBA5]/70 mt-1">
          {fallbackSubtitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
