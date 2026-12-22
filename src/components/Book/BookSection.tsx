import React from 'react';
import { BookData } from '../../types';

interface BookSectionProps {
  book: BookData;
}

export const BookSection: React.FC<BookSectionProps> = ({ book }) => {
  return (
    <section
      id="monograph-flow"
      className="relative w-full border-t border-[#222222] py-24 lg:py-32"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Structure: Label + Main Heading */}
        <div className="mb-14 lg:mb-20">
          <div className="font-sans text-xs uppercase tracking-[0.22em] text-goldtint font-medium mb-3">
            The Monograph
          </div>
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-[#222222] pb-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-alabaster tracking-tight font-normal">
                {book.title}
              </h2>
              <div className="font-sans text-xs uppercase tracking-[0.16em] text-goldtint mt-2 font-medium">
                Official Monograph Volume I
              </div>
            </div>
            <div className="font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant">
              First Edition · Limited Hardcover
            </div>
          </div>
          <p className="mt-5 text-base sm:text-lg text-on-surface-variant max-w-2xl font-normal leading-relaxed">
            {book.description}
          </p>
        </div>

        {/* Primary Monograph Presentation: Two-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Front Cover Visual with Physical Depth */}
          <div className="lg:col-span-6 space-y-4">
            <div className="card-solid-physical p-5 sm:p-8 rounded-2xl">
              <div className="overflow-hidden bg-[#080808] rounded-xl shadow-[0_16px_36px_rgba(0,0,0,0.8)]">
                <img
                  src={book.frontCover.url}
                  alt={book.frontCover.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover filter contrast-[1.02] brightness-95"
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-sans text-on-surface-variant px-1 pt-1">
              <span>{book.frontCover.caption}</span>
              <span className="text-[#666666] text-[11px]">{book.frontCover.printing}</span>
            </div>
          </div>

          {/* Publication Specifications & Overview */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="font-sans text-xs uppercase tracking-[0.18em] text-goldtint font-medium">
                Volume Overview
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-alabaster tracking-tight font-normal">
                {book.curatorialSubtitle}
              </h3>
              <p className="text-base text-on-surface-variant font-normal leading-[1.8]">
                Documenting over a decade of studio practice, spatial studies, and private installations. Printed in tri-tone offset lithography on bespoke Swedish cotton paper, bound in natural linen cloth with foil-stamped colophon.
              </p>
            </div>

            {/* Specifications Grid */}
            <div className="card-solid-physical p-6 rounded-2xl space-y-3 font-sans text-xs">
              <div className="flex items-center justify-between py-2 border-b border-[#222222]/70">
                <span className="text-[#777777] uppercase tracking-wider">Binding</span>
                <span className="text-alabaster font-medium">Linen hardcover, blind-embossed relief</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-[#222222]/70">
                <span className="text-[#777777] uppercase tracking-wider">Format</span>
                <span className="text-alabaster font-medium">245 × 310 mm · 288 Pages</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-[#222222]/70">
                <span className="text-[#777777] uppercase tracking-wider">Plates</span>
                <span className="text-alabaster font-medium">142 Full-bleed lithographic plates</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-[#222222]/70">
                <span className="text-[#777777] uppercase tracking-wider">Language</span>
                <span className="text-alabaster font-medium">Bilingual English / French</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[#777777] uppercase tracking-wider">Edition</span>
                <span className="text-goldtint font-medium">Limited First Printing of 1,200</span>
              </div>
            </div>

            {/* Section Action */}
            <div className="pt-3 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="#inquiry"
                id="book-inquire-btn"
                className="btn-solid-primary inline-flex items-center justify-center h-13 px-8 text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer select-none"
              >
                Enquire About the Book
              </a>
              <span className="font-sans text-xs text-on-surface-variant">
                Direct artist inquiry &amp; global distribution
              </span>
            </div>
          </div>
        </div>

        {/* Editorial Dossier / Essay */}
        <div className="mt-24 pt-16 border-t border-[#222222]">
          <div className="max-w-3xl mb-12">
            <div className="font-sans text-xs uppercase tracking-[0.22em] text-goldtint font-medium mb-3">
              Editorial Dossier
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-alabaster tracking-tight font-normal">
              {book.essay.title}
            </h3>
            <div className="font-sans text-xs text-on-surface-variant mt-2 tracking-wide">
              {book.essay.curators}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 text-[15px] sm:text-base text-on-surface-variant font-normal leading-[1.8]">
            <div className="space-y-5">
              <p>{book.essay.paragraphs[0]}</p>
              <p>{book.essay.paragraphs[1]}</p>
            </div>
            <div className="space-y-5">
              <p>{book.essay.paragraphs[2]}</p>
              <p>{book.essay.paragraphs[3]}</p>
            </div>
          </div>

          {/* Pull Quote Box */}
          <div className="mt-12 p-7 sm:p-8 rounded-2xl bg-[#141414] border border-[#262626] border-l-4 border-l-goldtint shadow-[0_12px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)]">
            <blockquote className="font-serif italic text-xl sm:text-2xl text-alabaster leading-snug">
              &ldquo;{book.essay.pullQuote}&rdquo;
            </blockquote>
            <div className="mt-4 font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant">
              — {book.essay.pullQuoteAuthor}
            </div>
          </div>
        </div>

        {/* Back Cover & Colophon Plate */}
        <div className="mt-24 pt-16 border-t border-[#222222] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
            <div className="font-sans text-xs uppercase tracking-[0.22em] text-goldtint font-medium">
              Colophon &amp; Registry
            </div>
            <h4 className="font-serif text-xl sm:text-2xl text-alabaster tracking-tight font-normal">
              Verso Colophon
            </h4>
            <p className="text-base text-on-surface-variant font-normal leading-[1.8]">
              {book.backCover.quote}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#161616] border border-[#262626] font-sans text-xs text-on-surface-variant shadow-inner">
                <span>Status:</span>
                <span className="text-goldtint font-medium">{book.backCover.status}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="card-solid-physical p-4 sm:p-6 rounded-2xl max-w-md mx-auto lg:ml-auto">
              <img
                src={book.backCover.url}
                alt={book.backCover.alt}
                loading="lazy"
                className="w-full h-auto object-cover filter contrast-[1.02] brightness-95 rounded-xl shadow-[0_12px_28px_rgba(0,0,0,0.7)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
