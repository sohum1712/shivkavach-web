import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'શિવકવચ સુરક્ષા કવચ',
  fallbackIcon = 'verified_user',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-royal-purple via-deep-purple to-royal-purple text-accent-yellow p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-headline text-label-md text-cloud-white">{fallbackTitle}</span>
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
