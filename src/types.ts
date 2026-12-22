export interface SiteConfig {
  title: string;
  subtitle: string;
  description: string;
  url: string;
  socialImage: string;
}

export interface HeroImage {
  id: string;
  url: string;
  alt: string;
  caption: string;
  location?: string;
}

export interface AuthorData {
  name: string;
  initials: string;
  professionalTitle: string;
  discipline: string;
  practiceEthos: string;
  location: string;
  curatorialVoice: string;
  quote: string;
  portrait: {
    url: string;
    alt: string;
    caption: string;
    credit: string;
  };
  biography: string[];
}

export interface Artwork {
  id: string;
  title: string;
  year: string;
  medium: string;
  dimensions?: string;
  imageUrl: string;
  curatorialNote: string;
}

export interface BookData {
  title: string;
  displayTitleFirst: string;
  displayTitleSecond: string;
  curatorialSubtitle: string;
  description: string;
  frontCover: {
    url: string;
    alt: string;
    caption: string;
    printing: string;
  };
  backCover: {
    url: string;
    alt: string;
    quote: string;
    status: string;
  };
  essay: {
    title: string;
    curators: string;
    paragraphs: string[];
    pullQuote: string;
    pullQuoteAuthor: string;
    editionBadge: string;
  };
}

export interface ContactChannel {
  id: string;
  name: string;
  description: string;
  value: string;
  href: string;
  iconName: 'mail' | 'chat' | 'message-square' | 'instagram' | 'video' | 'phone';
  badge?: string;
}

export interface ContactData {
  email: string;
  whatsappNumber: string;
  phoneNumber: string;
  instagramHandle: string;
  instagramUrl: string;
  tiktokHandle: string;
  tiktokUrl: string;
  defaultMessage: string;
  location: string;
}
