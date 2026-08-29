export interface Procedure {
  id: string;
  title: string;
  subtitle: string;
  category: 'facial' | 'corporal' | 'rejuvenescimento' | 'combos';
  badge?: string;
  price: string;
  originalPrice?: string;
  installments?: string;
  highlightText: string;
  image: string;
  description: string;
  indications: string[];
  benefits: string[];
  duration: string;
  anesthesia: string;
  resultsTimeline: string;
  popular?: boolean;
}

export interface Unit {
  id: string;
  name: string;
  city: string;
  state: 'RS' | 'PR' | 'SC' | 'SP' | 'RJ';
  stateName: string;
  neighborhood: string;
  address: string;
  complement?: string;
  phone: string;
  whatsappUrl: string;
  mapsUrl: string;
  image: string;
  badge?: string;
  schedule: string;
}

export interface Testimonial {
  id: string;
  name: string;
  image: string;
  rating: number;
  location?: string;
  treatment?: string;
  quote: string;
  verified: boolean;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'labial' | 'mento' | 'mandibula' | 'bigode-chines' | 'facial';
  image: string;
  description: string;
  procedure: string;
  location?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
