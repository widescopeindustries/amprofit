import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Youtube, Facebook } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FooterSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.cta-block', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 80%' } });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="bg-[#0A0A0A]">
      {/* CTA Section */}
      <div className="border-t border-[#1A1A1A]">
        <div className="cta-block max-w-6xl mx-auto px-6 py-20 text-center">
          <p className="font-mono text-xs tracking-[0.2em] text-[#555555] uppercase mb-4">
            Ready to Start?
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Master The{' '}
            <span className="text-[#22C55E]">Art of Scalping</span>
          </h2>
          <p className="text-[#888888] text-sm max-w-md mx-auto mb-8">
            Get the exact scalping techniques used by institutional traders.
            12 hours of learning. Get funded in 7 days.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-3 bg-[#22C55E] text-[#0A0A0A] font-semibold text-sm rounded hover:bg-[#16A34A] transition-colors">
              Get The Course — £1,497
            </button>
            <button className="px-8 py-3 border border-[#2A2A2A] text-[#888888] text-sm rounded hover:border-[#3A3A3A] hover:text-white transition-all">
              Book a Consultation
            </button>
          </div>
          <p className="font-mono text-[11px] text-[#444444] mt-4">
            One payment. Lifetime access. Full transparency.
          </p>
        </div>
      </div>

      {/* Booking Options */}
      <div className="border-t border-[#1A1A1A]">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="panel p-5 text-center">
              <h3 className="text-sm font-semibold text-white mb-1">Get The Course</h3>
              <p className="font-mono text-xs text-[#555555] mb-3">Complete Program</p>
              <p className="font-mono text-lg font-bold text-[#22C55E]">£1,497</p>
              <p className="font-mono text-[10px] text-[#444444] mt-1">One-time payment</p>
            </div>
            <div className="panel p-5 text-center">
              <h3 className="text-sm font-semibold text-white mb-1">30 Min Consultation</h3>
              <p className="font-mono text-xs text-[#555555] mb-3">Members Only</p>
              <p className="font-mono text-lg font-bold text-white">£197</p>
              <p className="font-mono text-[10px] text-[#444444] mt-1">Book online</p>
            </div>
            <div className="panel p-5 text-center">
              <h3 className="text-sm font-semibold text-white mb-1">Live Trading Session</h3>
              <p className="font-mono text-xs text-[#555555] mb-3">Members Only</p>
              <p className="font-mono text-lg font-bold text-white">£497</p>
              <p className="font-mono text-[10px] text-[#444444] mt-1">Book online</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-[#1A1A1A]">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-sm">AM</span>
              <span className="font-bold text-[#22C55E] text-sm">PROFIT</span>
              <span className="font-mono text-[10px] text-[#444444] ml-2">Art of Scalping</span>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-6">
              <a href="#course" className="font-mono text-[11px] text-[#555555] uppercase tracking-wide hover:text-white transition-colors">Course</a>
              <a href="#results" className="font-mono text-[11px] text-[#555555] uppercase tracking-wide hover:text-white transition-colors">Results</a>
              <a href="#certificates" className="font-mono text-[11px] text-[#555555] uppercase tracking-wide hover:text-white transition-colors">Certificates</a>
              <a href="#about" className="font-mono text-[11px] text-[#555555] uppercase tracking-wide hover:text-white transition-colors">About</a>
              <a href="#" className="font-mono text-[11px] text-[#555555] uppercase tracking-wide hover:text-white transition-colors">Book Online</a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              <a href="https://www.youtube.com/@AMPROFIT" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded border border-[#222] flex items-center justify-center text-[#555] hover:border-[#444] hover:text-white transition-all">
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61550107394667" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded border border-[#222] flex items-center justify-center text-[#555] hover:border-[#444] hover:text-white transition-all">
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Legal */}
      <div className="border-t border-[#1A1A1A]">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <p className="font-mono text-[9px] text-[#333] leading-relaxed max-w-3xl">
            FOR EDUCATIONAL AND INFORMATION PURPOSES ONLY; NOT INVESTMENT ADVICE. AmProfit
            Services are offered for educational and informational purposes only and should NOT
            be construed as a securities-related offer or solicitation or be relied upon as
            personalised investment advice. We are not financial advisors and cannot give
            personalised advice. There is a risk of loss in all trading, and you may lose some
            or all of your original investment. Results presented are not typical.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-4">
            <div className="flex items-center gap-4">
              <a href="#" className="font-mono text-[9px] text-[#444] hover:text-[#666] transition-colors">Privacy Policy</a>
              <span className="text-[#222]">|</span>
              <a href="#" className="font-mono text-[9px] text-[#444] hover:text-[#666] transition-colors">Risk Disclosure</a>
            </div>
            <p className="font-mono text-[9px] text-[#333]">
              &copy; Copyright 2026 AMPROFIT.COM — All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
