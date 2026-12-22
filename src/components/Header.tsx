import React, { useState, useEffect } from 'react';
import { AuthorData } from '../types';

interface HeaderProps {
  author: AuthorData;
}

export const Header: React.FC<HeaderProps> = ({ author }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0c0c0c]/90 backdrop-blur-md border-b border-[#222222] py-4 shadow-[0_4px_20px_rgba(0,0,0,0.5)]'
          : 'bg-[#0c0c0c]/60 backdrop-blur-sm border-b border-[#222222]/50 py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand Logo & Artist Identity */}
        <a
          href="#hero"
          className="flex items-center gap-3.5 group focus:outline-none"
          id="brand-logo-link"
        >
          <span className="font-serif text-xl sm:text-2xl tracking-normal text-alabaster group-hover:text-goldtint transition-colors">
            {author.initials}
          </span>
          <span className="h-3 w-[1px] bg-[#2e2e2e]"></span>
          <div className="flex flex-col">
            <span className="font-sans text-[11px] text-alabaster uppercase tracking-[0.16em] font-medium group-hover:text-goldtint transition-colors">
              {author.name}
            </span>
            <span className="font-sans text-[10px] text-on-surface-variant tracking-wider hidden sm:block">
              Contemporary Artist
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center space-x-2"
          id="desktop-nav"
        >
          <a
            href="#author-section"
            className="px-3.5 py-1.5 rounded-lg text-[13px] font-sans tracking-wider text-on-surface-variant hover:text-alabaster hover:bg-[#161616] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_6px_rgba(0,0,0,0.4)] transition-all"
          >
            Author
          </a>
          <a
            href="#monograph-flow"
            className="px-3.5 py-1.5 rounded-lg text-[13px] font-sans tracking-wider text-on-surface-variant hover:text-alabaster hover:bg-[#161616] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_6px_rgba(0,0,0,0.4)] transition-all"
          >
            The Book
          </a>
          <a
            href="#artworks-section"
            className="px-3.5 py-1.5 rounded-lg text-[13px] font-sans tracking-wider text-on-surface-variant hover:text-alabaster hover:bg-[#161616] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_6px_rgba(0,0,0,0.4)] transition-all"
          >
            Selected Works
          </a>
          <a
            href="#inquiry"
            className="px-3.5 py-1.5 rounded-lg text-[13px] font-sans tracking-wider text-on-surface-variant hover:text-alabaster hover:bg-[#161616] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_6px_rgba(0,0,0,0.4)] transition-all"
          >
            Contact
          </a>
        </nav>

        {/* Header Right Action */}
        <div className="flex items-center space-x-4">
          <a
            href="#inquiry"
            id="curatorial-desk-btn"
            className="btn-solid-secondary hidden sm:inline-flex items-center justify-center h-10 px-5 font-sans text-xs uppercase tracking-[0.16em] font-medium cursor-pointer"
          >
            Inquire
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-alabaster hover:text-goldtint transition-colors focus:outline-none cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            id="mobile-menu-toggle"
          >
            <span className="btn-solid-secondary inline-block px-4 py-2 font-sans text-xs uppercase tracking-[0.16em] font-medium">
              {mobileMenuOpen ? 'Close' : 'Menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden max-w-6xl mx-auto px-4 sm:px-6 pt-3 pb-2"
        >
          <div className="card-solid-physical p-6 space-y-3">
            <a
              href="#hero"
              onClick={() => setMobileMenuOpen(false)}
              className="block p-3 rounded-lg text-sm font-sans tracking-wide text-on-surface-variant hover:text-alabaster hover:bg-[#181818] transition-colors"
            >
              Overview
            </a>
            <a
              href="#author-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block p-3 rounded-lg text-sm font-sans tracking-wide text-on-surface-variant hover:text-alabaster hover:bg-[#181818] transition-colors"
            >
              Author
            </a>
            <a
              href="#monograph-flow"
              onClick={() => setMobileMenuOpen(false)}
              className="block p-3 rounded-lg text-sm font-sans tracking-wide text-on-surface-variant hover:text-alabaster hover:bg-[#181818] transition-colors"
            >
              The Book
            </a>
            <a
              href="#artworks-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block p-3 rounded-lg text-sm font-sans tracking-wide text-on-surface-variant hover:text-alabaster hover:bg-[#181818] transition-colors"
            >
              Selected Works
            </a>
            <a
              href="#inquiry"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-solid-primary block text-center py-3 text-xs uppercase tracking-[0.16em] font-semibold mt-2"
            >
              Inquire Directly
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
