'use client';

import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    quote: "4sight didn't just build an app; they fundamentally re-engineered how we process data. Truly a next-generation technical partner.",
    author: "Sarah Jenkins",
    role: "CTO, Finova Finance",
    avatar: "https://picsum.photos/seed/sarah/150/150",
  },
  {
    quote: "The AI integration they delivered was mind-blowing. It cut our operational costs by 30% in the first quarter alone.",
    author: "Marcus Chen",
    role: "VP Engineering, Logistix",
    avatar: "https://picsum.photos/seed/marcus/150/150",
  },
  {
    quote: "Professional, transparent, and insanely talented. The team feels like an extension of our own engineering department.",
    author: "Elena Rodriguez",
    role: "Product Lead, HealthSync",
    avatar: "https://picsum.photos/seed/elena/150/150",
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
            Client Success
          </div>
          <h2 className="text-[40px] md:text-5xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
            Loved by engineering teams and industry leaders.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 rounded-[24px] shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col relative"
            >
              <Quote className="w-10 h-10 text-blue-50 absolute top-8 right-8" />
              <div className="flex gap-1 mb-6 text-blue-500">
                {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-slate-600 text-[15px] leading-relaxed mb-8 flex-1 italic">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="flex items-center gap-4">
                <Image 
                  src={testimonial.avatar} 
                  alt={testimonial.author} 
                  width={48} 
                  height={48} 
                  className="rounded-full bg-slate-100"
                  unoptimized
                />
                <div>
                  <div className="font-bold text-slate-900 text-sm tracking-tight">{testimonial.author}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold mt-0.5">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
