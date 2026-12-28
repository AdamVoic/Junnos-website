import { useState } from 'react';
import { PawPrint } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync';
  fallbackTitle?: string;
}

export function SalonImage({
  src,
  alt,
  width = 1200,
  height = 900,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fallbackTitle,
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#EFE8DB] text-[#5F5A52] p-6 text-center ${className}`}
      >
        <PawPrint className="w-8 h-8 text-[#879C86]" strokeWidth={1.6} aria-hidden="true" />
        <span className="text-sm font-medium text-[#302D29]">
          {fallbackTitle ?? 'Iliustracinis vaizdas'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
