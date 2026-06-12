/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Page } from '../types';
import { Plus, Phone, Mail, MapPin, Building } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  onOpenQuoteModal: () => void;
}

export default function Footer({ setCurrentPage, onOpenQuoteModal }: FooterProps) {
  
  const handleLinkClick = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-deep-navy text-white pt-16 pb-8 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          
          {/* COLUMN 1 - BRAND */}
          <div className="lg:col-span-1.5 flex flex-col gap-4">
            <div 
              onClick={() => handleLinkClick('home')} 
              className="flex items-center gap-3 cursor-pointer select-none group w-fit"
            >
              <div className="w-8 h-8 rounded-lg bg-sky-accent flex items-center justify-center text-white">
                <Plus className="w-4.5 h-4.5 stroke-[3.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold text-lg leading-none">Sawraj</span>
                <span className="text-[8px] font-medium tracking-[0.2em] uppercase text-white/70">
                  Pharmaceuticals
                </span>
              </div>
            </div>
            
            <p className="text-white/70 text-sm leading-relaxed mt-2">
              Manufacturing and supplying premium pharmaceutical capsules, injections, syrups, and tablets with precision and trust since 2000.
            </p>
            
            <div className="bg-white/5 border border-white/10 rounded-xl p-3 mt-2">
              <span className="text-xs text-sky-accent font-mono block mb-1">REGISTERED TAX ID</span>
              <span className="font-mono text-sm tracking-wide text-white/90">GST No. 06ADGFS5691G1ZR</span>
            </div>
          </div>

          {/* COLUMN 2 - QUICK LINKS */}
          <div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-sky-accent mb-4 border-l-2 border-sky-accent pl-3">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-white/85">
              <li>
                <button 
                  onClick={() => handleLinkClick('home')} 
                  className="hover:text-sky-accent transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('products')} 
                  className="hover:text-sky-accent transition-colors text-left"
                >
                  Our Products
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('about')} 
                  className="hover:text-sky-accent transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('contact')} 
                  className="hover:text-sky-accent transition-colors text-left"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenQuoteModal} 
                  className="hover:text-sky-accent transition-colors text-left text-cta-orange font-bold"
                >
                  Request Bulk Quote
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMN 3 - PRODUCTS */}
          <div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-sky-accent mb-4 border-l-2 border-sky-accent pl-3">
              Products
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-white/85">
              <li>
                <button 
                  onClick={() => handleLinkClick('products')} 
                  className="hover:text-sky-accent transition-colors text-left"
                >
                  Pharmaceutical Capsules
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('products')} 
                  className="hover:text-sky-accent transition-colors text-left"
                >
                  Pharmaceutical Injections
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('products')} 
                  className="hover:text-sky-accent transition-colors text-left"
                >
                  Pharmaceutical Syrups
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('products')} 
                  className="hover:text-sky-accent transition-colors text-left"
                >
                  Pharmaceutical Tablets
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMN 4 - LOCATIONS */}
          <div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-sky-accent mb-4 border-l-2 border-sky-accent pl-3">
              Locations
            </h4>
            <div className="flex flex-col gap-4 text-sm text-white/85">
              <div className="flex gap-2">
                <MapPin className="w-5 h-5 text-sky-accent shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-white">HEAD OFFICE</span>
                  <span className="text-white/70">Sirsa, Haryana, India — 125055</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Building className="w-5 h-5 text-sky-accent shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-white">BRANCH OFFICE</span>
                  <span className="text-white/70">Hisar, Haryana, India — 125001</span>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 5 - CONTACT */}
          <div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-sky-accent mb-4 border-l-2 border-sky-accent pl-3">
              Contact Info
            </h4>
            <div className="flex flex-col gap-3.5 text-sm">
              <a 
                href="tel:0807159999" 
                className="flex items-center gap-2.5 text-white/85 hover:text-sky-accent transition-colors font-mono"
              >
                <div className="p-1.5 rounded bg-white/5 text-sky-accent border border-white/10">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="font-semibold">08071-5XXXXX</span>
              </a>
              <a 
                href="mailto:enquiry@sawrajpharma.com" 
                className="flex items-center gap-2.5 text-white/85 hover:text-sky-accent transition-colors font-mono"
              >
                <div className="p-1.5 rounded bg-white/5 text-sky-accent border border-white/10">
                  <Mail className="w-4 h-4" />
                </div>
                <span>enquiry@sawrajpharma.com</span>
              </a>
              <div className="flex gap-2.5 text-xs text-white/55 mt-2">
                <span className="font-semibold text-sky-accent">HOURS:</span>
                <span>Mon – Sat: 9 AM – 6 PM<br />Sunday: Closed</span>
              </div>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/55">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} Sawraj Pharmaceuticals. All Rights Reserved. | Partnership Firm | Sirsa & Hisar, Haryana
          </p>
          <div className="flex gap-4">
            <span className="font-mono text-[10px] tracking-wider text-sky-accent">GSTIN: 06ADGFS5691G1ZR</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
