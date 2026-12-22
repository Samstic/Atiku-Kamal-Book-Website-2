import React from 'react';
import { AuthorData } from '../../types';

interface AuthorSectionProps {
  author: AuthorData;
}

export const AuthorSection: React.FC<AuthorSectionProps> = ({ author }) => {
  return (
    <section
      id="author-section"
      className="relative w-full border-t border-[#222222] py-24 lg:py-32"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header: Structured Category + Title */}
        <div className="mb-14 lg:mb-20">
          <div className="font-sans text-xs uppercase tracking-[0.22em] text-goldtint font-medium mb-3">
            About the Author
          </div>
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-[#222222] pb-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-alabaster tracking-tight font-normal">
                {author.name}
              </h2>
              <div className="font-sans text-xs uppercase tracking-[0.18em] text-goldtint mt-2 font-medium">
                {author.professionalTitle}
              </div>
            </div>
            <div className="font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant">
              {author.location}
            </div>
          </div>
        </div>

        {/* Editorial Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Author Portrait & Studio Profile */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="card-solid-physical p-3.5 sm:p-4.5 rounded-2xl">
              <div className="overflow-hidden aspect-[4/3] bg-[#0c0c0c] rounded-xl relative select-none shadow-inner">
                <img
                  src={author.portrait.url}
                  alt={author.portrait.alt}
                  loading="lazy"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onContextMenu={(e) => e.preventDefault()}
                  className="w-full h-full object-cover filter contrast-[1.02] brightness-95 select-none pointer-events-none"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-black/80 backdrop-blur-xs border border-white/15 rounded-lg font-sans text-[10px] uppercase tracking-[0.18em] text-white/95 shadow-md pointer-events-none select-none">
                  {author.name}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-sans text-on-surface-variant pt-3.5 px-1">
                <span>{author.portrait.caption}</span>
                <span className="text-[#666666] text-[11px]">{author.location}</span>
              </div>
            </div>

            {/* Profile Overview Card */}
            <div className="card-solid-physical p-6 rounded-2xl space-y-4">
              <div className="font-sans text-[11px] uppercase tracking-[0.18em] text-goldtint font-medium">
                Studio Dossier
              </div>
              <div className="space-y-3 font-sans text-xs border-t border-[#222222] pt-3">
                <div className="flex items-start justify-between gap-2 py-1.5 border-b border-[#222222]/60">
                  <span className="text-[#777777] uppercase tracking-wider">Discipline</span>
                  <span className="text-alabaster text-right font-medium">{author.discipline}</span>
                </div>
                <div className="flex items-start justify-between gap-2 py-1.5 border-b border-[#222222]/60">
                  <span className="text-[#777777] uppercase tracking-wider">Heritage</span>
                  <span className="text-alabaster text-right font-medium">{author.practiceEthos}</span>
                </div>
                <div className="flex items-start justify-between gap-2 py-1.5">
                  <span className="text-[#777777] uppercase tracking-wider">Location</span>
                  <span className="text-alabaster text-right font-medium">{author.location}</span>
                </div>
              </div>
            </div>

            {/* Progression Link */}
            <div className="pt-1">
              <a
                href="#monograph-flow"
                className="btn-solid-secondary inline-flex items-center gap-2.5 px-4.5 py-2.5 rounded-xl font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant hover:text-alabaster cursor-pointer"
              >
                <span>Continue to The Book</span>
                <span>↓</span>
              </a>
            </div>
          </div>

          {/* Right Column: Approved Biography in Refined Editorial Typography */}
          <div className="lg:col-span-7 space-y-8">
            {/* Pull Quote from Artist */}
            <blockquote className="p-6 sm:p-7 rounded-2xl bg-[#141414] border border-[#262626] border-l-4 border-l-goldtint shadow-[0_8px_24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)] font-serif italic text-2xl sm:text-3xl text-alabaster leading-snug">
              &ldquo;{author.quote}&rdquo;
            </blockquote>

            {/* Full Approved Biography Typeset in Comfortable Measure */}
            <div className="space-y-6 text-[15px] sm:text-[16px] text-on-surface-variant font-normal leading-[1.8] max-w-[65ch]">
              {author.biography.map((paragraph, index) => {
                const isQuote = paragraph.startsWith('“') || paragraph.startsWith('"');
                return (
                  <p
                    key={index}
                    className={
                      isQuote
                        ? 'text-alabaster italic font-serif text-lg sm:text-xl p-5 rounded-xl bg-[#141414]/70 border border-[#242424] border-l-2 border-l-goldtint/70 my-6 leading-relaxed shadow-sm'
                        : index === 0
                        ? 'text-alabaster text-[17px] sm:text-[18px] leading-[1.8] font-normal'
                        : 'leading-[1.8]'
                    }
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Action to proceed to Book */}
            <div className="pt-8 border-t border-[#222222]">
              <a
                href="#monograph-flow"
                id="author-to-book-btn"
                className="btn-solid-primary inline-flex items-center justify-center h-13 px-8 text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer select-none"
              >
                Discover The Monograph
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
