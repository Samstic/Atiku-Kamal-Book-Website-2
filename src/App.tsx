import React from 'react';
import { AtmosphericScrims } from './components/AtmosphericScrims';
import { Header } from './components/Header';
import { Hero } from './components/Hero/Hero';
import { AuthorSection } from './components/Author/AuthorSection';
import { ArtworkSection } from './components/Artwork/ArtworkSection';
import { BookSection } from './components/Book/BookSection';
import { ContactSection } from './components/Contact/ContactSection';
import { FloatingContact } from './components/Contact/FloatingContact';
import { Footer } from './components/Footer/Footer';
import { authorData, artworksData, bookData, contactData, heroImages } from './data/content';

export default function App() {
  return (
    <div className="min-h-screen bg-basalt text-on-surface font-body-md relative selection:bg-alabaster selection:text-basalt selection:font-medium">
      {/* Ambient Atmospheric Canvas Underlays */}
      <AtmosphericScrims />

      {/* Fixed Navigation Header */}
      <Header author={authorData} />

      {/* Main Content Progression */}
      <main className="w-full relative z-10">
        {/* 1. Cinematic Hero with Crossfading Photographic Environment */}
        <Hero
          heroImages={heroImages}
          book={bookData}
          author={authorData}
        />

        {/* 2. Editorial Author Section: Atiku Kamal Sewanu */}
        <AuthorSection author={authorData} />

        {/* 3. The Monograph / About the Book */}
        <BookSection book={bookData} />

        {/* 4. Selected Works / Artworks Gallery */}
        <ArtworkSection artworks={artworksData} />

        {/* 5. Contact & Inquiry Channels */}
        <ContactSection contact={contactData} />
      </main>

      {/* Persistent Floating Contact Button & Popover Menu */}
      <FloatingContact contact={contactData} />

      {/* Editorial Footer */}
      <Footer author={authorData} book={bookData} />
    </div>
  );
}
