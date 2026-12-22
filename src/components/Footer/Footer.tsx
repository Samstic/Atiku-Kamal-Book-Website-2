import React from 'react';
import { AuthorData, BookData } from '../../types';

interface FooterProps {
  author: AuthorData;
  book: BookData;
}

export const Footer: React.FC<FooterProps> = ({ author, book }) => {
  return (
    <footer className="w-full bg-[#0c0c0c] border-t border-[#222222] py-16 relative z-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2 text-center md:text-left">
          <div className="font-serif text-xl tracking-tight text-alabaster font-normal">
            {author.name}
          </div>
          <p className="font-sans text-xs text-on-surface-variant font-normal tracking-wide">
            {book.title} · Monograph &amp; Contemporary Art Portfolio
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant">
          <a className="hover:text-alabaster transition-colors py-1" href="#hero">
            Overview
          </a>
          <a className="hover:text-alabaster transition-colors py-1" href="#author-section">
            The Artist
          </a>
          <a className="hover:text-alabaster transition-colors py-1" href="#monograph-flow">
            The Book
          </a>
          <a className="hover:text-alabaster transition-colors py-1" href="#artworks-section">
            Selected Works
          </a>
          <a className="hover:text-alabaster transition-colors py-1" href="#inquiry">
            Contact
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="btn-solid-secondary inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs uppercase tracking-[0.14em] text-on-surface-variant hover:text-alabaster"
          >
            <span>Top</span>
            <span>↑</span>
          </a>
          <span className="px-3.5 py-1.5 rounded-lg bg-[#141414] border border-[#242424] text-goldtint font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            © ATIKU KAMAL SEWANU
          </span>
        </div>
      </div>
    </footer>
  );
};
