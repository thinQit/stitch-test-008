export interface NavItem {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  dietary?: string[];
}

export interface MenuCategory {
  label: string;
  items: MenuItem[];
}

export interface Testimonial {
  name: string;
  source: string;
  rating: number;
  text: string;
}

export interface GalleryImage {
  alt: string;
  src: string;
  caption?: string;
}

export interface BusinessHour {
  days: string;
  hours: string;
}

export interface ReservationRequest {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: string;
  notes?: string;
}

export interface ContactRequest {
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
}
