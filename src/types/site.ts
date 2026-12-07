export type Language = 'en' | 'ar' | 'ur';

export interface LocalizedText {
  en: string;
  ar: string;
  ur: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  imageUrl: string;
}

export type ProjectCategory = 'bathroom' | 'marble' | 'flooring' | 'stone';
export type ProjectMediaType = 'image' | 'video';

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  category: ProjectCategory;
  mediaType: ProjectMediaType;
  mediaUrl: string;
  locationLabel: LocalizedText;
}

export interface PakistanAddress {
  country: LocalizedText;
  region: LocalizedText;
  area: LocalizedText;
  addressLine: string;
}

export interface SiteConfig {
  businessName: LocalizedText;
  tagline: LocalizedText;
  heroHeadline: LocalizedText;
  heroSubheadline: LocalizedText;
  heroImageUrl: string;
  ownerName: LocalizedText;
  ownerRole: LocalizedText;
  ownerIntro: LocalizedText;
  ownerPhotoUrl: string;
  kuwaitPhone: string;
  kuwaitCountryLabel: LocalizedText;
  kuwaitMapsUrl: string;
  kuwaitLocationNote: LocalizedText;
  pakistanAddress: PakistanAddress;
  pakistanLocationNote: LocalizedText;
  services: ServiceItem[];
  projects: ProjectItem[];
  adminPinEnabled?: boolean;
}

export interface InquiryItem {
  id: string;
  name: string;
  phone: string;
  service: string;
  message: string;
  createdAt: string;
}
