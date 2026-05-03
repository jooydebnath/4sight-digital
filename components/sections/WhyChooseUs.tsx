'use client';

import { motion } from 'motion/react';
import { Target, Zap, Shield, HeartHandshake } from 'lucide-react';

const reasons = [
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Business-First Approach',
    description: 'We don&apos;t just write code; we solve business problems. Every technical decision is tied to your ROI and growth metrics.',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Agile & Transparent',
    description: 'Weekly sprints, daily standups, and full visibility into our process. You&apos;re always in the loop, step by step.',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Enterprise Security',
    description: 'Security is baked in from day one. We adhere to industry standards (SOC2, HIPAA) to protect your sensitive data.',
  },
  {
    icon: <HeartHandshake className="w-6 h-6" />,
    title: 'Long-Term Partnership',
    description: 'We stick around. From post-launch support to scaling infrastructure, we&apos;re your dedicated technical partner.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#0F172A] text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-600 rounded-full filter blur-[100px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-violet-600 rounded-full filter blur-[100px] opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold uppercase tracking-wider mb-6">
            Why 4sight Digital
          </div>
          <h2 className="text-[40px] md:text-5xl font-extrabold leading-[1.1] tracking-tight mb-6">
            We build the future, <br className="hidden md:block"/>so you don&apos;t have to worry about it.
          </h2>
          <p className="text-lg text-slate-400">
            Partnering with us means getting an entire ecosystem of product managers, designers, engineers, and strategists working towards your success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-6 text-blue-400 shadow-xl shadow-blue-500/10">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 tracking-tight">{reason.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* Stats */}
        <div className="mt-20 pt-10 border-t border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-8">
           {[
             { label: 'Successful Projects', value: '250+' },
             { label: 'Client Retention', value: '98%' },
             { label: 'Team Members', value: '65+' },
             { label: 'Years Experience', value: '10+' }
           ].map((stat, i) => (
             <div key={i} className="text-center">
                <div className="text-3xl md:text-[40px] font-extrabold text-white tracking-tight mb-2">{stat.value}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
