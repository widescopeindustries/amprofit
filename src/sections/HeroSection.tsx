import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TrendingUp, Award, Clock } from 'lucide-react';

const stats = [
  { icon: TrendingUp, value: '70-100%', label: 'Win Rate' },
  { icon: Award, value: '6-Figure', label: 'Funded' },
  { icon: Clock, value: '15+', label: 'Years' },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-headline', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' });
      gsap.fromTo('.hero-body', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.15 });
      gsap.fromTo('.hero-stat', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.1, delay: 0.3 });
      gsap.fromTo('.hero-cta', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.6 });
      gsap.fromTo('.hero-image', { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out', delay: 0.4 });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen bg-[#0A0A0A] bg-grid pt-[60px]">
      <div className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <p className="hero-body font-mono text-xs tracking-[0.2em] text-[#555555] uppercase mb-4">
              From The Founder & CEO
            </p>
            <h1 className="hero-headline text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] tracking-tight mb-6">
              Trade Futures With{' '}
              <span className="text-[#22C55E]">Precision</span>
            </h1>

            <div className="hero-body space-y-4 text-[#888888] text-sm leading-relaxed mb-8 max-w-lg">
              <p>
                At AM PROFIT, we strip away the noise and teach you exactly how to trade
                futures with precision achieving{' '}
                <span className="text-white font-medium">70% to 100% Win Rate</span> most trading days.
              </p>
              <p>
                Now, you can access institutional-level trading education you simply won't find anywhere else.
              </p>
              <p>
                Trade{' '}
                <span className="text-white font-medium">Just 1 To 2 Hours A Day</span> and hit
                your daily profit target with a level of consistency you've never experienced before.
              </p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mb-10">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="hero-stat">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-[#22C55E]" />
                      <span className="font-mono text-xl font-bold text-white">{stat.value}</span>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.15em] text-[#555555] uppercase">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="hero-cta flex flex-wrap items-center gap-4">
              <button className="px-6 py-3 bg-[#22C55E] text-[#0A0A0A] font-semibold text-sm rounded hover:bg-[#16A34A] transition-colors">
                Get The Course — £1,497
              </button>
              <button className="px-6 py-3 border border-[#2A2A2A] text-[#888888] text-sm rounded hover:border-[#3A3A3A] hover:text-white transition-all">
                Watch Free Preview
              </button>
            </div>
          </div>

          {/* Right: Trading Image */}
          <div className="hero-image">
            <div className="panel p-1">
              <img
                src="/images/real/hero_chart.jpg"
                alt="NinjaTrader chart showing E-mini S&P 500 futures analysis"
                className="w-full rounded"
                style={{ aspectRatio: '4/3', objectFit: 'cover' }}
              />
            </div>
            <p className="font-mono text-[10px] text-[#444] mt-2 tracking-wide">
              E-mini S&P 500 — NinjaTrader platform
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
