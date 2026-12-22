import React, { useState } from 'react';
import { ContactData } from '../../types';
import { Mail, MessageCircle, MessageSquare, Instagram, Video, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getWhatsAppUrl, getMailtoUrl, getSmsUrl } from '../../data/content';

interface ContactSectionProps {
  contact: ContactData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ contact }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(`Inquiry from ${formData.name}`)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailto;
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 600);
  };

  const whatsappUrl = getWhatsAppUrl(contact.whatsappNumber, contact.defaultMessage);
  const mailtoUrl = getMailtoUrl(contact.email, contact.defaultMessage);
  const smsUrl = getSmsUrl(contact.phoneNumber, contact.defaultMessage);

  return (
    <section
      id="inquiry"
      className="relative w-full border-t border-[#222222] py-24 lg:py-32"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Structure: Label + Main Heading */}
        <div className="mb-14 lg:mb-20">
          <div className="font-sans text-xs uppercase tracking-[0.22em] text-goldtint font-medium mb-3">
            Contact &amp; Inquiries
          </div>
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-[#222222] pb-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-alabaster tracking-tight font-normal">
                Let&apos;s Connect
              </h2>
              <div className="font-sans text-xs uppercase tracking-[0.16em] text-goldtint mt-2 font-medium">
                Atelier &amp; Publication Inquiry
              </div>
            </div>
            <div className="font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant">
              {contact.location}
            </div>
          </div>
          <p className="mt-5 text-base sm:text-lg text-on-surface-variant max-w-2xl font-normal leading-relaxed">
            Direct channels to reach contemporary artist and author Atiku Kamal Sewanu for monograph acquisitions, curatorial collaborations, and private commissions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Structured Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="font-sans text-xs uppercase tracking-[0.18em] text-goldtint font-medium">
                Direct Channels
              </div>

              {/* 5 Channels in a structured, consistent solid system */}
              <div className="space-y-3">
                {/* WhatsApp */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tile-solid-interactive flex items-center justify-between p-4 sm:p-4.5 rounded-xl group"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-9 h-9 rounded-lg border border-[#2e2e2e] bg-[#101010] flex items-center justify-center text-limestone group-hover:border-goldtint/60 group-hover:text-goldtint transition-colors shadow-xs">
                      <MessageCircle size={16} />
                    </div>
                    <div>
                      <div className="font-sans text-xs uppercase tracking-[0.14em] text-alabaster group-hover:text-goldtint transition-colors font-medium">
                        WhatsApp
                      </div>
                      <div className="font-sans text-xs text-on-surface-variant mt-0.5 tracking-wide">
                        {contact.whatsappNumber}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="text-on-surface-variant group-hover:text-goldtint transition-colors" />
                </a>

                {/* Email */}
                <a
                  href={mailtoUrl}
                  className="tile-solid-interactive flex items-center justify-between p-4 sm:p-4.5 rounded-xl group"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-9 h-9 rounded-lg border border-[#2e2e2e] bg-[#101010] flex items-center justify-center text-limestone group-hover:border-goldtint/60 group-hover:text-goldtint transition-colors shadow-xs">
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="font-sans text-xs uppercase tracking-[0.14em] text-alabaster group-hover:text-goldtint transition-colors font-medium">
                        Email
                      </div>
                      <div className="font-sans text-xs text-on-surface-variant mt-0.5 tracking-wide">
                        {contact.email}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="text-on-surface-variant group-hover:text-goldtint transition-colors" />
                </a>

                {/* Phone / SMS */}
                <a
                  href={smsUrl}
                  className="tile-solid-interactive flex items-center justify-between p-4 sm:p-4.5 rounded-xl group"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-9 h-9 rounded-lg border border-[#2e2e2e] bg-[#101010] flex items-center justify-center text-limestone group-hover:border-goldtint/60 group-hover:text-goldtint transition-colors shadow-xs">
                      <MessageSquare size={16} />
                    </div>
                    <div>
                      <div className="font-sans text-xs uppercase tracking-[0.14em] text-alabaster group-hover:text-goldtint transition-colors font-medium">
                        SMS / Phone
                      </div>
                      <div className="font-sans text-xs text-on-surface-variant mt-0.5 tracking-wide">
                        {contact.phoneNumber}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="text-on-surface-variant group-hover:text-goldtint transition-colors" />
                </a>

                {/* Instagram & TikTok Grid */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tile-solid-interactive flex items-center justify-between p-3.5 sm:p-4 rounded-xl group"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Instagram size={15} className="text-limestone group-hover:text-goldtint transition-colors" />
                      <div className="font-sans text-xs uppercase tracking-[0.12em] text-alabaster group-hover:text-goldtint transition-colors font-medium">
                        Instagram
                      </div>
                    </div>
                    <ArrowUpRight size={13} className="text-on-surface-variant group-hover:text-goldtint transition-colors" />
                  </a>

                  <a
                    href={contact.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tile-solid-interactive flex items-center justify-between p-3.5 sm:p-4 rounded-xl group"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Video size={15} className="text-limestone group-hover:text-goldtint transition-colors" />
                      <div className="font-sans text-xs uppercase tracking-[0.12em] text-alabaster group-hover:text-goldtint transition-colors font-medium">
                        TikTok
                      </div>
                    </div>
                    <ArrowUpRight size={13} className="text-on-surface-variant group-hover:text-goldtint transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            {/* Artist Studio & Origin Details */}
            <div className="card-solid-physical p-6 rounded-2xl space-y-3">
              <span className="font-sans text-xs uppercase tracking-[0.18em] text-goldtint font-medium block">
                Studio Location
              </span>
              <div className="space-y-1.5 font-sans text-xs">
                <div className="text-alabaster font-medium tracking-wide">
                  Atiku Kamal Sewanu
                </div>
                <div className="text-on-surface-variant leading-relaxed">
                  {contact.location}
                </div>
                <div className="text-[#888888] text-[11px] pt-1 uppercase tracking-wider">
                  Contemporary Artist &amp; Author
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="card-solid-physical p-6 sm:p-10 rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.6)]">
              <div className="border-b border-[#222222] pb-6 mb-7">
                <h3 className="font-serif text-2xl sm:text-3xl text-alabaster tracking-tight font-normal">
                  Written Inquiry
                </h3>
                <p className="font-sans text-xs text-on-surface-variant mt-1.5 tracking-wide">
                  Send a direct inquiry regarding monograph acquisitions, artworks, or curatorial collaborations.
                </p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Full Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="contactName"
                    className="block font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant font-medium"
                  >
                    Name *
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Full Name"
                    className="input-solid-inset w-full rounded-xl px-4 py-3.5 text-alabaster text-sm placeholder:text-[#555555] focus:outline-none transition-all"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label
                    htmlFor="contactEmail"
                    className="block font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant font-medium"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@domain.com"
                    className="input-solid-inset w-full rounded-xl px-4 py-3.5 text-alabaster text-sm placeholder:text-[#555555] focus:outline-none transition-all"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor="contactMessage"
                    className="block font-sans text-xs uppercase tracking-[0.16em] text-on-surface-variant font-medium"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contactMessage"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Inquiry details regarding the monograph, artwork, or collaboration..."
                    className="input-solid-inset w-full rounded-xl px-4 py-3.5 text-alabaster text-sm placeholder:text-[#555555] focus:outline-none transition-all leading-relaxed"
                  />
                </div>

                {/* Solid Dimensional Submit Button */}
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <button
                    id="submitBtn"
                    type="submit"
                    disabled={submitting}
                    className="btn-solid-primary inline-flex items-center justify-center h-13 px-8 text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer select-none disabled:opacity-50"
                  >
                    {submitting ? 'Transmitting...' : submitted ? 'Inquiry Sent' : 'Send Inquiry'}
                  </button>

                  <span className="font-sans text-xs text-on-surface-variant">
                    Direct communication to artist
                  </span>
                </div>

                {/* Submission Feedback */}
                {submitted && (
                  <div
                    id="formFeedback"
                    className="p-4 rounded-xl bg-[#101c14] border border-signal-live/40 text-signal-live font-sans text-xs flex items-center space-x-2.5 mt-4 shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
                  >
                    <CheckCircle2 size={16} />
                    <span>
                      Inquiry transmission initiated. Thank you for connecting.
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
