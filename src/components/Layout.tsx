import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#products", label: "Products" },
  { href: "#industries", label: "Industries" },
  { href: "#pricing", label: "Pricing" },
  { href: "#free-audit", label: "Free Audit" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2" aria-label="TestingNova Home">
          <div className="w-8 h-8 rounded bg-brand-600 flex items-center justify-center">
            <span className="text-white font-display font-bold text-lg leading-none">T</span>
          </div>
          <span className="font-display font-bold text-xl text-slate-900 tracking-tight">TestingNova</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-brand-600 transition-colors"
          >
            Contact Us
          </a>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-2 shadow-lg"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-brand-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

type LegalDoc = "privacy" | "terms" | null;

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  useEffect(() => {
    setCurrentYear(Math.max(2026, new Date().getFullYear()));
  }, []);

  useEffect(() => {
    if (!legalDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLegalDoc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [legalDoc]);

  return (
    <footer className="bg-slate-950 px-6 py-12 text-slate-400">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
             <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-brand-600 flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg leading-none">T</span>
              </div>
              <span className="font-display font-bold text-xl text-white tracking-tight">TestingNova</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed mb-6">
              We build reliable websites, mobile apps, and custom digital solutions alongside comprehensive software QA testing for businesses of all sizes.
            </p>
            <div className="space-y-1.5 text-sm">
              <p><a href="mailto:info@testingnova.com" className="hover:text-brand-400 transition-colors">info@testingnova.com</a></p>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-brand-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">Services</a></li>
              <li><a href="#products" className="hover:text-brand-400 transition-colors">Products</a></li>
              <li><a href="#industries" className="hover:text-brand-400 transition-colors">Industries</a></li>
              <li><a href="#pricing" className="hover:text-brand-400 transition-colors">Pricing</a></li>
              <li><a href="#free-audit" className="hover:text-brand-400 transition-colors">Free Audit</a></li>
              <li><a href="#faq" className="hover:text-brand-400 transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-brand-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc("privacy")}
                  className="hover:text-brand-400 transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalDoc("terms")}
                  className="hover:text-brand-400 transition-colors text-left"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {currentYear} TestingNova Software Development &amp; QA Services - All Rights Reserved.</p>
        </div>
      </div>

      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="bg-white text-slate-800 rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 id="legal-modal-title" className="text-xl font-display font-bold text-slate-900">
                {legalDoc === "privacy" ? "Privacy Policy" : "Terms of Service"}
              </h2>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setLegalDoc(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {legalDoc === "privacy" ? (
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>
                  TestingNova respects your privacy. This website is a static site and does not store contact form submissions on our servers — submitting an enquiry opens your local email client to send a message directly to info@testingnova.com.
                </p>
                <p>
                  Google Analytics 4 is loaded only after you respond to our cookie consent banner. If you accept, analytics cookies help us measure aggregate traffic. If you decline, no analytics cookies or persistent client identifiers are stored.
                </p>
                <p>
                  For privacy questions or data requests, email <a href="mailto:info@testingnova.com" className="text-brand-600 underline">info@testingnova.com</a>.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>
                  Information and pricing displayed on testingnova.com are provided for general informational purposes and do not constitute a binding contract until a formal scope of work is agreed in writing.
                </p>
                <p>
                  Free QA Audits are offered at TestingNova's discretion based on project availability and scope. All client materials shared during audits or engagements are treated as confidential.
                </p>
                <p>
                  For service terms or project agreements, contact <a href="mailto:info@testingnova.com" className="text-brand-600 underline">info@testingnova.com</a>.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
