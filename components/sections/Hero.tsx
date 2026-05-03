'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Code2, Cpu, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#030712] text-white selection:bg-cyan-500/30">
      {/* High-end Glowing Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/30 blur-[150px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-400/20 blur-[150px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[60%] h-[30%] rounded-full bg-violet-600/20 blur-[150px] pointer-events-none mix-blend-screen"></div>
      
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(34,211,238,0.1)]"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>Next-Gen Digital Transformation</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-5xl md:text-[72px] font-extrabold tracking-tight leading-[1.05] mb-8 text-white drop-shadow-2xl"
          >
            Build Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500">Products</span> That Move Forward.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Enterprise-grade custom software, AI solutions, and cloud infrastructure designed to scale your operations and dominate your market.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="#contact"
              className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-full font-bold shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-[1.02] transition-all"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#portfolio"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-semibold hover:bg-white/10 backdrop-blur-md transition-all flex items-center justify-center"
            >
              View Our Work
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 flex items-center justify-center gap-4 text-sm text-slate-400"
          >
             <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#030712] overflow-hidden bg-slate-800 shadow-xl">
                     <Image src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" width={40} height={40} unoptimized />
                  </div>
                ))}
             </div>
             <p className="font-medium">Trusted by <span className="text-white font-bold">100+</span> industry leaders</p>
          </motion.div>
        </div>

        {/* Gorgeous Glass Mockup Area */}
        <div className="mt-20 relative max-w-5xl mx-auto perspective-[2000px]">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-violet-500/20 rounded-[40px] rotate-2 translate-x-4 translate-y-4 blur-xl opacity-50 hidden md:block"></div>
          <motion.div
            initial={{ opacity: 0, rotateX: 20, y: 60 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring", bounce: 0.3 }}
            className="relative bg-[#0f172a]/80 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-4 md:p-8 flex flex-col gap-6 overflow-hidden ring-1 ring-white/10"
          >
            {/* Top Bar */}
            <div className="flex justify-between items-center mb-2 px-2">
              <div className="flex gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] shadow-[0_0_10px_#ff5f5680]"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] shadow-[0_0_10px_#ffbd2e80]"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f] shadow-[0_0_10px_#27c93f80]"></div>
              </div>
              <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-[10px] font-mono text-cyan-400 font-bold tracking-widest">
                SYS.CORE_V4
              </div>
            </div>
            
            {/* Mockup Content */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              <div className="lg:col-span-2 space-y-6">
                {/* Metrics Cards */}
                <div className="grid grid-cols-3 gap-4">
                   <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-inner">
                      <div className="flex justify-between items-start mb-4">
                         <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
                            <ActivityIcon className="w-5 h-5" />
                         </div>
                         <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full">+24%</span>
                      </div>
                      <div className="text-sm text-slate-400 font-medium mb-1">System Load</div>
                      <div className="text-2xl font-bold text-white">42.5ms</div>
                   </div>
                   <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-inner">
                      <div className="flex justify-between items-start mb-4">
                         <div className="w-10 h-10 rounded-xl bg-violet-500/20 text-violet-400 flex items-center justify-center border border-violet-500/30">
                            <UsersIcon className="w-5 h-5" />
                         </div>
                         <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full">+18%</span>
                      </div>
                      <div className="text-sm text-slate-400 font-medium mb-1">Active Users</div>
                      <div className="text-2xl font-bold text-white">124.5k</div>
                   </div>
                   <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-5 relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.3)] border border-cyan-400/50">
                      <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/20 rounded-full blur-xl" />
                      <div className="flex justify-between items-start mb-4 relative z-10">
                         <div className="w-10 h-10 rounded-xl bg-white/20 text-white flex items-center justify-center backdrop-blur-sm border border-white/30">
                            <ZapIcon className="w-5 h-5 fill-white" />
                         </div>
                      </div>
                      <div className="text-sm text-cyan-100 font-medium mb-1 relative z-10">AI Efficiency</div>
                      <div className="text-2xl font-bold text-white relative z-10">99.8%</div>
                   </div>
                </div>
                
                {/* Advanced Chart Area */}
                <div className="h-64 bg-white/5 rounded-2xl border border-white/10 p-6 flex flex-col relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f172a]/50 pointer-events-none z-10"></div>
                  <div className="flex justify-between items-center mb-8 relative z-20">
                    <div className="text-lg font-semibold text-white">Real-time Processing</div>
                    <div className="flex gap-2">
                       <div className="px-3 py-1 bg-white/10 rounded-lg text-xs font-medium text-slate-300">1H</div>
                       <div className="px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-lg text-xs font-bold">24H</div>
                    </div>
                  </div>
                  <div className="flex-1 flex items-end justify-between px-2 gap-3 relative z-0">
                     {[40, 70, 45, 90, 65, 85, 120, 95, 110, 80].map((h, i) => (
                        <motion.div 
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${(h/120)*100}%` }}
                          transition={{ duration: 1.5, delay: 0.5 + (i * 0.05), type: "spring" }}
                          className="w-full relative group"
                        >
                          <div className="absolute inset-0 bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-md opacity-80 group-hover:opacity-100 transition-opacity blur-[2px]"></div>
                          <div className="absolute inset-0 bg-gradient-to-t from-cyan-400 to-blue-400 rounded-t-md opacity-90 border-t border-white/40"></div>
                        </motion.div>
                     ))}
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                 <div className="h-full bg-white/5 rounded-2xl border border-white/10 p-6 flex flex-col backdrop-blur-md">
                    <div className="text-lg font-semibold text-white mb-6">Deployment Status</div>
                    <div className="space-y-5 flex-1">
                       {[
                         { title: 'Build Pipeline', status: 'done', time: '2m ago' },
                         { title: 'Security Scan', status: 'done', time: '1m ago' },
                         { title: 'Container Push', status: 'done', time: '45s ago' },
                         { title: 'Global Sync', status: 'active', time: 'In progress...' },
                         { title: 'Cache Warmup', status: 'pending', time: 'Waiting' }
                       ].map((step, i) => (
                          <div key={i} className="flex items-center gap-4">
                             <div className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center border ${
                               step.status === 'done' ? 'bg-emerald-500/10 border-emerald-500/30' : 
                               step.status === 'active' ? 'bg-blue-500/10 border-blue-500/30 relative' : 
                               'bg-slate-800 border-white/5'
                             }`}>
                                {step.status === 'active' && <div className="absolute inset-0 rounded-full border-2 border-blue-500 border-t-transparent animate-spin"></div>}
                                {step.status === 'done' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <div className={`w-2.5 h-2.5 rounded-full ${step.status === 'active' ? 'bg-blue-400 shadow-[0_0_10px_#60a5fa]' : 'bg-slate-600'}`} />}
                             </div>
                             <div className="flex-1 min-w-0">
                                <div className={`font-semibold truncate ${step.status === 'active' ? 'text-white' : 'text-slate-300'}`}>{step.title}</div>
                                <div className="text-xs text-slate-500 mt-0.5">{step.time}</div>
                             </div>
                             {step.status === 'done' && <div className="text-xs font-bold text-emerald-400">OK</div>}
                          </div>
                       ))}
                    </div>
                 </div>
              </div>
            </div>
            
          </motion.div>

          {/* Floating elements */}
          <motion.div
            animate={{ y: [-15, 15, -15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-8 lg:-right-16 top-20 w-auto bg-[#0f172a]/90 backdrop-blur-xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] rounded-2xl p-5 hidden md:flex items-center gap-4 z-20 relative overflow-hidden"
          >
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_3s_infinite]"></div>
             <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                <Code2 className="w-6 h-6" />
             </div>
             <div>
                <div className="text-sm font-bold text-white">Custom Engineering</div>
                <div className="text-xs text-slate-400 font-medium mt-0.5">Scale without limits</div>
             </div>
          </motion.div>

          <motion.div
            animate={{ y: [15, -15, 15] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -left-8 lg:-left-16 bottom-24 w-auto bg-[#0f172a]/90 backdrop-blur-xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] rounded-2xl p-5 hidden md:flex items-center gap-4 z-20"
          >
             <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center text-violet-400 shrink-0 border border-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                <Cpu className="w-6 h-6" />
             </div>
             <div>
                <div className="text-sm font-bold text-white">AI Supercharged</div>
                <div className="text-xs text-slate-400 font-medium mt-0.5">Intelligent automation</div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Dummy icons
const ActivityIcon = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
const UsersIcon = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
const ZapIcon = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
