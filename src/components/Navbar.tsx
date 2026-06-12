/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Plus } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onOpenQuoteModal: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, onOpenQuoteModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'Products', value: 'products' },
    { label: 'About Us', value: 'about' },
    { label: 'Contact Us', value: 'contact' },
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-silver-border py-3 shadow-md text-deep-navy'
          : 'bg-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        
        {/* LOGO (Left) */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          {/* Medical Cross Icon */}
          <div className="w-9 h-9 rounded-lg bg-sky-accent flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
            <Plus className="w-5 h-5 stroke-[3px]" />
          </div>
          <div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl leading-none tracking-tight">
                <span className={isScrolled ? 'text-primary-blue' : 'text-white'}>Sawraj</span>
              </span>
              <span className={`text-[9px] font-medium tracking-[0.22em] uppercase ${
                isScrolled ? 'text-slate-text' : 'text-white/90'
              }`}>
                Pharmaceuticals
              </span>
            </div>
          </div>
        </div>

        {/* NAV LINKS (Center) - Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentPage === item.value;
            return (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`text-[15px] font-semibold transition-all relative py-1.5 ${
                  isActive
                    ? isScrolled 
                      ? 'text-primary-blue' 
                      : 'text-white'
                    : isScrolled
                    ? 'text-slate-text/90 hover:text-primary-blue'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                {/* Underline slide in */}
                {isActive && (
                  <span 
                    className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full ${
                      isScrolled ? 'bg-primary-blue' : 'bg-white'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* RIGHT SIDE - Phone + CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href="tel:0807159999"
            className={`flex items-center gap-2 text-sm font-mono tracking-tight transition-colors ${
              isScrolled ? 'text-slate-text hover:text-primary-blue' : 'text-white/90 hover:text-white'
            }`}
          >
            <div className={`p-1.5 rounded-full ${isScrolled ? 'bg-soft-grey text-primary-blue' : 'bg-white/10 text-white'}`}>
              <Phone className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold">08071-5XXXXX</span>
          </a>
          <button
            onClick={onOpenQuoteModal}
            className="bg-cta-orange hover:bg-cta-orange-hover text-white font-semibold text-sm py-2.5 px-6 rounded-xl hover:scale-[1.04] active:scale-95 transition-all shadow-md cta-trigger"
          >
            Get a Quote
          </button>
        </div>

        {/* Hamburger Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-2 rounded-lg ${
              isScrolled ? 'text-deep-navy bg-soft-grey' : 'text-white bg-white/10'
            }`}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* MOBILE DRAWER OVERLAY */}
      <div
        className={`fixed inset-0 top-[60px] bg-deep-navy/95 backdrop-blur-lg z-30 transition-all duration-300 md:hidden flex flex-col justify-between py-12 px-6 ${
          isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
      >
        <div className="flex flex-col gap-6 text-center">
          {navItems.map((item, idx) => {
            const isActive = currentPage === item.value;
            return (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                style={{ transitionDelay: `${idx * 50}ms` }}
                className={`text-2xl font-semibold tracking-wide py-2 block ${
                  isActive ? 'text-sky-accent' : 'text-white/80'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        
        <div className="flex flex-col gap-6 items-center px-4">
          <a
            href="tel:0807159999"
            className="flex items-center gap-3 text-lg font-mono text-white/90"
          >
            <Phone className="w-5 h-5 text-sky-accent" />
            <span>08071-5XXXXX</span>
          </a>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenQuoteModal();
            }}
            className="w-full bg-cta-orange hover:bg-cta-orange-hover py-3 text-white font-bold rounded-xl text-center shadow-lg"
          >
            Get a Quote
          </button>
          
          <div className="text-center text-xs text-white/40 mt-4 leading-relaxed font-mono">
            GST No: 06ADGFS5691G1ZR<br />
            Sirsa & Hisar, Haryana
          </div>
        </div>
      </div>
    </header>
  );
}
