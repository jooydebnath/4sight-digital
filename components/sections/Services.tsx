'use client';

import { motion } from 'motion/react';
import { LayoutTemplate, Smartphone, Cpu, Palette, Cloud, Database, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    icon: <LayoutTemplate className="w-6 h-6" />,
    title: 'Custom Software',
    description: 'Enterprise-grade custom software designed to scale your operations.',
    colorText: 'text-blue-600',
    colorBg: 'bg-blue-500/10',
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: 'Mobile Apps',
    description: 'High-performance native and cross-platform mobile applications.',
    colorText: 'text-violet-600',
    colorBg: 'bg-violet-500/10',
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: 'AI Integration',
    description: 'Embed advanced machine learning and LLM capabilities into your products.',
    colorText: 'text-blue-600',
    colorBg: 'bg-blue-500/10',
  },
  {
    icon: <Cloud className="w-6 h-6" />,
    title: 'Cloud & DevOps',
    description: 'Robust cloud architectures to ensure high availability and security.',
    colorText: 'text-violet-600',
    colorBg: 'bg-violet-500/10',
  },
];

export function Services() {
  return (
    <section id="services" className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-end mb-20">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6 shadow-sm">
              Core Competencies
            </div>
            <h2 className="text-[40px] md:text-5xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
              Comprehensive technical solutions.
            </h2>
          </div>
          <p className="text-lg text-slate-500 md:max-w-lg leading-relaxed">
            We don&apos;t just write code; we build strategic digital assets. Our end-to-end services ensure your product is scalable, secure, and ready for the future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white p-8 rounded-[32px] border border-slate-200/60 hover:border-blue-500/30 hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.15)] transition-all duration-500 relative flex flex-col overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform duration-700 group-hover:scale-110"></div>
              
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${service.colorBg} ${service.colorText} shadow-inner transition-transform group-hover:scale-110 duration-500`}>
                {service.icon}
              </div>
              
              <h3 className="text-xl font-extrabold text-slate-900 mb-4 tracking-tight">{service.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-8 flex-1">
                {service.description}
              </p>
              
              <Link href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:text-blue-600 mt-auto w-fit transition-colors bg-slate-50 px-4 py-2 rounded-full group-hover:bg-blue-50">
                Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
