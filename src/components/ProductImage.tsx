import { useState } from 'react';

interface ProductImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export function ProductImage({
  src,
  alt,
  className = 'w-12 h-12 rounded-md object-cover shrink-0 border border-outline-variant',
  fallbackIcon = 'egg_alt',
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        aria-hidden="true"
        className={`${className} bg-surface-container flex items-center justify-center text-primary/70`}
      >
        <span className="material-symbols-outlined text-[20px]">{fallbackIcon}</span>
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
