/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Page = 'home' | 'products' | 'about' | 'contact';

export type ProductCategory = 'capsules' | 'injections' | 'syrups' | 'tablets';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  benefits: string[];
  dosageForm: string;
  packaging: string;
  tags: string[];
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  productInterest: string;
  message: string;
  timestamp: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
