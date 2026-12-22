import React, { useState } from 'react';
import { ContactData } from '../../types';
import { ContactMenu } from './ContactMenu';

interface FloatingContactProps {
  contact: ContactData;
}

export const FloatingContact: React.FC<FloatingContactProps> = ({ contact }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <aside className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40">
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          id="floating-contact-btn"
          aria-label="Open contact channels"
          aria-expanded={menuOpen}
          className="btn-solid-floating flex items-center gap-3 h-12 px-6 cursor-pointer group select-none"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal-live opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-signal-live shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
          </span>
          <span className="font-sans text-xs uppercase tracking-[0.18em] text-alabaster group-hover:text-goldtint transition-colors font-medium">
            Contact
          </span>
          <span className="w-5 h-5 rounded-full bg-[#242424] border border-[#333333] flex items-center justify-center text-[10px] text-limestone group-hover:text-goldtint group-hover:border-goldtint/50 transition-colors">
            ↗
          </span>
        </button>
      </aside>

      <ContactMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        contact={contact}
      />
    </>
  );
};
