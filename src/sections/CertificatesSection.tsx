import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const certificates = [
  {
    firm: 'My Funded Futures',
    challenge: 'Flex 50K',
    date: '02/19/26',
  },
  {
    firm: 'Ment Funding',
    challenge: 'Pro 100K',
    date: '11/15/25',
  },
  {
    firm: 'The Futures Family',
    challenge: 'Elite 150K',
    date: '09/22/25',
  },
  {
    firm: 'Apex Trader Funding',
    challenge: '150K Challenge',
    date: '08/10/25',
  },
];

export default function CertificatesSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cert-heading',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 75%' } }
      );
      gsap.fromTo(
        '.cert-card',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 70%' } }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="certificates" className="bg-[#0A0A0A] py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="cert-heading mb-12">
          <p className="font-mono text-xs tracking-[0.2em] text-[#555555] uppercase mb-3">
            Achievements
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
            Funded Account <span className="text-[#D4A843]">Certificates</span>
          </h2>
          <p className="text-[#888888] text-sm max-w-lg">
            Verified prop firm challenge completions. These are not simulated — every certificate represents a real funded trading account.
          </p>
        </div>

        {/* Real certificates image */}
        <div className="cert-card panel p-2 mb-8">
          <img
            src="/images/real/asset_2.jpg"
            alt="Tipu Agha's verified prop firm funding certificates"
            className="w-full rounded"
            style={{ aspectRatio: '16/9', objectFit: 'cover' }}
          />
        </div>

        {/* Certificate details grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certificates.map((cert) => (
            <div
              key={cert.firm}
              className="cert-card panel p-5 hover:border-[#2A2A2A] transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded bg-[#111111] flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#D4A843]" />
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#22C55E]/10">
                  <CheckCircle className="w-3 h-3 text-[#22C55E]" />
                  <span className="font-mono text-[10px] text-[#22C55E] uppercase tracking-wide">Passed</span>
                </div>
              </div>
              <h3 className="text-sm font-semibold text-white mb-1">{cert.firm}</h3>
              <p className="font-mono text-xs text-[#555555] mb-3">{cert.challenge}</p>
              <div className="font-mono text-[10px] text-[#444444]">{cert.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
