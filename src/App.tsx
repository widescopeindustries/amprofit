import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import ProofBand from './sections/ProofBand';
import CourseSection from './sections/CourseSection';
import ResultsSection from './sections/ResultsSection';
import CertificatesSection from './sections/CertificatesSection';
import AboutSection from './sections/AboutSection';
import FooterSection from './sections/FooterSection';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Refresh ScrollTrigger after initial render
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <HeroSection />
      <ProofBand />
      <CourseSection />
      <ResultsSection />
      <CertificatesSection />
      <AboutSection />
      <FooterSection />
    </div>
  );
}
