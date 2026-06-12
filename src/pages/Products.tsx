/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Page, ProductCategory, Product } from '../types';
import { Pill, Syringe, Droplet, GlassWater, ArrowRight, MessageSquare, Phone, Info, Check } from 'lucide-react';

interface ProductsProps {
  setCurrentPage: (page: Page) => void;
  onOpenQuoteModal: (preFilledInterest?: string) => void;
}

export default function Products({ setCurrentPage, onOpenQuoteModal }: ProductsProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | ProductCategory>('all');
  const [selectedProductDetails, setSelectedProductDetails] = useState<Product | null>(null);

  const productList: Product[] = [
    {
      id: "hard-gel-capsules",
      name: "Hard Gelatin Capsules",
      category: "capsules",
      description: "Multi-strength hard gelatin capsules available in standard and custom shell colors, offering precise dosage filling and exceptional dissolution stability.",
      dosageForm: "Capsule (Hard Shell)",
      packaging: "10x10 Alu-Alu / Blister Pack",
      benefits: ["Precise pharmaceutical-grade dosing", "Fast gastric dissolution", "Excellent shell moisture resistance"],
      tags: ["Manufacturer", "Supplier", "Sirsa HQ"]
    },
    {
      id: "soft-gel-capsules",
      name: "Soft Gelatin Capsules",
      category: "capsules",
      description: "Oil-based and liquid-filled soft gel formulations with advanced bio-absorption indexes, manufactured in tightly controlled relative humidity chambers.",
      dosageForm: "Capsule (Soft Gel)",
      packaging: "10x1x10 Blister / Bottle",
      benefits: ["Maximum lipophilic bioavailability", "Hermetic oxygen seal barrier", "Smooth easy-swallow gelatin texture"],
      tags: ["Manufacturer", "Supplier", "Sirsa HQ"]
    },
    {
      id: "sterile-aqueous-injections",
      name: "Sterile Aqueous Injections",
      category: "injections",
      description: "Aqueous injectable formulations sterilized in modern autoclave chambers for safe intramuscular and intravenous administration in clinical facilities.",
      dosageForm: "Liquid Injection (Aqueous)",
      packaging: "1ml/2ml Ampoules & Vials",
      benefits: ["100% aseptic manufacturing", "Zero pyrogen verification", "Standardized isotonic compatibility"],
      tags: ["Manufacturer", "Supplier", "Hisar Branch"]
    },
    {
      id: "dry-powder-injections",
      name: "Dry Powder Sterile Injections",
      category: "injections",
      description: "Lyophilized powder injections packaged together with sterile water for reconstitution, preserving the molecular viability of sensitive compounds.",
      dosageForm: "Dry Injectable Powder",
      packaging: "Single Use Vial + Sterile Water",
      benefits: ["Extended biochemical shelf life", "Aseptic vacuum freeze-dried", "Instant clear medical reconstitution"],
      tags: ["Manufacturer", "Supplier", "Hisar Branch"]
    },
    {
      id: "oral-suspension-syrups",
      name: "Oral Suspension Syrups",
      category: "syrups",
      description: "Homogenized liquid oral suspensions with stable active pharmaceutical ingredient distribution and premium flavoring for pediatric compliance.",
      dosageForm: "Liquid Oral Suspension",
      packaging: "60ml / 100ml / 200ml Pet Bottle",
      benefits: ["Uniform micro-particulate distribution", "Optimized pH stability", "Palatable flavoring profiles"],
      tags: ["Manufacturer", "Trading Firm", "Sirsa HQ"]
    },
    {
      id: "dry-syrup-suspensions",
      name: "Dry Syrup Formulations",
      category: "syrups",
      description: "Highly stable powder-for-suspension syrups, designed to be reconstituted with pure distilled water at the exact point of dispensing.",
      dosageForm: "Dry Powder for Oral Liquid",
      packaging: "30g Powder in Amber Glass/Pet",
      benefits: ["Excellent moisture preservation", "Enhanced room temperature shelf stability", "No active ingredient degradation"],
      tags: ["Manufacturer", "Supplier", "Haryana Local"]
    },
    {
      id: "film-coated-tablets",
      name: "Film-Coated Tablets",
      category: "tablets",
      description: "Solid oral tablets coated with protective layers for taste masking, prevention of stomach irritation, and stomach-acid survival profiles.",
      dosageForm: "Tablet (Film Coated)",
      packaging: "10x10 Alu-Alu Strip Pack",
      benefits: ["Complete taste and odor masking", "Smooth polymer exterior", "Predictable disintegration indexes"],
      tags: ["Manufacturer", "Supplier", "Sirsa HQ"]
    },
    {
      id: "effervescent-tablets",
      name: "Effervescent Tablets",
      category: "tablets",
      description: "Specialized carbon-releasing tablets that dissolve rapidly in water to produce a carbonated, easily digestible medicinal solution.",
      dosageForm: "Tablet (Effervescent)",
      packaging: "10/20 Tablets Tube Pack",
      benefits: ["Highly rapid systemic absorption", "Reduced esophageal irritation risk", "Pleasant fizzy taste"],
      tags: ["Supplier", "Trading Firm", "Hisar Branch"]
    }
  ];

  const filteredProducts = selectedFilter === 'all'
    ? productList
    : productList.filter(p => p.category === selectedFilter);

  const getCategoryDetails = (cat: ProductCategory) => {
    switch (cat) {
      case 'capsules':
        return { label: 'Capsules', icon: Pill, color: 'text-primary-blue bg-primary-blue/10 border-primary-blue' };
      case 'injections':
        return { label: 'Injections', icon: Syringe, color: 'text-muted-teal bg-muted-teal/10 border-muted-teal' };
      case 'syrups':
        return { label: 'Syrups', icon: Droplet, color: 'text-sky-accent bg-sky-accent/10 border-sky-accent' };
      case 'tablets':
        return { label: 'Tablets', icon: GlassWater, color: 'text-deep-navy bg-deep-navy/10 border-deep-navy' };
    }
  };

  return (
    <div className="w-full relative z-10 pt-20">
      
      {/* 6A. PAGE HERO (Compact) */}
      <section className="relative py-24 bg-gradient-to-r from-deep-navy to-primary-blue text-white overflow-hidden">
        
        {/* Subtle Molecular Background Matrix Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1.5px,transparent_1.5px)] bg-[size:24px_24px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-4">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-accent/80 tracking-wide uppercase">
            <span className="cursor-pointer hover:text-white" onClick={() => setCurrentPage('home')}>Home</span>
            <span>&gt;</span>
            <span className="text-white">Our Products</span>
          </div>

          {/* Heading */}
          <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight mt-1">
            Our Product Portfolio
          </h1>

          <p className="font-sans text-sm md:text-base leading-relaxed text-white/80 max-w-2xl">
            Precision-engineered, quality-assured pharmaceutical formulations — manufactured, supplied, and traded directly from Haryana.
          </p>

        </div>
      </section>

      {/* 6B. FILTER / CATEGORY TABS - Dynamic Sticky Bar */}
      <section className="sticky top-[60px] md:top-[68px] z-30 bg-white border-b border-silver-border py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1">
            
            {/* All */}
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 transition-all ${
                selectedFilter === 'all'
                  ? 'bg-primary-blue text-white shadow-md'
                  : 'bg-soft-grey border border-silver-border text-slate-text hover:bg-slate-100'
              }`}
            >
              All Formulations
            </button>

            {/* Capsules */}
            <button
              onClick={() => setSelectedFilter('capsules')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 flex items-center gap-2 transition-all ${
                selectedFilter === 'capsules'
                  ? 'bg-primary-blue text-white shadow-md'
                  : 'bg-soft-grey border border-silver-border text-slate-text hover:bg-slate-100'
              }`}
            >
              <Pill className="w-3.5 h-3.5" />
              Capsules
            </button>

            {/* Injections */}
            <button
              onClick={() => setSelectedFilter('injections')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 flex items-center gap-2 transition-all ${
                selectedFilter === 'injections'
                  ? 'bg-primary-blue text-white shadow-md'
                  : 'bg-soft-grey border border-[rgba(26,111,191,0.2)] text-slate-text hover:bg-slate-100'
              }`}
            >
              <Syringe className="w-3.5 h-3.5" />
              Injections
            </button>

            {/* Syrups */}
            <button
              onClick={() => setSelectedFilter('syrups')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 flex items-center gap-2 transition-all ${
                selectedFilter === 'syrups'
                  ? 'bg-primary-blue text-white shadow-md'
                  : 'bg-soft-grey border border-silver-border text-slate-text hover:bg-slate-100'
              }`}
            >
              <Droplet className="w-3.5 h-3.5" />
              Syrups
            </button>

            {/* Tablets */}
            <button
              onClick={() => setSelectedFilter('tablets')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 flex items-center gap-2 transition-all ${
                selectedFilter === 'tablets'
                  ? 'bg-primary-blue text-white shadow-md'
                  : 'bg-soft-grey border border-silver-border text-slate-text hover:bg-slate-100'
              }`}
            >
              <GlassWater className="w-3.5 h-3.5" />
              Tablets
            </button>

          </div>
        </div>
      </section>

      {/* 6C. PRODUCT GRID */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((p) => {
              const catDet = getCategoryDetails(p.category);
              const CatIcon = catDet.icon;
              return (
                <div
                  key={p.id}
                  className="bg-white border border-silver-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all flex flex-col justify-between"
                >
                  {/* Category Accent Bar */}
                  <div className={`h-[5px] w-full bg-gradient-to-r from-primary-blue to-sky-accent`} />

                  <div className="p-6 md:p-8 flex-1 flex flex-col">
                    
                    {/* Header: Badge & Icon */}
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-2.5 rounded-xl ${catDet.color.split(' ')[1]} ${catDet.color.split(' ')[0]} border flex items-center justify-center`}>
                        <CatIcon className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      <span className="px-3 py-1 rounded bg-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        {catDet.label}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-lg text-deep-navy mb-2">
                      {p.name}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-text text-xs leading-relaxed mb-6 flex-1">
                      {p.description}
                    </p>

                    {/* Details Box */}
                    <div className="bg-soft-grey rounded-xl p-4 flex flex-col gap-2 border border-silver-border/60 mb-6 font-sans text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-450 font-semibold uppercase tracking-wider text-[9px]">Form:</span>
                        <span className="font-semibold text-deep-navy">{p.dosageForm}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-450 font-semibold uppercase tracking-wider text-[9px]">Packaging:</span>
                        <span className="font-semibold text-deep-navy">{p.packaging}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {p.tags.map((t, i) => (
                        <span key={i} className="px-2 py-0.5 bg-sky-accent/5 border border-sky-accent/15 rounded text-[10px] font-semibold text-primary-blue uppercase tracking-wide">
                          {t}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* CTAs */}
                  <div className="p-6 md:p-8 pt-0 flex gap-2 border-t border-silver-border/40 mt-auto bg-slate-50/50">
                    <button
                      onClick={() => setSelectedProductDetails(p)}
                      className="px-4 py-3 rounded-xl border border-silver-border bg-white text-slate-text hover:bg-slate-50 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <Info className="w-3.5 h-3.5 text-primary-blue" />
                      Specs
                    </button>
                    <button
                      onClick={() => onOpenQuoteModal(p.name)}
                      className="flex-1 bg-cta-orange hover:bg-cta-orange-hover text-white font-bold text-xs py-3 rounded-xl hover:scale-[1.02] transition-all inline-flex items-center justify-center gap-1.5 shadow-sm active:scale-95 text-center cta-trigger"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Send Enquiry
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6D. ENQUIRY CTA STRIP */}
      <section className="py-16 bg-soft-grey border-t border-silver-border">
        <div className="max-w-4xl mx-auto px-4 text-center flex flex-col gap-6 items-center">
          <h3 className="font-display font-bold text-2xl text-deep-navy">
            Need a Custom Pharmaceutical Formulation?
          </h3>
          <p className="text-slate-text text-sm md:text-base max-w-2xl leading-relaxed">
            We work extensively with accredited medical distributors, government hospitals, regional clinics, and retailers across Haryana. Reach out with your exact specifications, and our team will prepare a formal proposal on same-day basis.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 mt-2">
            <button
              onClick={() => onOpenQuoteModal()}
              className="bg-cta-orange hover:bg-cta-orange-hover text-white font-bold py-3.5 px-8 rounded-xl hover:scale-[1.04] transition-all shadow-md cta-trigger"
            >
              Send Product Enquiry
            </button>
            <a
              href="tel:0807159999"
              className="px-8 py-3.5 rounded-xl border-2 border-primary-blue text-primary-blue font-bold hover:bg-primary-blue hover:text-white transition-all inline-flex items-center gap-2 text-sm"
            >
              <Phone className="w-4 h-4" />
              Call Us Now
            </a>
          </div>
        </div>
      </section>

      {/* SPECIFICATIONS VIEW MODAL */}
      {selectedProductDetails && (
        <div className="fixed inset-0 bg-deep-navy/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div 
            className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full border border-silver-border shadow-2xl relative animate-float animate-none"
            role="dialog"
            aria-modal="true"
          >
            {/* Header bar */}
            <div className="bg-primary-blue text-white px-6 md:px-8 py-5 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-sky-accent block">Formulation Specs</span>
                <h4 className="font-display font-bold text-lg">{selectedProductDetails.name}</h4>
              </div>
              <button
                onClick={() => setSelectedProductDetails(null)}
                className="text-white hover:text-sky-accent py-1 px-3 bg-white/10 rounded-lg text-sm font-bold"
              >
                Close
              </button>
            </div>

            {/* Description & Specs list */}
            <div className="p-6 md:p-8 flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
              
              <div>
                <span className="font-display font-medium text-xs text-slate-450 uppercase tracking-widest block mb-2">Scientific Description</span>
                <p className="text-slate-text text-sm leading-relaxed">{selectedProductDetails.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-soft-grey rounded-2xl p-4 border border-silver-border">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Administration Form</span>
                  <span className="font-semibold text-deep-navy text-sm block mt-1">{selectedProductDetails.dosageForm}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Custom Packaging</span>
                  <span className="font-semibold text-deep-navy text-sm block mt-1">{selectedProductDetails.packaging}</span>
                </div>
              </div>

              <div>
                <span className="font-display font-medium text-xs text-slate-450 uppercase tracking-widest block mb-3">Key Therapeutic Highlights</span>
                <ul className="flex flex-col gap-2.5">
                  {selectedProductDetails.benefits.map((b, i) => (
                    <li key={i} className="flex gap-2.5 text-sm items-start">
                      <div className="w-5 h-5 rounded-full bg-success-green/10 flex items-center justify-center text-success-green shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-slate-700">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Footer buttons */}
            <div className="bg-soft-grey border-t border-silver-border px-6 md:px-8 py-5 flex items-center justify-between">
              <span className="text-xs text-slate-text font-mono font-semibold uppercase tracking-wider">GSTIN COMPLIANT</span>
              <button
                onClick={() => {
                  const name = selectedProductDetails.name;
                  setSelectedProductDetails(null);
                  onOpenQuoteModal(name);
                }}
                className="bg-cta-orange hover:bg-cta-orange-hover text-white font-bold text-xs py-2.5 px-6 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-md cta-trigger"
              >
                Send Direct Enquiry
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
