import { motion } from "motion/react";
import { ScanLine, RefreshCw, Calculator, WifiOff, ExternalLink, Smartphone, CheckCircle2 } from "lucide-react";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.testingnova.jewelcalc";

const highlights = [
  {
    icon: ScanLine,
    title: "Tag Scanning & On-Device OCR",
    description: "Salespersons scan jewellery tags to capture weight and purity in seconds, even on weak shop-floor Wi-Fi.",
  },
  {
    icon: RefreshCw,
    title: "Live Rate Web Portal Sync",
    description: "Admins update daily gold, silver, and diamond rates once in the web portal and sync every device instantly.",
  },
  {
    icon: Calculator,
    title: "Transparent Itemised Quotes",
    description: "Computes metal value, stone/diamond charges, making charges, and GST automatically for customers.",
  },
  {
    icon: WifiOff,
    title: "Offline History & Manual Fallback",
    description: "Stores recent calculations locally for offline access with quick manual entry whenever a tag won't scan.",
  },
];

export function Products() {
  return (
    <section id="products" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-brand-600 font-semibold tracking-wider uppercase text-sm mb-3">Our Products</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Built &amp; Shipped by TestingNova
          </h2>
          <p className="text-slate-600 text-lg">
            We don't just test software — we design, engineer, and publish production products used in real businesses.
          </p>
        </div>

        <motion.div
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-br from-slate-900 to-brand-950 rounded-3xl p-8 md:p-12 lg:p-14 relative overflow-hidden text-white shadow-2xl shadow-brand-900/15"
        >
          <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/4 opacity-25 pointer-events-none">
            <div className="w-[520px] h-[520px] rounded-full bg-gradient-to-br from-brand-500 to-accent-400 blur-3xl mix-blend-screen" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-500/15 border border-accent-400/30 text-accent-400 text-xs font-semibold uppercase tracking-wider mb-6">
                <Smartphone className="w-3.5 h-3.5" />
                Live on Google Play Store
              </div>

              <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                JewelCalc — Jewellery Shop-Floor App &amp; Web Portal
              </h3>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8">
                A complete custom digital solution built for Indian jewellery retailers — combining an Android mobile app with an admin web portal for instant tag-to-quote pricing.
              </p>

              <div className="grid sm:grid-cols-2 gap-5 mb-10">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="bg-white/5 border border-white/10 rounded-2xl p-5">
                      <div className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-accent-400" />
                      </div>
                      <h4 className="font-semibold text-white text-sm mb-1.5">{item.title}</h4>
                      <p className="text-slate-300 text-xs leading-relaxed">{item.description}</p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 text-white font-medium hover:opacity-90 transition-opacity shadow-lg shadow-brand-500/25 whitespace-nowrap"
                >
                  View JewelCalc on Google Play
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-lg bg-white/10 border border-white/15 text-white font-medium hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  Build Your Custom App →
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm bg-slate-950/90 border border-slate-700/80 rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center font-display font-bold text-white">
                      JC
                    </div>
                    <div>
                      <p className="font-display font-bold text-white text-sm">JewelCalc</p>
                      <p className="text-xs text-slate-400">by TestingNova</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-[11px] font-medium">
                    Rate Synced
                  </span>
                </div>

                <div className="space-y-3 mb-5">
                  <div className="bg-slate-900 rounded-xl p-3.5 border border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Scanned Tag (OCR)</span>
                    <span className="text-white font-semibold">22K Gold • 14.25 g</span>
                  </div>
                  <div className="bg-slate-900 rounded-xl p-3.5 border border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>Metal Value</span>
                      <span>Auto-calculated</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Making &amp; Stone Charges</span>
                      <span>Itemised</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>GST Breakdown</span>
                      <span>Included</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 text-accent-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Offline Ready
                  </span>
                  <span>Android + Web Portal</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
