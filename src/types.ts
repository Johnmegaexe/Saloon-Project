export type PageRoute =
  | 'home'
  | 'hair-styling'
  | 'shaving'
  | 'beauty'
  | 'nails-brows'
  | 'contact';

export type ServiceId = 'hair-styling' | 'shaving' | 'beauty' | 'nails-brows';

export interface TreatmentItem {
  id: string;
  name: string;
  description: string;
  durationMin: number;
  price: number;
  popular?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceCategory {
  id: ServiceId;
  name: string;
  navLabel: string;
  tagline: string;
  headline: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  startingPrice: number;
  highlights: string[];
  treatments: TreatmentItem[];
  steps: ProcessStep[];
  careTips: string[];
  faqs: FaqItem[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  area: string;
  route: PageRoute;
}

export interface Testimonial {
  id: string;
  name: string;
  service: string;
  quote: string;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  serviceId: ServiceId;
  treatmentId: string;
  date: string;
  timeSlot: string;
  stylist: string;
  notes: string;
}

export interface BookingFormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  serviceId?: string;
  treatmentId?: string;
  date?: string;
  timeSlot?: string;
}

export interface SavedBooking extends BookingFormData {
  refCode: string;
  serviceName: string;
  treatmentName: string;
  estimatedPrice: number;
  durationMin: number;
  createdAt: string;
}

export interface RouteState {
  page: PageRoute;
  preselectedService?: ServiceId;
  preselectedTreatment?: string;
}
