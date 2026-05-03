'use client';

import { motion } from 'motion/react';
import { Check, Info } from 'lucide-react';

const plans = [
  {
    name: "Dedicated Squad",
    desc: "A fully dedicated, cross-functional engineering team embedded in your organization.",
    price: "Custom",
    period: "/month",
    features: [
      "Product Manager & Tech Lead",
      "2-4 Senior Full-Stack Engineers",
      "UI/UX Designer",
      "QA Automation Engineer",
      "Agile ceremonies & daily standups",
      "Direct Slack/Discord channel access",
      "Monthly architectural reviews"
    ],
    highlight: false,
    cta: "Contact Sales"
  },
  {
    name: "Project Based",
    desc: "End-to-end delivery of a distinct platform, MVP, or complex feature set with clear milestones.",
    price: "$25k+",
    period: "/project",
    features: [
      "Fixed scope & timeline",
      "Comprehensive discovery & scoping",
      "End-to-end design & development",
      "Quality assurance & UAT",
      "Deployment & infra setup",
      "30-day post-launch support",
      "Handover & documentation"
    ],
    highlight: true,
    cta: "Get an Estimate"
  },
  {
    name: "Staff Augmentation",
    desc: "Elite engineering talent to seamlessly integrate with your existing in-house team.",
    price: "$120",
    period: "/hour",
    features: [
      "Senior backend/frontend engineers",
      "AI & Data Science specialists",
      "DevOps / Cloud Architects",
      "Rigorous technical vetting",
      "TimeZone aligned availability",
      "Cancel with 30-day notice",
      "Bi-weekly performance syncs"
    ],
    highlight: false,
    cta: "View Available Talent"
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
            Engagement Models
          </div>
          <h2 className="text-[40px] md:text-5xl font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
            Transparent pricing for world-class engineering.
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            We don&apos;t do hidden fees. Choose the model that best fits your product roadmap and company scale.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative bg-white rounded-[40px] p-8 flex flex-col ${
                plan.highlight 
                  ? 'border-2 border-blue-600 shadow-2xl shadow-blue-500/10 md:-mt-4 md:mb-4' 
                  : 'border border-slate-200 shadow-xl shadow-slate-200/50'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2 tracking-tight">{plan.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed h-10">{plan.desc}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-5xl font-extrabold text-slate-900 tracking-tight">{plan.price}</span>
                <span className="text-slate-500 font-bold">{plan.period}</span>
              </div>

              <button className={`w-full py-4 px-6 rounded-2xl font-bold transition-all mb-8 shadow-sm ${
                plan.highlight 
                  ? 'bg-[#0F172A] text-white hover:bg-slate-800' 
                  : 'bg-white border text-slate-700 hover:bg-slate-50'
              }`}>
                {plan.cta}
              </button>

              <div className="space-y-4 flex-1">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">What&apos;s included:</div>
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex gap-3 text-sm text-slate-600 font-medium">
                    <Check className="w-5 h-5 text-blue-500 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center text-sm font-medium text-slate-500 flex items-center justify-center gap-2">
           <Info className="w-4 h-4 text-blue-500" />
           Need a massive enterprise SLA? <a href="#contact" className="text-blue-600 font-bold hover:underline border-b border-transparent">Let&apos;s talk custom enterprise pricing.</a>
        </div>
      </div>
    </section>
  );
}
