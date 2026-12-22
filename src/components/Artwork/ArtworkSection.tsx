import React, { useState } from 'react';
import { Artwork } from '../../types';
import { ArtworkModal } from './ArtworkModal';

interface ArtworkSectionProps {
  artworks: Artwork[];
}

export const ArtworkSection: React.FC<ArtworkSectionProps> = ({ artworks }) => {
  const [activeArtwork, setActiveArtwork] = useState<Artwork | null>(null);

  if (!artworks || artworks.length === 0) {
    return null;
  }

  return (
    <section
      id="artworks-section"
      className="relative w-full border-t border-[#222222] py-24 lg:py-32"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Structure: Label + Main Heading */}
        <div className="mb-14 lg:mb-20">
          <div className="font-sans text-xs uppercase tracking-[0.22em] text-goldtint font-medium mb-3">
            Selected Works
          </div>
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-[#222222] pb-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-alabaster tracking-tight font-normal">
                Curated Artworks
              </h2>
              <div className="font-sans text-xs uppercase tracking-[0.16em] text-goldtint mt-2 font-medium">
                Studio Archive &amp; Sculpture
              </div>
            </div>
            <div className="font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant">
              Badagry, Lagos State, Nigeria
            </div>
          </div>
          <p className="mt-5 text-base sm:text-lg text-on-surface-variant max-w-xl font-normal leading-relaxed">
            A curated selection of sculptural pieces, textured paintings, and material studies documenting Atiku Kamal Sewanu’s artistic discipline.
          </p>
        </div>

        {/* Structured 2-Column Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {artworks.map((artwork) => (
            <div
              key={artwork.id}
              onClick={() => setActiveArtwork(artwork)}
              className="card-solid-physical group cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between select-none overflow-hidden"
            >
              {/* Image Container with Consistent Aspect Ratio & Protection */}
              <div
                className="overflow-hidden aspect-[4/3] bg-[#0c0c0c] relative select-none rounded-t-xl"
                onContextMenu={(e) => e.preventDefault()}
              >
                <img
                  src={artwork.imageUrl}
                  alt={artwork.title}
                  loading="lazy"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onContextMenu={(e) => e.preventDefault()}
                  className="w-full h-full object-cover filter contrast-[1.02] brightness-95 transition-transform duration-700 ease-out group-hover:scale-[1.02] pointer-events-none select-none"
                />

                {/* Visible Subtle Watermark - Center Diagonal */}
                <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center overflow-hidden">
                  <span className="text-white/20 font-sans text-xs sm:text-sm tracking-[0.3em] uppercase -rotate-12 select-none font-medium">
                    ATIKU KAMAL SEWANU
                  </span>
                </div>

                {/* Visible Watermark Badge - Bottom Left */}
                <div className="absolute bottom-3 left-3 pointer-events-none select-none z-10 flex items-center gap-1.5 px-3 py-1.5 bg-black/80 backdrop-blur-xs border border-white/15 text-[10px] font-sans uppercase tracking-[0.18em] text-white/95 rounded-lg shadow-md">
                  <span>© ATIKU KAMAL SEWANU</span>
                </div>

                {/* Examine Plate Action Badge - Solid Tactile Pill */}
                <div className="btn-solid-secondary absolute top-3 right-3 font-sans text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-lg text-alabaster opacity-0 group-hover:opacity-100 transition-all pointer-events-none shadow-lg">
                  Examine Plate ↗
                </div>

                {/* Transparent Interaction Shield */}
                <div className="absolute inset-0 cursor-pointer pointer-events-auto" />
              </div>

              {/* Artwork Metadata */}
              <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-between border-t border-[#222222]">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl sm:text-2xl text-alabaster tracking-tight font-normal">
                      {artwork.title}
                    </h3>
                    <span className="font-sans text-xs text-goldtint font-medium">
                      {artwork.year}
                    </span>
                  </div>
                  <div className="font-sans text-xs uppercase tracking-[0.14em] text-on-surface-variant mt-1.5">
                    {artwork.medium}
                  </div>
                  <p className="mt-3 text-sm text-on-surface-variant font-normal leading-[1.7] line-clamp-2">
                    {artwork.curatorialNote}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#222222]/70 flex items-center justify-between text-xs font-sans">
                  <span className="text-on-surface-variant group-hover:text-alabaster transition-colors uppercase tracking-[0.12em]">
                    Examine archival plate
                  </span>
                  <span className="w-6 h-6 rounded-md bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-goldtint shadow-xs">
                    ↗
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section Action */}
        <div className="mt-16 pt-8 border-t border-[#222222] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="font-sans text-xs uppercase tracking-[0.14em] text-on-surface-variant">
            Inquiries for private collections &amp; institutional exhibitions
          </span>
          <a
            href="#inquiry"
            className="btn-solid-secondary inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-sans text-xs uppercase tracking-[0.16em] text-alabaster hover:text-goldtint cursor-pointer font-medium"
          >
            <span>Inquire About Available Works</span>
            <span>→</span>
          </a>
        </div>
      </div>

      {/* Lightbox / High-Resolution View Modal */}
      <ArtworkModal artwork={activeArtwork} onClose={() => setActiveArtwork(null)} />
    </section>
  );
};
