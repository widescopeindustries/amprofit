import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Course', href: '#course' },
  { label: 'Results', href: '#results' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#1A1A1A]">
      <div className="max-w-6xl mx-auto px-6 h-[60px] flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span className="font-bold text-white text-sm tracking-tight">AM</span>
          <span className="font-bold text-[#22C55E] text-sm tracking-tight">PROFIT</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#888888] text-sm hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#"
            className="text-sm px-4 py-2 border border-[#22C55E] text-[#22C55E] rounded hover:bg-[#22C55E] hover:text-[#0A0A0A] transition-all"
          >
            Get The Course
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#888888] hover:text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-b border-[#1A1A1A] px-6 py-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block py-2 text-[#888888] hover:text-white transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#"
            className="inline-block mt-2 text-sm px-4 py-2 border border-[#22C55E] text-[#22C55E] rounded"
          >
            Get The Course
          </a>
        </div>
      )}
    </nav>
  );
}
