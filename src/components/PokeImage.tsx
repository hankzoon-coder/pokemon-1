import { useEffect, useState } from 'react';

interface PokeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function PokeImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackLabel,
}: PokeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-xl bg-slate-100 border border-slate-200 text-slate-500 p-2 text-center ${className}`}
        aria-label={alt}
      >
        <svg
          viewBox="0 0 40 40"
          className="w-8 h-8 mb-1 text-slate-400"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="2.5" />
          <path d="M3 20h11M26 20h11" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="20" cy="20" r="5" stroke="currentColor" strokeWidth="2.5" />
        </svg>
        {fallbackLabel && (
          <span className="text-[11px] font-semibold text-slate-500 truncate max-w-full">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
