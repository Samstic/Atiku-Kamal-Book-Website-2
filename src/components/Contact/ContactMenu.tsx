import React, { useEffect, useRef } from 'react';
import { ContactData } from '../../types';
import { Mail, MessageCircle, MessageSquare, Instagram, Video, ArrowUpRight, X } from 'lucide-react';
import { getWhatsAppUrl, getMailtoUrl, getSmsUrl } from '../../data/content';

interface ContactMenuProps {
  isOpen: boolean;
  onClose: () => void;
  contact: ContactData;
}

export const ContactMenu: React.FC<ContactMenuProps> = ({ isOpen, onClose, contact }) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappUrl = getWhatsAppUrl(contact.whatsappNumber, contact.defaultMessage);
  const mailtoUrl = getMailtoUrl(contact.email, contact.defaultMessage);
  const smsUrl = getSmsUrl(contact.phoneNumber, contact.defaultMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact options"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end sm:p-8 bg-black/60 backdrop-blur-sm"
    >
      <div
        ref={menuRef}
        className="w-full sm:w-[420px] rounded-2xl bg-[#141414] border border-[#282828] shadow-[0_24px_54px_-6px_rgba(0,0,0,0.9),0_10px_20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.07)] p-6 sm:p-7 space-y-5 sm:mr-6 mb-0 sm:mb-12"
      >
        <div className="flex items-center justify-between border-b border-[#242424] pb-4">
          <div>
            <div className="font-sans text-[11px] uppercase tracking-[0.2em] text-goldtint font-medium">
              Direct Connection
            </div>
            <h3 className="font-serif text-2xl text-alabaster tracking-tight mt-0.5 font-normal">
              Contact Desk
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close contact menu"
            className="w-8 h-8 rounded-lg bg-[#1c1c1c] border border-[#2e2e2e] flex items-center justify-center text-on-surface-variant hover:text-alabaster hover:border-[#444444] hover:bg-[#242424] transition-all shadow-[0_2px_6px_rgba(0,0,0,0.4)] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-xs text-on-surface-variant font-normal leading-relaxed">
          Select a direct channel to connect with contemporary artist and author Atiku Kamal Sewanu.
        </p>

        <div className="space-y-3 font-sans text-xs">
          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="tile-solid-interactive flex items-center justify-between p-4 cursor-pointer group"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-9 h-9 rounded-lg border border-[#2c2c2c] bg-[#1a1a1a] flex items-center justify-center text-limestone group-hover:border-goldtint/60 group-hover:text-goldtint transition-colors shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_2px_6px_rgba(0,0,0,0.4)]">
                <MessageCircle size={16} />
              </div>
              <div>
                <div className="text-alabaster uppercase tracking-wider group-hover:text-goldtint transition-colors font-medium">
                  WhatsApp
                </div>
                <div className="text-[11px] text-on-surface-variant mt-0.5 tracking-wide">
                  {contact.whatsappNumber}
                </div>
              </div>
            </div>
            <span className="w-6 h-6 rounded-md bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-on-surface-variant group-hover:text-goldtint group-hover:border-goldtint/50 transition-colors shadow-xs">
              <ArrowUpRight size={13} />
            </span>
          </a>

          {/* Email */}
          <a
            href={mailtoUrl}
            onClick={onClose}
            className="tile-solid-interactive flex items-center justify-between p-4 cursor-pointer group"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-9 h-9 rounded-lg border border-[#2c2c2c] bg-[#1a1a1a] flex items-center justify-center text-limestone group-hover:border-goldtint/60 group-hover:text-goldtint transition-colors shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_2px_6px_rgba(0,0,0,0.4)]">
                <Mail size={16} />
              </div>
              <div>
                <div className="text-alabaster uppercase tracking-wider group-hover:text-goldtint transition-colors font-medium">
                  Email
                </div>
                <div className="text-[11px] text-on-surface-variant mt-0.5 tracking-wide">
                  {contact.email}
                </div>
              </div>
            </div>
            <span className="w-6 h-6 rounded-md bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-on-surface-variant group-hover:text-goldtint group-hover:border-goldtint/50 transition-colors shadow-xs">
              <ArrowUpRight size={13} />
            </span>
          </a>

          {/* SMS */}
          <a
            href={smsUrl}
            onClick={onClose}
            className="tile-solid-interactive flex items-center justify-between p-4 cursor-pointer group"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-9 h-9 rounded-lg border border-[#2c2c2c] bg-[#1a1a1a] flex items-center justify-center text-limestone group-hover:border-goldtint/60 group-hover:text-goldtint transition-colors shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_2px_6px_rgba(0,0,0,0.4)]">
                <MessageSquare size={16} />
              </div>
              <div>
                <div className="text-alabaster uppercase tracking-wider group-hover:text-goldtint transition-colors font-medium">
                  SMS
                </div>
                <div className="text-[11px] text-on-surface-variant mt-0.5 tracking-wide">
                  {contact.phoneNumber}
                </div>
              </div>
            </div>
            <span className="w-6 h-6 rounded-md bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-on-surface-variant group-hover:text-goldtint group-hover:border-goldtint/50 transition-colors shadow-xs">
              <ArrowUpRight size={13} />
            </span>
          </a>

          {/* Instagram */}
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="tile-solid-interactive flex items-center justify-between p-4 cursor-pointer group"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-9 h-9 rounded-lg border border-[#2c2c2c] bg-[#1a1a1a] flex items-center justify-center text-limestone group-hover:border-goldtint/60 group-hover:text-goldtint transition-colors shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_2px_6px_rgba(0,0,0,0.4)]">
                <Instagram size={16} />
              </div>
              <div>
                <div className="text-alabaster uppercase tracking-wider group-hover:text-goldtint transition-colors font-medium">
                  Instagram
                </div>
                <div className="text-[11px] text-on-surface-variant mt-0.5 tracking-wide">
                  {contact.instagramHandle}
                </div>
              </div>
            </div>
            <span className="w-6 h-6 rounded-md bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-on-surface-variant group-hover:text-goldtint group-hover:border-goldtint/50 transition-colors shadow-xs">
              <ArrowUpRight size={13} />
            </span>
          </a>

          {/* TikTok */}
          <a
            href={contact.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="tile-solid-interactive flex items-center justify-between p-4 cursor-pointer group"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-9 h-9 rounded-lg border border-[#2c2c2c] bg-[#1a1a1a] flex items-center justify-center text-limestone group-hover:border-goldtint/60 group-hover:text-goldtint transition-colors shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_2px_6px_rgba(0,0,0,0.4)]">
                <Video size={16} />
              </div>
              <div>
                <div className="text-alabaster uppercase tracking-wider group-hover:text-goldtint transition-colors font-medium">
                  TikTok
                </div>
                <div className="text-[11px] text-on-surface-variant mt-0.5 tracking-wide">
                  {contact.tiktokHandle}
                </div>
              </div>
            </div>
            <span className="w-6 h-6 rounded-md bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-on-surface-variant group-hover:text-goldtint group-hover:border-goldtint/50 transition-colors shadow-xs">
              <ArrowUpRight size={13} />
            </span>
          </a>
        </div>

        <div className="pt-2 text-center border-t border-[#242424]">
          <a
            href="#inquiry"
            onClick={onClose}
            className="btn-solid-secondary w-full py-3 px-4 flex items-center justify-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-goldtint hover:text-alabaster font-medium cursor-pointer"
          >
            <span>Open Written Inquiry Form</span>
            <span>↓</span>
          </a>
        </div>
      </div>
    </div>
  );
};
