import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SalonImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Saloon Glow',
  loading = 'eager',
}: SalonImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#DBEAFE] via-[#EFF6FF] to-[#BFDBFE] text-[#103EA5] p-6 text-center"
      >
        <Sparkles className="w-8 h-8 mb-3 opacity-80" aria-hidden="true" />
        <p className="font-display font-semibold text-base text-[#0D1B35]">{fallbackTitle}</p>
        <p className="text-xs text-[#4B5F7C] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
