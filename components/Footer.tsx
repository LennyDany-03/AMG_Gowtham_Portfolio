"use client";

const footerNavLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const legalLinks = [
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms of Service" },
];

interface FooterProps {
  logo?: string;
  copyText?: string;
}

export default function Footer({
  logo = "Elite HR Portfolio",
  copyText = "© 2026 Elite HR Portfolio. All rights reserved."
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 py-16 px-6 border-t border-outline-variant/30 bg-surface-container-low/80 backdrop-blur-xl">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-2">
          <div
            className="text-2xl font-extrabold text-primary mb-6"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            {logo}
          </div>
          <p className="text-sm text-on-surface-variant max-w-sm leading-relaxed">
            Strategic leadership at the intersection of human empathy and
            data-driven operational excellence.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h5
            className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-8"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Navigation
          </h5>
          <ul className="space-y-4">
            {footerNavLinks.map((link) => (
              <li key={link.href + link.label}>
                <a
                  href={link.href}
                  className="text-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h5
            className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-8"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Legal
          </h5>
          <ul className="space-y-4">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1280px] mx-auto mt-16 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="text-xs font-medium text-on-surface-variant/50">
          {copyText}
        </span>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-xs font-bold text-primary hover:text-primary-container transition-all uppercase tracking-widest group"
        >
          Back to Top{" "}
          <span className="material-symbols-outlined text-sm group-hover:-translate-y-0.5 transition-transform">
            arrow_upward
          </span>
        </button>
      </div>
    </footer>
  );
}
