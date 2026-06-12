/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { 
  ChevronLeft, ChevronRight, Check, Award, MapPin, 
  Layers, CheckCircle, Factory, ShieldCheck, HeartPulse, 
  Users, TrendingUp, Ship, Star, ArrowRight, Pill, 
  Syringe, Droplet, GlassWater
} from 'lucide-react';

interface HomeProps {
  setCurrentPage: (page: Page) => void;
  onOpenQuoteModal: () => void;
}

export default function Home({ setCurrentPage, onOpenQuoteModal }: HomeProps) {
  // Hero Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0);
  
  // Custom interactive stats counter variables (simulated countUp on viewport entry)
  const [stats, setStats] = useState({ years: 0, cities: 0, lines: 0, compliance: 0 });

  // Testimonial Current Index
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // 3D Card Tilt mouse coordinates for Category cards
  const [tiltedCardIdx, setTiltedCardIdx] = useState<number | null>(null);
  const [tiltStyle, setTiltStyle] = useState({});

  const slides = [
    {
      title: "Crafting Medicines, Building Trust.",
      subtitle: "Est. 2000 · Haryana, India",
      description: "Since 2000, Sawraj Pharmaceuticals has delivered precision-formulated capsules, injections, syrups, and tablets to healthcare providers across Haryana and beyond.",
      image: "https://images.unsplash.com/photo-1579165466511-73e21b319e65?q=80&w=1200&auto=format",
      cta1: "Explore Products",
      cta1Page: "products" as Page,
      cta2: "Learn About Us",
      cta2Page: "about" as Page,
      overlayClass: "bg-gradient-to-r from-deep-navy/85 to-deep-navy/35"
    },
    {
      title: "Your Partner in Pharmaceutical Excellence",
      subtitle: "From Sirsa to Your Pharmacy",
      description: "From our state-of-the-art facilities in Sirsa and Hisar, we manufacture and supply WHO-compliant pharmaceutical formulations to distributors, hospitals, and retail pharmacies.",
      image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=1200&auto=format",
      cta1: "View Our Products",
      cta1Page: "products" as Page,
      cta2: "Contact Us",
      cta2Page: "contact" as Page,
      overlayClass: "bg-gradient-to-r from-primary-blue/80 to-deep-navy/40"
    },
    {
      title: "Science-Backed. Quality-Assured.",
      subtitle: "Precision at Every Step",
      description: "Every batch we produce undergoes rigorous quality testing. We are committed to manufacturing standards that protect patient health and meet regulatory compliance.",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1200&auto=format",
      cta1: "Get a Quote",
      onCta1Click: onOpenQuoteModal,
      cta2: "About Our Process",
      cta2Page: "about" as Page,
      overlayClass: "bg-gradient-to-r from-deep-navy/90 to-primary-blue/30"
    }
  ];

  const trustStripItems = [
    "GST Certified Manufacturer",
    "Established Since 2000",
    "Sirsa & Hisar, Haryana",
    "Capsules · Tablets · Syrups · Injections",
    "Trusted by Professionals"
  ];

  const categories = [
    {
      id: "capsules",
      title: "Capsules",
      description: "Precision-formulated hard and soft gel capsules manufactured in controlled environments for accurate dosage.",
      tag: "Manufacturer & Supplier",
      icon: Pill,
      color: "from-primary-blue to-sky-accent"
    },
    {
      id: "injections",
      title: "Injections",
      description: "Sterile injectable formulations produced in aseptic conditions meeting the highest clinical benchmarks.",
      tag: "Manufacturer & Supplier",
      icon: Syringe,
      color: "from-muted-teal to-sky-accent"
    },
    {
      id: "syrups",
      title: "Syrups",
      description: "Liquid oral formulations crafted for consistent concentration, pleasant palatability, and stability.",
      tag: "Manufacturer & Supplier",
      icon: Droplet,
      color: "from-sky-accent to-primary-blue"
    },
    {
      id: "tablets",
      title: "Tablets",
      description: "Compressed tablets manufactured with uniform weight and dissolution profiles for reliable outcomes.",
      tag: "Manufacturer & Supplier",
      icon: GlassWater,
      color: "from-deep-navy to-primary-blue"
    }
  ];

  const testimonials = [
    {
      quote: "Sawraj Pharmaceuticals has been our trusted supplier for over 5 years. Their capsules and tablets consistently meet our quality expectations, and Mr. Aakash ensures every order is fulfilled on time.",
      author: "Pharmacist",
      location: "Sirsa District Hospital",
      stars: 5
    },
    {
      quote: "We distribute their syrup range across Hisar and surrounding areas. The product quality is reliable, and the GST documentation is always accurate and prompt. A professional team to work with.",
      author: "Medical Distributor",
      location: "Hisar",
      stars: 5
    },
    {
      quote: "Their injectable formulations are sterile, well-packaged, and come with complete batch documentation. We recommend Sawraj to other clinics in our network without hesitation.",
      author: "Clinic Owner",
      location: "Haryana",
      stars: 5
    }
  ];

  // Auto-advance hero slides & slide progress indicator
  useEffect(() => {
    setSlideProgress(0);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    const stepMs = 50;
    const progressInterval = setInterval(() => {
      setSlideProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + (stepMs / 5000) * 100;
      });
    }, stepMs);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [currentSlide]);

  // Hook for simulating stats counting when component renders/scrolls
  useEffect(() => {
    const target = { years: 20, cities: 2, lines: 4, compliance: 100 };
    const duration = 1200;
    const steps = 30;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        years: Math.min(Math.round((target.years / steps) * step), target.years),
        cities: Math.min(Math.round((target.cities / steps) * step), target.cities),
        lines: Math.min(Math.round((target.lines / steps) * step), target.lines),
        compliance: Math.min(Math.round((target.compliance / steps) * step), target.compliance),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // 3D Tilt handlers
  const handleMouseMoveTilt = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Max 6deg tilt rotation
    const rotX = -(y / (box.height / 2)) * 6;
    const rotY = (x / (box.width / 2)) * 6;
    
    setTiltedCardIdx(index);
    setTiltStyle({
      transform: `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
      transition: 'none'
    });
  };

  const handleMouseLeaveTilt = () => {
    setTiltedCardIdx(null);
    setTiltStyle({
      transform: 'perspective(800px) rotateX(0deg) rotateY(0deg)',
      transition: 'transform 0.4s ease'
    });
  };

  return (
    <div className="w-full">
      
      {/* 5A. HERO SECTION - Full-Screen Crossfade Slider */}
      <section className="relative h-[100vh] min-h-[600px] w-full overflow-hidden bg-deep-navy text-white">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 flex items-center ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background image overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] ease-out-sine" 
              style={{ 
                backgroundImage: `url(${slide.image})`,
                transform: idx === currentSlide ? 'scale(1.05) translateY(0)' : 'scale(1) translateY(10px)'
              }} 
            />
            
            {/* Overlay Gradient */}
            <div className={`absolute inset-0 ${slide.overlayClass}`} />

            {/* Slide Content */}
            <div className="relative max-w-7xl mx-auto w-full px-4 md:px-8 mt-12 z-20">
              <div className="max-w-2xl flex flex-col gap-5">
                
                {/* Eyebrow */}
                <div className="inline-flex items-center gap-2">
                  <span className="h-[2px] w-8 bg-sky-accent rounded" />
                  <span className="font-sans font-semibold text-xs tracking-[0.25em] uppercase text-sky-accent">
                    {slide.subtitle}
                  </span>
                </div>

                {/* H1 Title */}
                <h1 className="font-display font-extrabold text-[40px] md:text-[56px] leading-[1.1] tracking-tight">
                  {slide.title}
                </h1>

                {/* Tagline Italic */}
                <p className="font-sans text-[15px] md:text-lg leading-relaxed text-slate-100/90 max-w-xl">
                  {slide.description}
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-4 mt-4">
                  {slide.cta1 && (
                    <button
                      onClick={() => {
                        if (slide.onCta1Click) {
                          slide.onCta1Click();
                        } else if (slide.cta1Page) {
                          setCurrentPage(slide.cta1Page);
                        }
                      }}
                      className="bg-cta-orange hover:bg-cta-orange-hover text-white font-bold py-3.5 px-8 rounded-xl hover:scale-[1.04] transition-all duration-300 shadow-xl"
                    >
                      {slide.cta1}
                    </button>
                  )}
                  {slide.cta2 && (
                    <button
                      onClick={() => slide.cta2Page && setCurrentPage(slide.cta2Page)}
                      className="bg-transparent hover:bg-white/10 text-white font-semibold py-3.5 px-8 border-2 border-white/80 rounded-xl transition-all duration-300"
                    >
                      {slide.cta2}
                    </button>
                  )}
                </div>

              </div>
            </div>
          </div>
        ))}

        {/* CHEVRON NAVIGATION ARROWS */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 backdrop-blur-sm text-white hover:scale-110 active:scale-95 transition-all"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5px]" />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 backdrop-blur-sm text-white hover:scale-110 active:scale-95 transition-all"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6 stroke-[2.5px]" />
        </button>

        {/* BOTTOM NAVIGATION DOTS */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                idx === currentSlide 
                  ? 'bg-sky-accent border-sky-accent scale-110' 
                  : 'bg-transparent border-white/50 hover:border-white'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* THIN PROGRESS BAR AT BOTTOM */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
          <div 
            className="h-full bg-sky-accent transition-all duration-500 ease-linear"
            style={{ width: `${slideProgress}%` }}
          />
        </div>
      </section>

      {/* 5B. TRUST STRIP */}
      <section className="bg-soft-grey border-b border-silver-border py-4 relative z-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="overflow-x-auto whitespace-nowrap flex items-center justify-between gap-8 no-scrollbar scroll-smooth">
            {trustStripItems.map((item, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-2.5 shrink-0"
              >
                <div className="w-5 h-5 rounded-full bg-success-green/10 flex items-center justify-center text-success-green">
                  <Check className="w-3 h-3 stroke-[3px]" />
                </div>
                <span className="font-sans font-semibold text-xs text-slate-text tracking-wide">
                  {item}
                </span>
                {idx < trustStripItems.length - 1 && (
                  <div className="hidden md:block h-4 w-[1px] bg-slate-300/60 ml-8" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5C. ABOUT TEASER SECTION */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5 border-l-4 border-sky-accent pl-4">
              <span className="font-sans font-bold text-xs text-sky-accent tracking-[0.2em] uppercase">
                Who We Are
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-deep-navy leading-tight">
                Two Decades of Pharmaceutical Excellence in Haryana
              </h2>
            </div>
            
            <p className="text-slate-text text-base leading-relaxed">
              Founded in 2000 by <strong>Mr. Aakash</strong>, Sawraj Pharmaceuticals has grown from a dedicated partnership firm in Sirsa into one of Haryana's reliable names in pharmaceutical manufacturing and supply.
            </p>
            
            <p className="text-slate-text text-base leading-relaxed">
              Operating from dual facilities in Sirsa and Hisar, we manufacture, supply, and trade a comprehensive range of pharmaceutical formulations — engineered for efficacy, packaged for safety, and delivered with precision.
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6 bg-soft-grey border border-silver-border rounded-2xl p-6 mt-4">
              <div className="text-center">
                <span className="font-display font-extrabold text-3xl md:text-4xl text-primary-blue block">
                  {stats.years}+
                </span>
                <span className="text-xs font-semibold text-slate-text mt-1 block">Years of Operation</span>
              </div>
              <div className="text-center">
                <span className="font-display font-extrabold text-3xl md:text-4xl text-sky-accent block">
                  {stats.cities}
                </span>
                <span className="text-xs font-semibold text-slate-text mt-1 block">Operational Facilities</span>
              </div>
              <div className="text-center">
                <span className="font-display font-extrabold text-3xl md:text-4xl text-deep-navy block">
                  {stats.lines}
                </span>
                <span className="text-xs font-semibold text-slate-text mt-1 block">Product Lines</span>
              </div>
            </div>

            <button
              onClick={() => setCurrentPage('about')}
              className="group inline-flex items-center gap-2 mt-4 text-primary-blue font-bold hover:text-deep-navy transition-all text-left w-fit"
            >
              Discover Our Story 
              <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1.5 transition-transform" />
            </button>

          </div>

          {/* Right Image */}
          <div className="md:col-span-5 relative flex justify-center">
            {/* Visual circle blur background accent decorative */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary-blue/10 rounded-full blur-3xl -z-10" />
            
            {/* Image card with premium frame */}
            <div className="w-full relative aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl animate-float border-2 border-silver-border">
              <img 
                src="https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=800&auto=format" 
                alt="Sawraj Pharmaceutical facility operations" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white text-sm font-semibold flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-sky-accent shrink-0" />
                <span>Sirsa Head Office & Manufacturing</span>
              </div>
            </div>

            {/* Float Badge */}
            <div className="absolute -top-6 -right-6 bg-white border border-silver-border py-4 px-6 rounded-2xl shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-success-green/10 flex items-center justify-center text-success-green shrink-0">
                <Award className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-450 uppercase tracking-widest block">Quality Seal</span>
                <span className="text-xs font-semibold text-deep-navy block">100% Compliant</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5D. PRODUCT CATEGORIES SECTION */}
      <section className="py-20 bg-soft-grey border-y border-silver-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
            <span className="font-sans font-bold text-xs text-primary-blue tracking-[0.2em] uppercase">
              Our Formulations
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-deep-navy leading-tight">
              A Complete Range of Pharmaceutical Products
            </h2>
            <p className="text-slate-text text-sm">
              Every product in our portfolio is manufactured under strict quality protocols, ensuring safe and effective formulations for healthcare providers nationwide.
            </p>
          </div>

          {/* 4-column Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => {
              const IconComp = cat.icon;
              return (
                <div
                  key={cat.id}
                  onMouseMove={(e) => handleMouseMoveTilt(e, idx)}
                  onMouseLeave={handleMouseLeaveTilt}
                  style={tiltedCardIdx === idx ? tiltStyle : {}}
                  onClick={() => setCurrentPage('products')}
                  className="bg-white border border-silver-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="h-1.5 w-full bg-gradient-to-r from-primary-blue to-sky-accent" />
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="w-12 h-12 rounded-xl bg-primary-blue/10 flex items-center justify-center text-primary-blue mb-6">
                      <IconComp className="w-6 h-6 stroke-[2]" />
                    </div>
                    
                    <h3 className="font-display font-bold text-lg text-deep-navy mb-2.5">
                      Pharmaceutical {cat.title}
                    </h3>
                    
                    <p className="text-slate-text text-[13px] leading-relaxed mb-4 flex-1">
                      {cat.description}
                    </p>

                    <div className="inline-block px-3 py-1 bg-soft-grey rounded-full text-[10px] font-bold text-slate-text tracking-[0.06em] uppercase w-fit mb-5">
                      {cat.tag}
                    </div>
                  </div>

                  <div className="border-t border-silver-border px-7 py-4 bg-slate-50 flex items-center justify-between text-xs font-semibold text-primary-blue group">
                    <span>Enquire Now</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5E. WHY CHOOSE US SECTION */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
            <span className="font-sans font-bold text-xs text-sky-accent tracking-[0.2em] uppercase">
              Proven Standards
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-deep-navy leading-tight">
              Why Distributors & Healthcare Providers Choose Sawraj
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* 1 */}
            <div className="bg-white border border-silver-border rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-accent/10 flex items-center justify-center text-sky-accent shrink-0 mt-1">
                <Factory className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-base text-deep-navy">In-House Manufacturing</h3>
                <p className="text-slate-text text-sm leading-relaxed">Full control over production quality, from raw material inspection down to the final blister pack safety.</p>
              </div>
            </div>

            {/* 2 */}
            <div className="bg-white border border-silver-border rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-accent/10 flex items-center justify-center text-sky-accent shrink-0 mt-1">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-base text-deep-navy">GST Registered & Compliant</h3>
                <p className="text-slate-text text-sm leading-relaxed">Officially verified under GSTIN 06ADGFS5691G1ZR, guaranteeing transparent tax filings and secure billing integrity.</p>
              </div>
            </div>

            {/* 3 */}
            <div className="bg-white border border-silver-border rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-accent/10 flex items-center justify-center text-sky-accent shrink-0 mt-1">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-base text-deep-navy">Rigorous Quality Checks</h3>
                <p className="text-slate-text text-sm leading-relaxed">Every manufacturing batch is systematically audited for microbiological purity, chemical potency, and safe absorption.</p>
              </div>
            </div>

            {/* 4 */}
            <div className="bg-white border border-silver-border rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-accent/10 flex items-center justify-center text-sky-accent shrink-0 mt-1">
                <Layers className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-base text-deep-navy">Wide Formulations Portfolio</h3>
                <p className="text-slate-text text-sm leading-relaxed">Diverse line consisting of hard capsules, sterile liquid solutions, dry pediatric suspensions, and direct tablets.</p>
              </div>
            </div>

            {/* 5 */}
            <div className="bg-white border border-silver-border rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-accent/10 flex items-center justify-center text-sky-accent shrink-0 mt-1">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-base text-deep-navy">Dual-City Operations</h3>
                <p className="text-slate-text text-sm leading-relaxed">Headquartered in Sirsa with secondary facilities in Hisar, facilitating swift and rapid logistics across Haryana roads.</p>
              </div>
            </div>

            {/* 6 */}
            <div className="bg-white border border-silver-border rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-sky-accent/10 flex items-center justify-center text-sky-accent shrink-0 mt-1">
                <Users className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display font-bold text-base text-deep-navy">Partnership-Driven Oversight</h3>
                <p className="text-slate-text text-sm leading-relaxed">Family-partnered firm with Mr. Aakash taking individual accountability for key supplier operations and customer fulfillment.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5F. PROCESS / HOW WE WORK SECTION */}
      <section className="py-20 md:py-24 bg-gradient-to-r from-deep-navy to-primary-blue text-white relative overflow-hidden">
        
        {/* Subtle decorative grid effect on section */}
        <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
            <span className="font-sans font-bold text-xs text-sky-accent tracking-[0.2em] uppercase">
              Our Process
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight">
              From Formulation to Your Facility
            </h2>
          </div>

          {/* Stepped Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Horizontal Dashed Connection Line - Desktop ONLY */}
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] border-t-2 border-dashed border-white/20 -z-0" />
            
            {/* Step 1 */}
            <div className="text-center flex flex-col items-center gap-4 relative z-10 group">
              <div className="w-16 h-16 rounded-full bg-white text-primary-blue font-display font-extrabold text-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                01
              </div>
              <h3 className="font-display font-bold text-lg text-white mt-2">Raw Sourcing</h3>
              <p className="text-white/80 text-xs leading-relaxed max-w-[240px]">
                We procure certified active medical elements exclusively from licensed, audited vendors for initial testing.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center flex flex-col items-center gap-4 relative z-10 group">
              <div className="w-16 h-16 rounded-full bg-white text-primary-blue font-display font-extrabold text-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                02
              </div>
              <h3 className="font-display font-bold text-lg text-white mt-2">Formulation</h3>
              <p className="text-white/80 text-xs leading-relaxed max-w-[240px]">
                Under highly sterile conditions in Sirsa & Hisar, we blend ingredients into precise medicinal forms.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center flex flex-col items-center gap-4 relative z-10 group">
              <div className="w-16 h-16 rounded-full bg-white text-primary-blue font-display font-extrabold text-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                03
              </div>
              <h3 className="font-display font-bold text-lg text-white mt-2">Multi-QA Audit</h3>
              <p className="text-white/80 text-xs leading-relaxed max-w-[240px]">
                Every individual processing batch undergoes rigorous chemical and microbial analysis for active potency.
              </p>
            </div>

            {/* Step 4 */}
            <div className="text-center flex flex-col items-center gap-4 relative z-10 group">
              <div className="w-16 h-16 rounded-full bg-white text-primary-blue font-display font-extrabold text-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                04
              </div>
              <h3 className="font-display font-bold text-lg text-white mt-2">Distribution</h3>
              <p className="text-white/80 text-xs leading-relaxed max-w-[240px]">
                Approved pharmaceuticals are safely packaged and supplied directly to state healthcare chains and depots.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5G. STATS / IMPACT SECTION */}
      <section className="py-14 bg-soft-grey border-b border-silver-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <span className="font-display font-extrabold text-4xl lg:text-5xl text-primary-blue block">20+</span>
              <span className="text-xs font-semibold text-slate-text uppercase tracking-widest mt-2 block">Years of Trust</span>
            </div>
            <div>
              <span className="font-display font-extrabold text-4xl lg:text-5xl text-primary-blue block">2</span>
              <span className="text-xs font-semibold text-slate-text uppercase tracking-widest mt-2 block">Locations</span>
            </div>
            <div>
              <span className="font-display font-extrabold text-4xl lg:text-5xl text-primary-blue block">4</span>
              <span className="text-xs font-semibold text-slate-text uppercase tracking-widest mt-2 block">Core Formulations</span>
            </div>
            <div>
              <span className="font-display font-extrabold text-4xl lg:text-5xl text-primary-blue block">100%</span>
              <span className="text-xs font-semibold text-slate-text uppercase tracking-widest mt-2 block">GST Compliant</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5H. TESTIMONIALS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
            <span className="font-sans font-bold text-xs text-primary-blue tracking-[0.2em] uppercase">
              Endorsements
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-deep-navy leading-tight">
              Trusted by Healthcare Professionals Across Haryana
            </h2>
          </div>

          {/* Testimonial Active Slider Card */}
          <div className="max-w-4xl mx-auto relative bg-soft-grey border border-silver-border rounded-3xl p-8 md:p-12 shadow-sm">
            <div className="flex flex-col gap-6 relative z-10">
              
              {/* Star Rating */}
              <div className="flex gap-1 text-[#F2C94C]">
                {[...Array(testimonials[currentTestimonial].stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current stroke-none" />
                ))}
              </div>

              {/* Quote Block */}
              <blockquote className="font-sans text-lg md:text-xl text-deep-navy font-medium italic leading-relaxed">
                " {testimonials[currentTestimonial].quote} "
              </blockquote>

              <hr className="border-silver-border w-16" />

              {/* Author Info */}
              <div className="flex items-center justify-between">
                <div>
                  <cite className="font-display font-bold text-[15px] text-deep-navy not-italic block">
                    {testimonials[currentTestimonial].author}
                  </cite>
                  <span className="text-xs text-slate-text uppercase font-semibold tracking-wide mt-0.5 block">
                    {testimonials[currentTestimonial].location}
                  </span>
                </div>

                {/* manual navigator within testmonial */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                    className="p-2 rounded-full border border-silver-border bg-white text-deep-navy hover:bg-slate-50 active:scale-95 transition-all"
                    aria-label="Previous Testimonial"
                  >
                    <ChevronLeft className="w-4.5 h-4.5" />
                  </button>
                  <button
                    onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                    className="p-2 rounded-full border border-silver-border bg-white text-deep-navy hover:bg-slate-50 active:scale-95 transition-all"
                    aria-label="Next Testimonial"
                  >
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 5I. CTA BANNER SECTION */}
      <section className="bg-primary-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex flex-col gap-3 text-center lg:text-left max-w-2xl">
            <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight">
              Looking for a Reliable Pharmaceutical Manufacturer in Haryana?
            </h2>
            <p className="text-white/80 text-sm md:text-base leading-relaxed">
              Connect with us today for product enquiries, bulk orders, or distribution partnerships. We respond in under 24 business hours.
            </p>
          </div>
          <button
            onClick={onOpenQuoteModal}
            className="shrink-0 bg-white hover:bg-slate-100 text-primary-blue font-bold py-3.5 px-8 rounded-xl shadow-lg hover:scale-[1.04] transition-all"
          >
            Get in Touch →
          </button>
        </div>
      </section>

    </div>
  );
}
