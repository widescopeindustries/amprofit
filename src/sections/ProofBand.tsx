import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Award, Clock, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const proofs = [
  { icon: Award, label: '6-Figure Funded', desc: 'Verified prop firm accounts', color: 'text-[#D4A843]' },
  { icon: TrendingUp, label: '98% Win Rate', desc: 'Documented trading days', color: 'text-[#22C55E]' },
  { icon: Clock, label: '7 Days to Funded', desc: 'Fast-track challenge passing', color: 'text-[#22C55E]' },
  { icon: Shield, label: '15+ Years', desc: 'Real market experience', color: 'text-[#D4A843]' },
];

export default function ProofBand() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.proof-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-[#0D0D0D] border-y border-[#1A1A1A]">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {proofs.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.label} className="proof-card flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded bg-[#111111] flex items-center justify-center">
                  <Icon className={`w-5 h-5 ${p.color}`} />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{p.label}</div>
                  <div className="font-mono text-[11px] text-[#555555] mt-0.5">{p.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
