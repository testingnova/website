import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What website and app development services do you offer?",
    answer:
      "We build responsive business websites, modern React/TypeScript web portals, Android mobile apps (like our published JewelCalc app on Google Play), and custom digital solutions with API integrations and workflow automation.",
  },
  {
    question: "What is JewelCalc on Google Play?",
    answer:
      "JewelCalc is TestingNova's flagship Android app and admin web portal for Indian jewellery retailers. It combines on-device OCR tag scanning, live rate syncing, itemised GST/making-charge calculations, and offline calculation history.",
  },
  {
    question: "What is included in the Free QA Audit?",
    answer:
      "Our free QA audit covers UI/UX issues, security vulnerabilities, performance bottlenecks, functional bugs, cross-browser compatibility, and mobile responsiveness — delivered in a prioritized report with no obligation.",
  },
  {
    question: "Which test automation frameworks do you specialize in?",
    answer:
      "Our primary automation expertise is Playwright alongside Selenium WebDriver, Page Object Model (POM) and hybrid frameworks, API test automation, and full CI/CD pipeline integration.",
  },
  {
    question: "How much do your software QA and development plans cost?",
    answer:
      "QA project packages start at ₹18,000–20,000 for Manual Testing, ₹50,000 for Automation Testing setup, and ₹1,20,000 for Complete Project Testing. Website building, mobile app development, and custom digital solutions are quoted transparently based on scope.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-brand-600 font-semibold tracking-wider uppercase text-sm mb-3">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-lg">
            Quick answers about our QA process, automation stack, pricing, and free audit.
          </p>
        </div>

        <motion.div
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl mx-auto space-y-4"
        >
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.03)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <h3 className="font-semibold text-slate-900 text-base md:text-lg">{item.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-brand-600" : ""
                    }`}
                  />
                </button>
                <div
                  id={`faq-panel-${idx}`}
                  hidden={!isOpen}
                  className="px-6 pb-5 text-slate-600 text-sm md:text-base leading-relaxed border-t border-slate-100 pt-4"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
