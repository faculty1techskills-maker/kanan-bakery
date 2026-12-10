import { useState } from 'react';

interface BakeryImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function BakeryImage({ src, alt, className = '' }: BakeryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-secondary-container via-surface-container to-pastel-peach text-primary p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
          bakery_dining
        </span>
        <span className="font-title text-body-sm text-deep-cocoa line-clamp-2">{alt}</span>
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
