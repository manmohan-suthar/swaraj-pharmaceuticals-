/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Page, TimelineEvent } from '../types';
import { Target, Eye, Scale, Calendar, Award, MapPin, Building, ShieldCheck, CheckCircle } from 'lucide-react';

interface AboutUsProps {
  setCurrentPage: (page: Page) => void;
}

export default function AboutUs({ setCurrentPage }: AboutUsProps) {

  const timelineEvents: TimelineEvent[] = [
    {
      year: "2000",
      title: "Founded as a Partnership Firm in Sirsa, Haryana",
      description: "Sawraj Pharmaceuticals begins operations under the guidance and leadership of Mr. Aakash, focusing initially on capsules manufacturing for regional medical distributors."
    },
    {
      year: "2005",
      title: "Expanded Formulation Framework",
      description: "Extended active production to include liquid injections and syrup lines, widening supply channels to major clinics and private hospitals."
    },
    {
      year: "2010",
      title: "Extensive regional Distributor network",
      description: "Established distribution lines with pharmaceutical wholesellers across multiple districts of Haryana, consolidating regional market share."
    },
    {
      year: "2015",
      title: "Hisar Branch Office Established",
      description: "Opened secondary operations office in Hisar, Haryana to double delivery channels and decrease supply transit times to neighboring states."
    },
    {
      year: "2020",
      title: "GST Compliance & Tax Integration",
      description: "Formally registered under Indian federal GST structures (GST No: 06ADGFS5691G1ZR), solidifying transparent corporate accounting guidelines."
    },
    {
      year: "2024",
      title: "Continued Growth & Innovation",
      description: "Upgraded machinery, introduced new effervescent formats, and strengthened quality monitoring parameters to serve more hospitals."
    }
  ];

  return (
    <div className="w-full relative z-10 pt-20">
      
      {/* 7A. PAGE HERO */}
      <section className="relative h-[400px] bg-deep-navy text-white flex items-center overflow-hidden">
        {/* Background facility image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30" 
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1579165466511-73e21b319e65?q=80&w=1200&auto=format')` }} 
        />
        {/* Blur accent */}
        <div className="absolute inset-0 bg-gradient-to-r from-deep-navy via-deep-navy/85 to-primary-blue/45" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 w-full z-10 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-accent tracking-wide uppercase">
            <span className="cursor-pointer hover:text-white" onClick={() => setCurrentPage('home')}>Home</span>
            <span>&gt;</span>
            <span className="text-white">About Us</span>
          </div>
          
          <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight">
            Our Story of Care & Commitment
          </h1>
          
          <p className="font-sans text-sm md:text-base text-white/80 max-w-2xl">
            Established in 2000, Sawraj Pharmaceuticals has stood for precision, high chemical integrity, and accessible pharmaceutical quality in the heart of Haryana.
          </p>
        </div>
      </section>

      {/* 7B. FOUNDING STORY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Column Left (Image placeholder) */}
          <div className="md:col-span-5 relative flex justify-center">
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-sky-accent/20 rounded-full blur-3xl -z-10" />
            
            <div className="w-full max-w-[380px] aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl relative border-2 border-silver-border animate-float bg-soft-grey">
              {/* Fallback pattern representing Mr Aakash */}
              <div className="absolute inset-0 bg-gradient-to-tr from-deep-navy to-primary-blue flex flex-col items-center justify-center p-8 text-center text-white">
                <div className="w-24 h-24 rounded-full bg-white/15 flex items-center justify-center mb-4 border border-white/20 font-bold text-3xl">MA</div>
                <h4 className="font-display font-bold text-lg leading-snug">Mr. Aakash</h4>
                <p className="text-xs text-white/70 uppercase tracking-widest mt-1">Founder & Partner</p>
                <div className="mt-8 text-xs text-sky-accent/90 bg-white/10 px-4 py-2 rounded-full border border-white/10 font-mono">
                  Est. Sirsa, 2000
                </div>
              </div>
            </div>
          </div>

          {/* Column Right (Text narrative) */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-sans font-bold text-xs text-primary-blue tracking-widest uppercase">
                24+ Year Heritage
              </span>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-deep-navy">
                A Vision Rooted in Accessible Healthcare
              </h2>
            </div>

            <p className="text-slate-text text-sm leading-relaxed">
              Sawraj Pharmaceuticals was established in Sirsa, Haryana by <strong>Mr. Aakash</strong> with a clear purpose: to manufacture pharmaceutical-grade formulations that healthcare providers and patients across the region could confidently rely on.
            </p>

            <p className="text-slate-text text-sm leading-relaxed">
              What began as a focused processing operation has grown steadily over two decades. In 2015, we expanded our physical operations to Hisar, establishing a second location to better coordinate deliveries and logistics across Haryana’s healthcare ecosystem.
            </p>

            <p className="text-slate-text text-sm leading-relaxed">
              Today, we operate proudly as a GST-registered partnership firm, distributing millions of capsules, injections, syrups, and tablets annually to wholesale agents, state dispensaries, and retail institutions throughout northern India.
            </p>

            {/* Quote block */}
            <div className="border-l-4 border-cta-orange bg-cta-orange/5 p-5 rounded-r-xl mt-2 italic font-sans text-deep-navy text-sm leading-relaxed font-semibold">
              <span className="text-2xl text-cta-orange block h-3 leading-none select-none">❝</span>
              Our commitment has always been simple: every product we make must be safe, effective, and accessible. That principle has guided every decision since day one.
              <span className="block mt-2.5 text-right font-display text-xs not-italic font-bold text-slate-500 uppercase tracking-wider">
                — Mr. Aakash, Partner, Sawraj Pharmaceuticals
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* 7C. MISSION & VALUES */}
      <section className="py-20 bg-soft-grey border-y border-silver-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <h2 className="font-display font-bold text-2xl md:text-3xl text-deep-navy text-center mb-16">
            What We Stand For
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-7 border border-silver-border flex flex-col gap-5 shadow-sm hover:shadow-lg transition-all">
              <div className="h-1 w-16 bg-primary-blue rounded" />
              <div className="w-12 h-12 rounded-xl bg-primary-blue/10 flex items-center justify-center text-primary-blue">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-deep-navy">Our Mission</h3>
              <p className="text-slate-text text-xs leading-relaxed">
                To manufacture and supply high-quality pharmaceutical formulations that meet the healthcare needs of patients across Haryana, maintaining the highest possible standards of pharmaceutical purity and pricing guidelines.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-7 border border-silver-border flex flex-col gap-5 shadow-sm hover:shadow-lg transition-all">
              <div className="h-1 w-16 bg-muted-teal rounded" />
              <div className="w-12 h-12 rounded-xl bg-muted-teal/10 flex items-center justify-center text-muted-teal">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-deep-navy">Our Vision</h3>
              <p className="text-slate-text text-xs leading-relaxed">
                To become the most recommended domestic pharmaceutical manufacturer and supplier in Haryana, known throughout regional depots for physical formulation excellence, seamless invoicing, and transparent trade relations.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-7 border border-silver-border flex flex-col gap-5 shadow-sm hover:shadow-lg transition-all">
              <div className="h-1 w-16 bg-deep-navy rounded" />
              <div className="w-12 h-12 rounded-xl bg-deep-navy/10 flex items-center justify-center text-deep-navy">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-deep-navy">Our Values</h3>
              <p className="text-slate-text text-xs leading-relaxed">
                We believe in quality without compromises, transparent partner communication, absolute compliance with regional tax and drug codes, prompt deliveries, and placing patient health ahead of simple commerce.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 7D. COMPANY TIMELINE */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-deep-navy">
              Our Historical Journey
            </h2>
            <p className="text-slate-text text-xs mt-2">
              Over two decades of dedication to drug manufacturing and regional logistics in North India.
            </p>
          </div>

          {/* Timeline flow */}
          <div className="relative border-l-2 border-dashed border-silver-border/80 max-w-4xl mx-auto pl-8 flex flex-col gap-12">
            
            {timelineEvents.map((ev, idx) => (
              <div key={idx} className="relative group">
                
                {/* Timeline node */}
                <div className="absolute -left-12 top-0 w-8 h-8 rounded-full bg-white border-[3px] border-primary-blue flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                  <Calendar className="w-3.5 h-3.5 text-primary-blue" />
                </div>

                {/* Event text card */}
                <div className="bg-white border border-silver-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-sky-accent/40 transition-all">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-display font-extrabold text-lg text-primary-blue bg-primary-blue/5 px-2.5 py-0.5 rounded-lg border border-primary-blue/15">
                      {ev.year}
                    </span>
                    <h3 className="font-display font-bold text-base text-deep-navy">
                      {ev.title}
                    </h3>
                  </div>
                  <p className="text-slate-text text-xs leading-relaxed mt-2.5">
                    {ev.description}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* 7E. LEADERSHIP SECTION */}
      <section className="py-16 md:py-20 bg-soft-grey border-t border-silver-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <h2 className="font-display font-bold text-2xl md:text-3xl text-deep-navy text-center mb-16">
            Our Executive Leadership
          </h2>

          <div className="max-w-xl mx-auto bg-white border border-silver-border rounded-3xl p-6 md:p-8 flex flex-col items-center text-center shadow-md relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-primary-blue to-sky-accent" />
            
            {/* Round Avatar Placeholder */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary-blue to-sky-accent p-1 shadow-lg mb-6">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center font-display font-bold text-2xl text-deep-navy border border-silver-border">
                AA
              </div>
            </div>

            <h3 className="font-display font-bold text-xl text-deep-navy mb-1">
              Mr. Aakash
            </h3>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
              Partner & Founder
            </span>
            <span className="text-[11px] font-mono font-semibold text-primary-blue tracking-wide mt-1 block">
              Sawraj Pharmaceuticals · Sirsa
            </span>

            <hr className="border-silver-border w-24 my-6" />

            <p className="text-slate-text text-xs leading-relaxed max-w-sm">
              Mr. Aakash founded Sawraj Pharmaceuticals in 2000 with the goal of bringing highly reliable drug manufacturing to his home state of Haryana. With over two decades of hands-on experience in pharmaceutical science and supply chain management, he actively oversees manufacturing pipelines at both Sirsa and Hisar plants, ensuring that every batch bearing the Sawraj family name strictly meets local code and drug efficacy.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs text-slate-text font-semibold">
              <MapPin className="w-4 h-4 text-primary-blue" />
              <span>Sirsa & Hisar, Haryana</span>
            </div>
          </div>

        </div>
      </section>

      {/* 7F. COMPLIANCE & CERTIFICATIONS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-display font-bold text-2xl text-deep-navy text-center mb-12">
            Compliance & Business Credentials
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* 1 */}
            <div className="border border-silver-border bg-soft-grey p-5 rounded-2xl flex flex-col justify-between shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Tax Registry</span>
                <ShieldCheck className="w-5 h-5 text-success-green" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-deep-navy">GST Registration</h4>
                <p className="text-[11px] text-slate font-mono font-bold text-primary-blue mt-1">
                  GST No: 06ADGFS5691G1ZR
                </p>
                <p className="text-[11px] text-slate-text leading-relaxed mt-2.5">
                  Verified supplier and manufacturer under the Indian state tax structures.
                </p>
              </div>
            </div>

            {/* 2 */}
            <div className="border border-silver-border bg-soft-grey p-5 rounded-2xl flex flex-col justify-between shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Legal Setup</span>
                <CheckCircle className="w-5 h-5 text-success-green" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-deep-navy">Partnership Firm</h4>
                <p className="text-[11px] text-slate-text font-semibold mt-1">
                  Act compliant setup
                </p>
                <p className="text-[11px] text-slate-text leading-relaxed mt-2.5">
                  Operated legally as a registered Partnership Firm with Mr. Aakash at the operational helm.
                </p>
              </div>
            </div>

            {/* 3 */}
            <div className="border border-silver-border bg-soft-grey p-5 rounded-2xl flex flex-col justify-between shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Operations</span>
                <MapPin className="w-5 h-5 text-success-green" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-deep-navy">Haryana Presence</h4>
                <p className="text-[11px] text-slate-text font-semibold mt-1">
                  Sirsa & Hisar dual offices
                </p>
                <p className="text-[11px] text-slate-text leading-relaxed mt-2.5">
                  Local physical plants fully registered in compliance with Haryana drug safety departments.
                </p>
              </div>
            </div>

            {/* 4 */}
            <div className="border border-silver-border bg-soft-grey p-5 rounded-2xl flex flex-col justify-between shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Activities</span>
                <Award className="w-5 h-5 text-success-green" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-deep-navy">Manufacturer & Supplier</h4>
                <p className="text-[11px] text-slate-text font-[600] mt-1">
                  Fully verified pharma lines
                </p>
                <p className="text-[11px] text-slate-text leading-relaxed mt-2.5">
                  Approved to compound capsules, tablet formats, sterile water injectables, and liquid syrups.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
