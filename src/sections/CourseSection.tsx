import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const modules = [
  { num: '01', title: 'How to finally make money scalping like a pro!', desc: 'The foundation. Understanding why most traders fail and what separates profitable scalpers from the rest.' },
  { num: '02', title: 'Trading platform setup (Instructional Video)', desc: 'Complete NinjaTrader configuration, workspace layout, and chart templates optimized for scalping.' },
  { num: '03', title: 'Understanding market phases, price action dynamics', desc: 'Reading market structure, identifying trends, ranges, and transitions in real-time.' },
  { num: '04', title: 'Trading psychology, breaking bad habits', desc: 'The mental game. Overcoming fear, greed, and the emotional traps that destroy accounts.' },
  { num: '05', title: 'Gauging market direction using multiple timeframes', desc: 'Using higher timeframes to confirm direction and lower timeframes for precise entries.' },
  { num: '06', title: 'Learn my A+ setup for 90% win rate', desc: 'The signature high-probability trade setup used to achieve consistent results day after day.' },
  { num: '07', title: 'How to use DOM for tick scalping like a professional', desc: 'Reading order flow, identifying absorption, and executing with the Depth of Market.' },
  { num: '08', title: 'How to scale in and out of positions', desc: 'Building size on winners, reducing risk, and maximizing profit on every move.' },
  { num: '09', title: 'Using market depth for entries, stops and targets', desc: 'Placing orders where the liquidity is. Precision entries and exits using the DOM ladder.' },
  { num: '10', title: 'Volume profile and advanced scalping techniques', desc: 'Volume analysis, value area, point of control, and hidden support/resistance levels.' },
  { num: '11', title: 'Trading the Europe, pre-market and New York session', desc: 'Session-specific strategies for each market phase throughout the trading day.' },
  { num: '12', title: 'Defining lot size and risk management parameters', desc: 'Position sizing, daily loss limits, and the risk framework that protects your capital.' },
  { num: '13', title: 'Trading with a plan and implementing discipline', desc: 'Creating your trading plan, following rules, and building consistent execution habits.' },
  { num: '14', title: 'Choosing the prop firm challenge that is right for you', desc: 'Which firms to use, which to avoid, and how to pass their evaluation consistently.' },
  { num: '15', title: 'Achieving consistency to build self-confidence', desc: 'The process of becoming a consistently profitable trader and trusting your edge.' },
  { num: '16', title: 'Trading in the zone with the rule of three', desc: 'The mental framework for staying focused and executing at peak performance.' },
  { num: '17', title: 'Trading in low and high volatile market environment', desc: 'Adapting your strategy to different volatility conditions and market environments.' },
  { num: '18', title: 'Institutional stop loss hunting (Live Recorded Video)', desc: 'How the pros hunt stops and how to position yourself on the right side of the move.' },
  { num: '19', title: 'Detailed live trading videos with in-depth analysis', desc: 'Real recorded sessions with full commentary, entry rationale, and post-trade breakdown.' },
];

export default function CourseSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.course-heading', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 75%' } });
      gsap.fromTo('.module-row', { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, stagger: 0.04, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 70%' } });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="course" className="bg-[#0A0A0A] py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="course-heading">
              <p className="font-mono text-xs tracking-[0.2em] text-[#555555] uppercase mb-3">
                The Curriculum
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
                Art of <span className="text-[#22C55E]">Scalping</span>
              </h2>
              <p className="text-[#888888] text-sm leading-relaxed mb-6">
                A complete course designed by the Founder & CEO with over 15 years of market trading experience. Learn from someone who understands the market inside out.
              </p>
              <div className="flex items-center gap-6 text-sm">
                <div>
                  <span className="font-mono font-bold text-white">12</span>
                  <span className="text-[#555555] ml-1">hours</span>
                </div>
                <div>
                  <span className="font-mono font-bold text-white">58</span>
                  <span className="text-[#555555] ml-1">lessons</span>
                </div>
                <div>
                  <span className="font-mono font-bold text-[#22C55E]">7</span>
                  <span className="text-[#555555] ml-1">days to funded</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Module List */}
          <div className="lg:col-span-8">
            <div className="border border-[#1A1A1A] rounded">
              {modules.map((mod, i) => (
                <div
                  key={mod.num}
                  className={`module-row border-b border-[#1A1A1A] last:border-b-0 border-accent-left cursor-pointer ${
                    expanded === i ? 'bg-[#111111] border-l-[#22C55E]' : ''
                  }`}
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  <div className="px-5 py-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[11px] text-[#444444] w-5">{mod.num}</span>
                      <h3 className="text-sm text-white">{mod.title}</h3>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 text-[#444444] transition-transform flex-shrink-0 ${
                        expanded === i ? 'rotate-90' : ''
                      }`}
                    />
                  </div>
                  {expanded === i && (
                    <div className="px-5 pb-3.5 pl-14">
                      <p className="text-sm text-[#888888] leading-relaxed">{mod.desc}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
