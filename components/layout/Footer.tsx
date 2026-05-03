import Link from 'next/link';
import { Hexagon, Twitter, Linkedin, Github, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#030712] text-slate-400 py-16 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 cursor-pointer group w-fit">
              <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-all">
                <span className="font-bold">4</span>
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                4sight <span className="text-cyan-400 font-light">Digital</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
              Building next-generation digital products that move businesses forward. Custom software, AI integration, and cloud architecture for the modern enterprise.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-white hover:border-cyan-500 transition-all text-slate-400 font-bold hover:shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all text-slate-400 font-bold hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all text-slate-400 font-bold hover:shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Custom Software</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Mobile App Development</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">AI & Machine Learning</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Cloud Infrastructure</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">UI/UX Design</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Our Process</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Careers 🚀</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Blog & Insights</Link></li>
              <li><Link href="#" className="hover:text-cyan-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-slate-400 font-medium mb-4">Subscribe for technical insights and engineering leadership tips.</p>
            <form className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-full text-sm outline-none focus:border-cyan-500 transition-all placeholder:text-slate-500 font-medium text-white" />
              <button type="submit" className="bg-cyan-500 hover:bg-cyan-400 text-[#030712] rounded-xl px-4 py-3 transition-colors flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <ArrowRight className="w-4 h-4 font-bold" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} 4sight Digital Limited.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
    </footer>
  );
}
