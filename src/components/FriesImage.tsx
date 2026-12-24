import { useState } from 'react';

interface FriesImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function FriesImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: FriesImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-container-high text-light-on-surface-variant ${className}`}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="text-light-tertiary opacity-80"
        >
          <path
            d="M11 16L9.5 6.5M16 15V5M21 15L22.5 5.5M25.5 16L27.5 7.5"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M8 15H28L25.6 29.5C25.3 31 24 32 22.5 32H13.5C12 32 10.7 31 10.4 29.5L8 15Z"
            fill="#D92B1C"
            fillOpacity="0.9"
          />
          <circle cx="18" cy="23" r="3" fill="#FFC72C" />
        </svg>
        {fallbackLabel && (
          <span className="text-label-sm px-2 text-center truncate max-w-full">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
