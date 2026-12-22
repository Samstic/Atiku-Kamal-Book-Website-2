import React, { useState, useEffect } from 'react';
import { HeroImage } from '../../types';

interface ImageCrossfadeProps {
  images: HeroImage[];
  intervalMs?: number;
  transitionDurationMs?: number;
}

export const ImageCrossfade: React.FC<ImageCrossfadeProps> = ({
  images,
  intervalMs = 6500,
  transitionDurationMs = 2000,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [images.length, intervalMs, prefersReducedMotion]);

  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {images.map((image, idx) => {
        const isCurrent = idx === currentIndex;
        return (
          <div
            key={image.id}
            className="absolute inset-0 w-full h-full"
            style={{
              opacity: isCurrent ? 1 : 0,
              transition: prefersReducedMotion
                ? 'opacity 0.2s linear'
                : `opacity ${transitionDurationMs}ms cubic-bezier(0.4, 0.0, 0.2, 1)`,
              willChange: 'opacity',
            }}
          >
            <img
              src={image.url}
              alt={image.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              className="w-full h-full object-cover object-center filter contrast-[1.04] brightness-[0.72]"
            />
          </div>
        );
      })}

      {/* Minimum overlay required for contrast without muddying photography */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-[#0e0e0e]/50 to-[#0e0e0e]/70" />
      <div className="absolute inset-0 bg-radial from-transparent via-[#0e0e0e]/30 to-[#0e0e0e]/80" />

      {/* Subtle bottom environmental credit indicator */}
      <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-12 z-10 pointer-events-auto">
        <div className="flex items-center space-x-3 bg-[#121212]/85 border border-[#2c2c2c] px-3.5 py-2 backdrop-blur-md font-sans text-xs text-limestone rounded-[3px] shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-goldtint"></span>
          <span className="font-medium text-alabaster">{images[currentIndex]?.caption}</span>
          <span className="text-[#444444]">·</span>
          <span className="text-on-surface-variant font-normal">
            {images[currentIndex]?.location || 'Studio Archive'}
          </span>
        </div>
      </div>
    </div>
  );
};
