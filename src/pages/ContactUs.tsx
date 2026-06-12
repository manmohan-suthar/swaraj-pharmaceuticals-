/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Page, FAQItem, Enquiry } from '../types';
import { 
  Building, Phone, Mail, MapPin, Calendar, Clock, 
  ShieldAlert, Star, CheckCircle, ChevronDown, ChevronUp, AlertCircle 
} from 'lucide-react';

interface ContactUsProps {
  setCurrentPage: (page: Page) => void;
  onSubmitEnquiry: (enquiry: Omit<Enquiry, 'id' | 'timestamp'>) => void;
  preFilledProduct?: string;
  onClearPreFilledProduct?: () => void;
}

export default function ContactUs({ 
  setCurrentPage, 
  onSubmitEnquiry, 
  preFilledProduct = '', 
  onClearPreFilledProduct 
}: ContactUsProps) {

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    productInterest: preFilledProduct || 'Capsules',
    message: preFilledProduct ? `I am interested in requesting a price list and minimum order quantity information for high-quality ${preFilledProduct}.` : ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // FAQ Accordion State
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>("faq-1");

  const faqs: FAQItem[] = [
    {
      id: "faq-1",
      question: "What types of pharmaceutical products does Sawraj Pharmaceuticals manufacture?",
      answer: "We manufacture and supply pharmaceutical capsules (hard & soft gelatin), sterile liquid injections (aqueous & dry lyophilized powders), oral syrups (suspensions & dry formats), and compressed tablets (film-coated & effervescent formats). All are compounded inside our Sirsa and Hisar physical plants."
    },
    {
      id: "faq-2",
      question: "Are you a GST-registered company?",
      answer: "Yes, Sawraj Pharmaceuticals is a legally registered partnership firm under Indian law. Our verified GST registration number is 06ADGFS5691G1ZR. We maintain complete regulatory and tax compliance to guarantee secure, transparent trading."
    },
    {
      id: "faq-3",
      question: "Where are your facilities located?",
      answer: "Our Head Office and principal manufacturing operation is located in Sirsa, Haryana (Zip: 125055). To reduce transport times across neighboring regions, we also maintain a secondary Operational Branch Office in Hisar, Haryana."
    },
    {
      id: "faq-4",
      question: "Do you supply directly to hospitals, clinics, and pharmacies?",
      answer: "Absolutely. We routinely supply to government medical centers, specialty private clinics, regional distributors, wholesale stockists, and retail pharmacy chains across Haryana and northern India."
    },
    {
      id: "faq-5",
      question: "How can I place a bulk order or enquiry?",
      answer: "You can submit an enquiry using the form on this page, call us directly at 08071-5XXXXX, or send an email to enquiry@sawrajpharma.com. Our quality partners prepare custom bulk proposals within 24 business hours."
    },
    {
      id: "faq-6",
      question: "What is the minimum order quantity (MOQ)?",
      answer: "Minimum order quantities vary dynamically depending on the formulated drug type, dosage, and active packaging materials requested (e.g. blister vs Alu-Alu vs vial ampoule). Please list your specific needs in your enquiry, and we will configure an agreeable MOQ structure."
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    
    // Simple phone validator (Indian numbers typically 10 digits)
    const phoneTrim = formData.phone.replace(/[^0-9]/g, '');
    if (!phoneTrim) {
      newErrors.phone = 'Phone number is required';
    } else if (phoneTrim.length < 8) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details about your product requirements';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmitEnquiry(formData);
      setIsSubmitted(true);
      if (onClearPreFilledProduct) {
        onClearPreFilledProduct();
      }
    }
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      company: '',
      productInterest: 'Capsules',
      message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  const toggleFaq = (id: string) => {
    setExpandedFaqId(prev => (prev === id ? null : id));
  };

  return (
    <div className="w-full relative z-10 pt-20">
      
      {/* 8A. PAGE HERO */}
      <section className="relative py-24 bg-gradient-to-br from-deep-navy via-deep-navy to-primary-blue text-white overflow-hidden">
        
        {/* SVG Hexagonal/Molecule Subtle Tile Overlay repeat pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(60deg,#fff_12%,transparent_12.5%,transparent_87%,#fff_87.5%,#fff),linear-gradient(120deg,#fff_12%,transparent_12.5%,transparent_87%,#fff_87.5%,#fff),linear-gradient(to_bottom,#fff_25%,transparent_25.5%,transparent_75%,#fff_75%,#fff)] bg-[size:40px_70px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-4">
          
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-accent tracking-wide uppercase">
            <span className="cursor-pointer hover:text-white" onClick={() => setCurrentPage('home')}>Home</span>
            <span>&gt;</span>
            <span className="text-white">Contact Us</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight">
            Get in Touch
          </h1>

          <p className="font-sans text-sm md:text-base leading-relaxed text-white/80 max-w-2xl">
            Whether you are a logistics partner, hospital procurement manager, or private pharmacy stockist — we are ready to assist with your precise pharmaceutical compounding requirements.
          </p>

        </div>
      </section>

      {/* 8B. CONTACT SECTION (Form vs Info) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT — ENQUIRY FORM (60%) */}
          <div className="lg:col-span-7 bg-white border border-silver-border rounded-[24px] p-6 md:p-10 shadow-lg">
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                <div className="border-b border-silver-border pb-4">
                  <h2 className="font-display font-bold text-xl text-deep-navy">Send Us an Enquiry</h2>
                  <p className="text-xs text-slate-text mt-1">Please fill in your manufacturing specs below for a prompt price proposal.</p>
                </div>

                {/* Grid Inputs row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-[11px] font-bold text-slate-text uppercase tracking-wider">
                      Your Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Dr. Rajesh Kumar"
                      className={`px-4 py-3 rounded-lg border text-sm max-w-full focus:outline-none transition-colors ${
                        errors.name ? 'border-red-500 bg-red-50/10' : 'border-silver-border focus:border-primary-blue'
                      }`}
                    />
                    {errors.name && (
                      <span className="text-[11px] text-red-500 font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-[11px] font-bold text-slate-text uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 98124-XXXXX"
                      className={`px-4 py-3 rounded-lg border text-sm max-w-full focus:outline-none transition-colors ${
                        errors.phone ? 'border-red-500 bg-red-50/10' : 'border-silver-border focus:border-primary-blue'
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-[11px] text-red-500 font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                {/* Grid row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[11px] font-bold text-slate-text uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. info@hospitalsirsa.com"
                      className={`px-4 py-3 rounded-lg border text-sm max-w-full focus:outline-none transition-colors ${
                        errors.email ? 'border-red-500 bg-red-50/10' : 'border-silver-border focus:border-primary-blue'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[11px] text-red-500 font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="company" className="text-[11px] font-bold text-slate-text uppercase tracking-wider">
                      Company / Organization *
                    </label>
                    <input
                      id="company"
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Sirsa Pharma Distributors"
                      className={`px-4 py-3 rounded-lg border text-sm max-w-full focus:outline-none transition-colors ${
                        errors.company ? 'border-red-500 bg-red-50/10' : 'border-silver-border focus:border-primary-blue'
                      }`}
                    />
                    {errors.company && (
                      <span className="text-[11px] text-red-500 font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.company}
                      </span>
                    )}
                  </div>
                </div>

                {/* Row 3 - Dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="productInterest" className="text-[11px] font-bold text-slate-text uppercase tracking-wider">
                    Product Line Interest *
                  </label>
                  <select
                    id="productInterest"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={handleInputChange}
                    className="px-4 py-3 rounded-lg border border-silver-border bg-white text-sm focus:outline-none focus:border-primary-blue"
                  >
                    <option value="Capsules">Pharmaceutical Capsules</option>
                    <option value="Injections">Pharmaceutical Injections</option>
                    <option value="Syrups">Pharmaceutical Syrups</option>
                    <option value="Tablets">Pharmaceutical Tablets</option>
                    <option value="All Products">Bulk Combination Order</option>
                    <option value="Other">Custom Formulation Query</option>
                  </select>
                </div>

                {/* Textarea */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-[11px] font-bold text-slate-text uppercase tracking-wider">
                    Message / Batch Requirements *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your capsule shell sizing, liquid active ingredient volumes, total blisters requested, or delivery timescales..."
                    className={`px-4 py-3 rounded-lg border text-sm max-w-full focus:outline-none transition-colors ${
                      errors.message ? 'border-red-500 bg-red-50/10' : 'border-silver-border focus:border-primary-blue'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-[11px] text-red-500 font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-cta-orange hover:bg-cta-orange-hover text-white font-bold py-3.5 px-8 rounded-xl hover:scale-[1.02] transform transition-all shadow-md mt-2 cta-trigger"
                >
                  Send Enquiry →
                </button>

              </form>
            ) : (
              /* Success Card State */
              <div className="py-12 px-6 text-center flex flex-col items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-success-green/10 flex items-center justify-center text-success-green shadow-sm shrink-0">
                  <CheckCircle className="w-10 h-10" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <h3 className="font-display font-bold text-2xl text-deep-navy">Enquiry Sent Successfully</h3>
                  <p className="text-slate-text text-sm leading-relaxed max-w-md">
                    Thank you, <strong>{formData.name}</strong>. Mr. Aakash's sourcing representatives at Sawraj Pharmaceuticals have received your request for <strong>{formData.productInterest}</strong>. 
                  </p>
                </div>

                <div className="bg-soft-grey border border-silver-border p-4 rounded-xl text-xs text-left text-slate-text w-full max-w-sm mt-2">
                  <span className="font-bold text-deep-navy block uppercase text-[9px] mb-2 font-display">SUMMARY DETAILS:</span>
                  <div className="flex justify-between font-mono mb-1">
                    <span>Org:</span>
                    <span className="font-bold text-deep-navy">{formData.company}</span>
                  </div>
                  <div className="flex justify-between font-mono mb-1">
                    <span>Phone:</span>
                    <span className="font-bold text-deep-navy">{formData.phone}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span>Inquiry:</span>
                    <span className="font-bold text-deep-navy">{formData.productInterest}</span>
                  </div>
                </div>

                <button
                  onClick={handleResetForm}
                  className="px-6 py-2.5 rounded-lg border-2 border-primary-blue text-primary-blue font-bold text-xs hover:bg-primary-blue hover:text-white transition-all mt-4"
                >
                  Send Another Interest
                </button>
              </div>
            )}

          </div>

          {/* RIGHT — CONTACT INFO PANEL (40%) */}
          <div className="lg:col-span-5 bg-soft-grey border border-silver-border rounded-[24px] p-6 md:p-10 flex flex-col gap-8">
            <div>
              <h3 className="font-display font-bold text-xl text-deep-navy mb-1">Reach Us Directly</h3>
              <p className="text-xs text-slate-text">Connect with our Sirsa and Hisar drug operations specialists.</p>
            </div>

            {/* Address HO */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center text-primary-blue shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block">HEAD OFFICE (Sirsa)</span>
                <span className="text-[14px] font-bold text-deep-navy block mt-0.5">Sawraj Pharmaceuticals</span>
                <span className="text-[13px] text-slate-text block leading-relaxed mt-0.5">
                  Sirsa, Haryana, India — 125055
                </span>
              </div>
            </div>

            {/* Address Branch */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center text-primary-blue shrink-0">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block">BRANCH OFFICE (Hisar)</span>
                <span className="text-[14px] font-bold text-deep-navy block mt-0.5">Sawraj Pharmaceuticals</span>
                <span className="text-[13px] text-slate-text block leading-relaxed mt-0.5">
                  Hisar, Haryana, India — 125001
                </span>
              </div>
            </div>

            {/* Direct Phone */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center text-primary-blue shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block">TELEPHONE SUPPORT</span>
                <a href="tel:0807159999" className="text-[14px] font-black text-deep-navy block mt-0.5 hover:text-primary-blue transition-colors font-mono">
                  08071-5XXXXX
                </a>
                <a
                  href="tel:0807159999"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary-blue mt-1.5 hover:underline"
                >
                  Click to Call Support
                </a>
              </div>
            </div>

            {/* Direct Email */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center text-primary-blue shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block">EMAIL INQUIRIES</span>
                <a href="mailto:enquiry@sawrajpharma.com" className="text-[14px] font-semibold text-deep-navy block mt-0.5 hover:text-primary-blue transition-colors font-mono">
                  enquiry@sawrajpharma.com
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center text-primary-blue shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block">OPERATING HOURS</span>
                <span className="text-[13px] font-semibold text-deep-navy block mt-0.5">
                  Monday – Saturday: 9:00 AM – 6:00 PM
                </span>
                <span className="text-[12px] text-slate-text block mt-0.5">
                  Sundays & Official Holidays: Closed
                </span>
              </div>
            </div>

            <hr className="border-silver-border" />

            <div className="bg-white border border-silver-border/80 rounded-2xl p-4">
              <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider font-display mb-1">REGISTRATION TAX IDENTITY</span>
              <span className="text-sm font-bold text-deep-navy font-mono tracking-wide">
                GSTIN: 06ADGFS5691G1ZR
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* 8C. LOCATION MAPS */}
      <section className="py-16 bg-white border-t border-silver-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <h2 className="font-display font-bold text-2xl text-deep-navy text-center mb-12">
            Find Our Offices
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Sirsa Map */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold text-primary-blue tracking-wide uppercase font-display px-1 block border-l-2 border-primary-blue pl-2">
                HEAD OFFICE — Sirsa, Haryana
              </span>
              <div className="w-full h-[360px] rounded-2xl overflow-hidden border-2 border-silver-border shadow-sm relative bg-soft-grey flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format')` }}>
                <div className="absolute inset-0 bg-primary-blue/20 backdrop-blur-[1px]" />
                <div className="relative bg-white/95 border border-silver-border p-6 rounded-2xl shadow-xl max-w-xs text-center flex flex-col items-center gap-3">
                  <MapPin className="w-8 h-8 text-red-500 scale-110" />
                  <span className="font-display font-bold text-sm text-deep-navy">Sirsa, Haryana Plant</span>
                  <span className="text-xs text-slate-text">Serving medical distributors in Sirsa, Fatehabad, and Punjab borders since 2000.</span>
                  <a 
                    href="https://maps.google.com/?q=Sirsa,Haryana,India" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-xs font-bold text-primary-blue hover:underline mt-1"
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Hisar Map */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold text-primary-blue tracking-wide uppercase font-display px-1 block border-l-2 border-primary-blue pl-2">
                BRANCH OFFICE — Hisar, Haryana
              </span>
              <div className="w-full h-[360px] rounded-2xl overflow-hidden border-2 border-silver-border shadow-sm relative bg-soft-grey flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format')` }}>
                <div className="absolute inset-0 bg-primary-blue/20 backdrop-blur-[1px]" />
                <div className="relative bg-white/95 border border-silver-border p-6 rounded-2xl shadow-xl max-w-xs text-center flex flex-col items-center gap-3">
                  <Building className="w-8 h-8 text-red-500 scale-110" />
                  <span className="font-display font-bold text-sm text-deep-navy">Hisar, Haryana Branch</span>
                  <span className="text-xs text-slate-text">Strategic hub established in 2015 for fast supply logistics throughout central & south Haryana.</span>
                  <a 
                    href="https://maps.google.com/?q=Hisar,Haryana,India" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-xs font-bold text-primary-blue hover:underline mt-1"
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8D. FAQ SECTION */}
      <section className="py-20 md:py-24 bg-soft-grey border-y border-silver-border">
        <div className="max-w-4xl mx-auto px-4">
          
          <h2 className="font-display font-bold text-2xl md:text-3xl text-deep-navy text-center mb-16">
            Frequently Asked Questions
          </h2>

          <div className="flex flex-col gap-4">
            {faqs.map((f) => {
              const isOpen = expandedFaqId === f.id;
              return (
                <div
                  key={f.id}
                  className="bg-white border border-silver-border rounded-xl overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => toggleFaq(f.id)}
                    className="w-full text-left px-6 py-4.5 flex justify-between items-center gap-4 focus:outline-none"
                  >
                    <span className="font-display font-bold text-[15px] md:text-base text-deep-navy">
                      {f.question}
                    </span>
                    <span className="shrink-0 text-primary-blue">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>
                  
                  {/* Transition container */}
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 border-t border-silver-border/45 animate-fade-in">
                      <p className="text-slate-text text-xs leading-relaxed">
                        {f.answer}
                      </p>
                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
