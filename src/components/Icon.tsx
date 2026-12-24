import React from 'react';

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
  ariaHidden?: boolean;
}

export function Icon({
  name,
  className = '',
  filled = false,
  ariaHidden = true,
}: IconProps) {
  return (
    <span
      className={`material-symbols-outlined select-none ${className}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      aria-hidden={ariaHidden}
    >
      {name}
    </span>
  );
}
