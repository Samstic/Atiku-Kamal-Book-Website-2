import React from 'react';
import { AuthorData, BookData, HeroImage } from '../../types';
import { ImageCrossfade } from './ImageCrossfade';

interface HeroProps {
  heroImages: HeroImage[];
  book: BookData;
  author: AuthorData;
}

export const Hero: React.FC<HeroProps> = ({ heroImages, book, author }) => {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[92vh] sm:min-h-screen flex flex-col justify-between pt-28 sm:pt-36 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Cinematic Dissolving Background Images */}
      <ImageCrossfade images={heroImages} intervalMs={6500} transitionDurationMs={2000} />

      {/* Hero Top Metadata Flag */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#222222]/80">
          <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-lg bg-[#141414]/90 border border-[#262626] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_6px_rgba(0,0,0,0.5)]">
            <span className="w-2 h-2 rounded-full bg-signal-live shadow-[0_0_6px_rgba(16,185,129,0.8)]"></span>
            <span className="font-sans text-xs uppercase tracking-[0.18em] text-limestone font-medium">
              Official Monograph &amp; Archive
            </span>
          </div>
          <div className="font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant font-normal">
            {author.location}
          </div>
        </div>
      </div>

      {/* Main Title & Artist Typographic Monument */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 my-auto py-12 sm:py-20">
        <div className="max-w-3xl space-y-6">
          <div className="font-sans text-xs uppercase tracking-[0.24em] text-goldtint font-medium">
            Contemporary Monograph · {author.discipline}
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[5.5rem] text-alabaster tracking-tight leading-[0.98] font-normal">
            {book.title}
          </h1>

          <div className="flex items-center gap-3 font-sans text-xs sm:text-[13px] tracking-wider text-limestone pt-1">
            <span className="text-alabaster font-medium uppercase tracking-[0.14em]">By {author.name}</span>
            <span className="text-[#333333]">|</span>
            <span className="text-on-surface-variant">{author.professionalTitle}</span>
          </div>

          <p className="max-w-xl text-base sm:text-lg text-on-surface-variant/90 leading-relaxed font-normal pt-1">
            {book.description}
          </p>

          {/* Solid Dimensional Hero Actions */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href="#monograph-flow"
              id="hero-book-btn"
              className="btn-solid-primary inline-flex items-center justify-center h-13 px-8 text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer select-none"
            >
              The Monograph
            </a>
            <a
              href="#author-section"
              id="hero-author-btn"
              className="btn-solid-secondary inline-flex items-center justify-center h-13 px-8 text-xs uppercase tracking-[0.18em] font-medium cursor-pointer select-none"
            >
              The Artist
            </a>
          </div>
        </div>
      </div>

      {/* Hero Bottom Bar with Navigation Anchor */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-[#222222]/80">
          <a
            href="#author-section"
            className="btn-solid-secondary inline-flex items-center space-x-3 py-2 px-4 rounded-xl cursor-pointer group"
            id="explore-indicator"
          >
            <span className="w-7 h-7 rounded-lg border border-[#2a2a2a] bg-[#121212] flex items-center justify-center group-hover:border-goldtint/60 transition-colors shadow-xs">
              <span className="font-sans text-xs text-alabaster">↓</span>
            </span>
            <span className="font-sans text-xs uppercase tracking-[0.18em] text-on-surface-variant group-hover:text-alabaster transition-colors">
              Explore Atelier &amp; Publication
            </span>
          </a>

          <div className="hidden sm:flex items-center p-1 rounded-xl bg-[#141414]/90 border border-[#262626] shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.05)]">
            <a
              href="#monograph-flow"
              className="px-3.5 py-1.5 rounded-lg text-xs font-sans uppercase tracking-[0.14em] text-on-surface-variant hover:text-alabaster hover:bg-[#1f1f1f] transition-all"
            >
              The Book
            </a>
            <span className="text-[#333333] px-1">·</span>
            <a
              href="#artworks-section"
              className="px-3.5 py-1.5 rounded-lg text-xs font-sans uppercase tracking-[0.14em] text-on-surface-variant hover:text-alabaster hover:bg-[#1f1f1f] transition-all"
            >
              Works
            </a>
            <span className="text-[#333333] px-1">·</span>
            <a
              href="#inquiry"
              className="px-3.5 py-1.5 rounded-lg text-xs font-sans uppercase tracking-[0.14em] text-on-surface-variant hover:text-alabaster hover:bg-[#1f1f1f] transition-all"
            >
              Inquire
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
