import { Procedure, Unit, Testimonial, BeforeAfterItem, FAQItem } from '../types';
import proceduresJson from './procedures.json';
import unitsJson from './units.json';
import testimonialsJson from './testimonials.json';
import beforeAfterJson from './beforeAfter.json';
import faqsJson from './faqs.json';

export const MAIN_WHATSAPP_PHONE = '51993345221';
export const MAIN_WHATSAPP_FORMATTED = '(51) 99334-5221';
export const MAIN_INSTAGRAM = 'https://www.instagram.com/hufflife';
export const MAIN_TIKTOK = 'https://www.tiktok.com/@huff.life';
export const CLINIC_CNPJ = '44.493.782/0001-13';

export const PROCEDURES_DATA: Procedure[] = proceduresJson as Procedure[];
export const UNITS_DATA: Unit[] = unitsJson as Unit[];
export const TESTIMONIALS_DATA: Testimonial[] = testimonialsJson as Testimonial[];
export const BEFORE_AFTER_DATA: BeforeAfterItem[] = beforeAfterJson as BeforeAfterItem[];
export const FAQ_DATA: FAQItem[] = faqsJson as FAQItem[];
