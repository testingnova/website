import { motion } from "motion/react";
import { Target, Lightbulb, ShieldCheck } from "lucide-react";

export function WhyUs() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-950 opacity-50 transform skew-x-12 translate-x-32" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-accent-400 font-semibold tracking-wider uppercase text-sm mb-3">About Us</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              About TestingNova
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              We are a software development and QA partner building modern websites, mobile apps, and custom digital solutions backed by rigorous quality engineering.
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            <motion.div
                initial={{ y: 16 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm"
            >
                <div className="w-12 h-12 rounded-lg bg-brand-500/20 flex items-center justify-center mb-6">
                    <Target className="w-6 h-6 text-brand-400" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Our Mission</h3>
                <p className="text-slate-300 leading-relaxed text-sm">
                    At TestingNova, our mission is to build reliable websites, apps, and custom digital products while providing thorough software testing that reduces production defects.
                </p>
            </motion.div>

            <motion.div
                initial={{ y: 16 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm"
            >
                <div className="w-12 h-12 rounded-lg bg-accent-500/20 flex items-center justify-center mb-6">
                    <Lightbulb className="w-6 h-6 text-accent-400" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Our Vision</h3>
                <p className="text-slate-300 leading-relaxed text-sm">
                    To become a globally trusted technology and QA partner delivering practical digital products, modern automation, and dependable software experiences.
                </p>
            </motion.div>

            <motion.div
                initial={{ y: 16 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.16 }}
                className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm"
            >
                <div className="w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center mb-6">
                    <ShieldCheck className="w-6 h-6 text-pink-400" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Our Expertise</h3>
                <p className="text-slate-300 leading-relaxed text-sm">
                    TestingNova brings 7+ years of experience across full-stack web and Android app development (including our published JewelCalc app) as well as Manual, Playwright, Selenium, Performance, and API testing.
                </p>
            </motion.div>
        </div>

        <div className="mt-16 pt-12 border-t border-slate-800 grid lg:grid-cols-2 gap-12 items-center">
            <div>
                <h3 className="text-2xl font-bold mb-4 font-display">From Concept to Production Launch</h3>
                <p className="text-slate-300 leading-relaxed text-sm mb-6">
                  Whether you need a high-converting website, a custom Android app published to Google Play, or end-to-end QA for an existing platform, TestingNova handles architecture, UI/UX, development, and rigorous testing under one roof.
                </p>
                <a href="#products" className="text-brand-400 hover:text-brand-300 font-medium text-sm transition-colors flex items-center gap-1">
                    See our live Google Play app <span>→</span>
                </a>
            </div>
            <div>
                <h3 className="text-2xl font-bold mb-4 font-display">Streamlined Business Processes</h3>
                <p className="text-slate-300 leading-relaxed text-sm mb-6">
                 Transform your operations with custom digital tools and test automation from TestingNova. We digitize manual workflows, build real-time sync portals, and automate repetitive testing so your team can ship faster with confidence.
                </p>
                <a href="#contact" className="text-brand-400 hover:text-brand-300 font-medium text-sm transition-colors flex items-center gap-1">
                    Contact our experts <span>→</span>
                </a>
            </div>
        </div>
      </div>
    </section>
  );
}
