'use client';

import { motion } from 'motion/react';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import React, { useState } from 'react';

export function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#F8FAFC] relative">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
              Get In Touch
            </div>
            <h2 className="text-[40px] md:text-5xl font-extrabold text-[#0F172A] leading-[1.1] tracking-tight mb-6">
              Let&apos;s discuss your next big project.
            </h2>
            <p className="text-lg text-slate-500 mb-12 leading-relaxed">
              Whether you need a full enterprise system built from scratch or an AI integration to boost your current app, our team is ready to help.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Email Us</h4>
                  <p className="text-slate-500 mb-1 text-sm">Our friendly team is here to help.</p>
                  <a href="mailto:hello@4sightdigital.com" className="text-blue-600 font-bold hover:underline">hello@4sightdigital.com</a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0 border border-violet-100">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Visit Us</h4>
                  <p className="text-slate-500 mb-1 text-sm">Come say hello at our office HQ.</p>
                  <address className="text-slate-900 font-medium not-italic text-sm">100 Tech Hub Blvd, Suite 400<br/>San Francisco, CA 94105</address>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 border border-cyan-100">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Call Us</h4>
                  <p className="text-slate-500 mb-1 text-sm">Mon-Fri from 8am to 5pm.</p>
                  <a href="tel:+15550000000" className="text-slate-900 font-bold hover:underline">+1 (555) 000-0000</a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white p-8 md:p-10 rounded-[40px] border border-slate-200 shadow-2xl shadow-slate-200/50 relative overflow-hidden">
            <div className="absolute top-[-50px] right-[-50px] w-[200px] h-[200px] bg-blue-500/5 rounded-full blur-[40px]"></div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight relative z-10">Request a Consultation</h3>
            {formStatus === 'success' ? (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-xl text-center"
               >
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                     <Send className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-xl mb-2">Message Sent!</h4>
                  <p>Thanks for reaching out. A digital strategist will get back to you within 24 hours.</p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="mt-6 px-6 py-2 bg-emerald-600 text-white rounded-full font-medium hover:bg-emerald-700 transition-colors"
                  >
                    Send another message
                  </button>
               </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-xs font-bold uppercase tracking-widest text-slate-500">First Name</label>
                    <input required type="text" id="firstName" className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50 font-medium" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-xs font-bold uppercase tracking-widest text-slate-500">Last Name</label>
                    <input required type="text" id="lastName" className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50 font-medium" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-slate-500">Work Email</label>
                  <input required type="email" id="email" className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50 font-medium" placeholder="john@company.com" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="budget" className="text-xs font-bold uppercase tracking-widest text-slate-500">Project Budget</label>
                  <select id="budget" className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50 font-medium appearance-none">
                    <option>Select a range</option>
                    <option>$10k - $25k</option>
                    <option>$25k - $50k</option>
                    <option>$50k - $100k</option>
                    <option>$100k+</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-slate-500">Project Details</label>
                  <textarea required id="message" rows={4} className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50/50 font-medium resize-none" placeholder="Tell us about your goals, timeline, and requirements..."></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full py-4 bg-[#0F172A] text-white rounded-2xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 group disabled:opacity-70 shadow-xl shadow-slate-900/10"
                >
                  {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
