import React, { useEffect } from 'react';
import { Artwork } from '../../types';
import { X } from 'lucide-react';

interface ArtworkModalProps {
  artwork: Artwork | null;
  onClose: () => void;
}

export const ArtworkModal: React.FC<ArtworkModalProps> = ({ artwork, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (artwork) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [artwork, onClose]);

  if (!artwork) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-artwork-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="card-solid-physical relative max-w-4xl w-full max-h-[90vh] bg-[#141414] border border-[#282828] p-6 sm:p-10 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-y-auto flex flex-col md:flex-row gap-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close artwork plate"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-[#1c1c1c] border border-[#2e2e2e] flex items-center justify-center text-on-surface-variant hover:text-alabaster hover:border-[#444] hover:bg-[#222] transition-all shadow-md cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Protected Image Display with Watermark */}
        <div
          className="md:w-3/5 relative overflow-hidden bg-[#0c0c0c] rounded-xl border border-[#222222] flex items-center justify-center p-3 select-none shadow-inner"
          onContextMenu={(e) => e.preventDefault()}
        >
          <img
            src={artwork.imageUrl}
            alt={artwork.title}
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            onContextMenu={(e) => e.preventDefault()}
            className="w-full h-auto max-h-[70vh] object-contain select-none pointer-events-none rounded-lg"
          />

          {/* Center Diagonal Subtle Watermark */}
          <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center overflow-hidden">
            <span className="text-white/20 font-sans text-xs sm:text-sm tracking-[0.3em] uppercase -rotate-12 select-none font-medium">
              ATIKU KAMAL SEWANU
            </span>
          </div>

          {/* Bottom Left Watermark Badge */}
          <div className="absolute bottom-3 left-3 pointer-events-none select-none z-10 px-3 py-1.5 bg-black/80 backdrop-blur-xs border border-white/15 text-[10px] font-sans uppercase tracking-[0.18em] text-white/95 rounded-lg shadow-md">
            © ATIKU KAMAL SEWANU
          </div>
        </div>

        <div className="md:w-2/5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="font-sans text-xs uppercase tracking-[0.18em] text-goldtint font-medium">
              Studio Archive · {artwork.year}
            </div>
            <h3 id="modal-artwork-title" className="font-serif text-2xl sm:text-3xl text-alabaster tracking-tight font-normal">
              {artwork.title}
            </h3>
            <div className="border-t border-[#222222] pt-3 font-sans text-xs text-on-surface-variant uppercase tracking-wider">
              {artwork.medium}
            </div>
            <p className="text-base text-on-surface-variant font-normal leading-[1.8] pt-1">
              {artwork.curatorialNote}
            </p>
          </div>

          <div className="pt-6 border-t border-[#222222] flex items-center justify-between font-sans text-xs uppercase tracking-[0.14em] text-on-surface-variant">
            <span>Archival Plate</span>
            <a
              href="#inquiry"
              onClick={onClose}
              className="btn-solid-primary inline-flex items-center justify-center h-10 px-6 text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
            >
              Inquire
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
