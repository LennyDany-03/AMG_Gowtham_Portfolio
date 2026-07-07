"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

interface NavbarProps {
  logo?: string;
  resumeText?: string;
  resumeUrl?: string;
}

export default function Navbar({
  logo = "HR Portfolio",
  resumeText = "Resume",
  resumeUrl = ""
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navLinks
        .map((link) => {
          const el = document.querySelector(link.href);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { href: link.href, top: rect.top };
        })
        .filter(Boolean) as { href: string; top: number }[];

      const current = sections.reduce((closest, section) => {
        if (section.top <= 150 && section.top > (closest?.top ?? -Infinity)) {
          return section;
        }
        return closest;
      }, sections[0]);

      if (current) setActiveSection(current.href);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[1280px] z-50 rounded-2xl h-16 flex items-center px-8 transition-all duration-300 ${
        isScrolled ? "glass-nav shadow-lg" : "glass-nav"
      }`}
    >
      <div className="w-full flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-extrabold tracking-tight"
          style={{
            fontFamily: "var(--font-headline)",
            color: "var(--color-primary)",
          }}
        >
          {logo}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors duration-200 ${
                activeSection === link.href
                  ? "text-primary border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary"
              }`}
              style={{ fontFamily: "var(--font-body)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:block text-sm font-semibold px-5 py-2 rounded-xl border border-outline-variant text-on-surface hover:bg-surface-container-high transition-all"
            >
              {resumeText}
            </a>
          )}
          <a
            href="#contact"
            className="text-sm font-bold px-5 py-2 rounded-xl bg-gradient-primary text-on-primary hover:scale-105 transition-all shadow-md shadow-primary/20"
          >
            Hire Me
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center hover:bg-surface-container-high transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className="material-symbols-outlined text-on-surface">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-nav rounded-2xl p-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm font-semibold px-4 py-3 rounded-xl transition-colors ${
                  activeSection === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-primary"
                }`}
              >
                {link.label}
              </a>
            ))}
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold px-4 py-3 rounded-xl text-on-surface-variant hover:bg-surface-container-high hover:text-primary"
              >
                {resumeText}
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
