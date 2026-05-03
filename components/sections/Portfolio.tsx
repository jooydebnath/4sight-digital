'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const projects = [
  {
    title: 'Fintech Dashboard Reimagined',
    category: 'SaaS Platform Development',
    description: 'We rebuilt the core trading platform for a top-tier fintech firm, improving order execution speed by 40% and deploying a modern Web3-ready architecture.',
    metrics: [
      { label: 'Latency', value: '-40%' },
      { label: 'User Retention', value: '+25%' },
    ],
    image: 'https://picsum.photos/seed/dashboard2/800/600',
  },
  {
    title: 'AI-Powered Logistics',
    category: 'AI Integration',
    description: 'Developed an intelligent routing algorithm using custom LLMs and machine learning that saved our logistics partner over $2M annually in fuel costs.',
    metrics: [
      { label: 'Cost Savings', value: '$2M/yr' },
      { label: 'Efficiency', value: '+35%' },
    ],
    image: 'https://picsum.photos/seed/logistics/800/600',
  },
  {
    title: 'Enterprise Healthcare CRM',
    category: 'Custom Software',
    description: 'A HIPAA-compliant unified patient management system handling millions of sensitive records with real-time syncing across 50+ clinics.',
    metrics: [
      { label: 'Data Security', value: '100% HIPAA' },
      { label: 'System Uptime', value: '99.99%' },
    ],
    image: 'https://picsum.photos/seed/healthcare1/800/600',
  }
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-[#030712] relative overflow-hidden">
      <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen"></div>

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-8 backdrop-blur-md">
              Selected Work
            </div>
            <h2 className="text-[40px] md:text-5xl font-extrabold text-white leading-[1.1] tracking-tight">
              Transforming bold ideas into <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">digital reality.</span>
            </h2>
          </div>
          <Link href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full font-bold transition-colors shrink-0 backdrop-blur-md">
            View All Projects
          </Link>
        </div>

        <div className="space-y-24 md:space-y-32">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
              className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 md:gap-20 items-center`}
            >
              {/* Image Side */}
              <div className="w-full md:w-1/2">
                <div className="relative rounded-[32px] overflow-hidden aspect-[4/3] group shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border border-white/10 ring-1 ring-white/5">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    sizes="(max-w-width: 768px) 100vw, 50vw"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-0 bg-cyan-500/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-slate-300 text-[10px] font-bold uppercase tracking-widest rounded-full w-fit mb-6">
                  {project.category}
                </div>
                <h3 className="text-3xl md:text-[48px] font-extrabold text-white tracking-tight leading-[1.05] mb-8">{project.title}</h3>
                <p className="text-lg text-slate-400 mb-10 leading-relaxed font-light">
                  {project.description}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-10">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/10 shadow-inner backdrop-blur-sm">
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2">{metric.label}</div>
                      <div className="text-3xl font-extrabold text-white tracking-tight">{metric.value}</div>
                    </div>
                  ))}
                </div>

                <Link href="#contact" className="inline-flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300 transition-colors group w-fit text-sm uppercase tracking-widest">
                  Explore Case Study <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
