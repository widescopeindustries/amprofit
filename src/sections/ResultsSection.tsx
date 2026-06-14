import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const results = [
  { stat: '$9,015', label: 'in 10 Days', detail: '$150K Challenge — Zero losing days', chartColor: 'bg-[#22C55E]' },
  { stat: '$3,000', label: 'in 5 Days', detail: '$50K Challenge — Consistent daily profits', chartColor: 'bg-[#22C55E]' },
  { stat: '91.67%', label: 'Win Rate', detail: 'Live session — 32 wins, 3 losses', chartColor: 'bg-[#22C55E]' },
  { stat: '$2,225', label: 'One Session', detail: 'DOM scalping — E-mini S&P 500', chartColor: 'bg-[#22C55E]' },
  { stat: '$537', label: 'in 15 Minutes', detail: 'Micro scalping — Quick precision trades', chartColor: 'bg-[#22C55E]' },
  { stat: '7 Days', label: 'to Funded', detail: '12 hours learning + 5 days practice', chartColor: 'bg-[#22C55E]' },
];

function MiniBarChart({ color }: { color: string }) {
  const bars = [25, 45, 30, 65, 40, 80, 55, 70, 35, 90, 50, 75];
  return (
    <div className="flex items-end gap-[2px] h-10 mt-3">
      {bars.map((h, i) => (
        <div key={i} className={`flex-1 ${color} rounded-sm`} style={{ height: `${h}%`, opacity: 0.15 + (i / 12) * 0.4 }} />
      ))}
    </div>
  );
}

function AnimatedCounter({ target }: { target: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const hasPercent = target.includes('%');
    const hasComma = target.includes(',');
    const hasDollar = target.includes('$');
    const numericValue = parseFloat(target.replace(/[^0-9.]/g, ''));
    const prefix = hasDollar ? '$' : '';

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: numericValue,
          duration: 1.5,
          ease: 'power2.out',
          onUpdate: () => {
            let formatted = hasPercent ? obj.val.toFixed(2) : Math.floor(obj.val).toString();
            if (hasComma && obj.val >= 1000) formatted = Math.floor(obj.val).toLocaleString();
            setDisplay(prefix + formatted + (hasPercent ? '%' : ''));
          },
        });
      },
    });

    return () => trigger.kill();
  }, [target]);

  return <div ref={ref} className="font-mono text-2xl font-bold text-[#22C55E]">{display}</div>;
}

export default function ResultsSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.result-heading', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 75%' } });
      gsap.fromTo('.result-card', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 70%' } });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="results" className="bg-[#0D0D0D] py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="result-heading mb-12">
          <p className="font-mono text-xs tracking-[0.2em] text-[#555555] uppercase mb-3">
            Transparency
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
            Verified Trading <span className="text-[#22C55E]">Results</span>
          </h2>
          <p className="text-[#888888] text-sm max-w-lg">
            These trades were recorded and shared inside the Members Area so you can review them in full transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((r) => (
            <div key={r.label} className="result-card panel p-5 hover:border-[#2A2A2A] transition-all">
              <AnimatedCounter target={r.stat} />
              <div className="text-white text-sm font-medium mt-1">{r.label}</div>
              <div className="font-mono text-[11px] text-[#555555] mt-1">{r.detail}</div>
              <MiniBarChart color={r.chartColor} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
