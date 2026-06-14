import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const facts = [
  { value: '15+', label: 'Years Trading' },
  { value: '6-Figure', label: 'Funded Trader' },
  { value: 'Self-Taught', label: 'Proven Edge' },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-text',
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 75%' } }
      );
      gsap.fromTo(
        '.about-visual',
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 75%' } }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="about" className="bg-[#0D0D0D] py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Bio */}
          <div className="about-text">
            <p className="font-mono text-xs tracking-[0.2em] text-[#555555] uppercase mb-3">
              05 / Founder
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-6">
              Meet <span className="text-[#22C55E]">Tipu Agha</span>
            </h2>

            <div className="space-y-4 text-[#888888] text-sm leading-relaxed">
              <p>
                With a vast experience having spent thousands of hours formulating different
                trading systems and strategies for Forex, Commodities, Stocks, Cryptocurrencies
                and Index Futures, I have been trading for the past 15 years.
              </p>
              <p>
                AM Profit services are suitable for intermediate to advanced traders who would
                like to get that edge and consistency to achieve profit targets trading with
                prop firms for performance based payouts.
              </p>
              <p>
                Art of Scalping is a simple, effective and highly profitable scalping approach
                for trading futures that fits around your work and business schedule.
              </p>
              <p>
                My mission is to create self sufficient traders who can make a living trading
                prop firm's capital. The amount of misinformation on social media and Youtube
                is creating more confusion than ever for aspiring traders around the world. My
                goal is to teach you an effective trading approach that will allow you to
                maximise your returns while risking as little of your own capital.
              </p>
              <p>
                With the correct education, a deep understanding of market dynamics and price
                action analysis, this program can make all the difference to your mindset and
                significantly improve your trading performance. Finally, you can now get access
                to trading education that will allow you to experience consistency in your
                trading like a true professional.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1A1A1A]">
              <p className="text-white italic text-sm">Tipu Agha</p>
              <p className="font-mono text-[11px] text-[#555555] mt-1">
                Founder & CEO @ AM Profit
              </p>
            </div>

            <div className="flex items-center gap-8 mt-8">
              {facts.map((f) => (
                <div key={f.label}>
                  <div className="font-mono text-lg font-bold text-[#22C55E]">{f.value}</div>
                  <div className="font-mono text-[10px] text-[#555555] uppercase tracking-wide mt-0.5">
                    {f.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Trading Terminal Visual */}
          <div className="about-visual lg:sticky lg:top-24">
            <div className="panel p-1">
              <img
                src="/images/real/asset_3.jpg"
                alt="Tipu Agha at his professional trading desk"
                className="w-full rounded"
                style={{ aspectRatio: '4/3', objectFit: 'cover' }}
              />
            </div>
            <p className="font-mono text-[10px] text-[#444] mt-2">
              Tipu Agha — Professional trading setup
            </p>

            {/* Quote */}
            <div className="mt-6 panel p-5 border-l-2 border-l-[#22C55E]">
              <p className="text-[#888888] text-sm italic leading-relaxed">
                "I will completely change the way you think about the markets."
              </p>
              <p className="font-mono text-[11px] text-[#555555] mt-3">— Tipu Agha</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
