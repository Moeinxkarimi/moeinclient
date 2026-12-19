import { useState } from 'react';

export function MoeinLogoMark({ className = 'w-5 h-5 text-on-surface', showDot = true }: { className?: string; showDot?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2L13.8 4.4L12 6.6L10.2 4.4L12 2.2Z" />
      <path d="M3.5 19.5V5.5H7.7L12 11.8L16.3 5.5H20.5V19.5H16.8V11.2L12.9 16.8H11.1L7.2 11.2V19.5H3.5Z" />
      {showDot && <circle cx="17.5" cy="6.5" r="1.4" className="text-subtle-cyan" fill="currentColor" />}
    </svg>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-secondary via-primary-container/40 to-surface-elevated text-on-surface-variant p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-3xl text-subtle-cyan mb-1" aria-hidden="true">
          deployed_code
        </span>
        {fallbackLabel && <span className="font-title text-label-sm text-center">{fallbackLabel}</span>}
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
