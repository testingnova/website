import { motion } from "motion/react";
import { Bug, Cpu, Zap, Smartphone, PenTool, Globe, Code2, Layers } from "lucide-react";

const developmentServices = [
  {
    title: "Website Building & Web Apps",
    description: "Fast, responsive, SEO-ready websites and modern web applications built to convert visitors into customers.",
    icon: Globe,
    features: [
      "Business Websites & Landing Pages",
      "Modern React & TypeScript Web Apps",
      "SEO, Analytics & Speed Optimization",
      "Admin Portals & Secure Cloud Hosting",
    ],
  },
  {
    title: "Mobile App Development",
    description: "End-to-end Android and cross-platform mobile applications engineered for reliability, usability, and store launch.",
    icon: Code2,
    features: [
      "Android & Cross-Platform Mobile Apps",
      "Clean UI & Responsive Performance",
      "Authentication, APIs & Local Storage",
      "Google Play & App Store Deployment",
    ],
  },
  {
    title: "Custom Digital Solutions",
    description: "Tailored software tools, workflow automation, and system integrations designed around your business operations.",
    icon: Layers,
    features: [
      "Custom Business Tools & Dashboards",
      "Workflow & Process Automation",
      "REST API & Third-Party Integrations",
      "Scalable Cloud & Database Backends",
    ],
  },
  {
    title: "UI/UX Design",
    description: "Our design team creates clean, intuitive interfaces that deliver a seamless user experience across web and mobile.",
    icon: PenTool,
    features: [
      "Wireframing to Interactive Prototypes",
      "Engaging, User-Friendly Interfaces",
      "Design Systems & Accessibility",
      "Conversion-Focused User Flows",
    ],
  },
];

const qaServices = [
  {
    title: "Manual Testing",
    description: "Our team is experienced in identifying critical defects, validating functionality, and ensuring end-to-end application quality.",
    icon: Bug,
    features: [
      "Functional, Regression, Sanity & Smoke Testing",
      "Cross-browser & Cross-platform Validation",
      "Test Case Design & Detailed Defect Reporting",
      "Exploratory Testing for Real User Scenarios",
    ],
  },
  {
    title: "Automation Testing",
    description: "We build modern automation frameworks that are fast, stable, and scalable.",
    icon: Cpu,
    features: [
      "Playwright automation (primary skill)",
      "Selenium WebDriver",
      "POM & Hybrid frameworks",
      "API automation & CI/CD integration",
    ],
  },
  {
    title: "Performance Testing",
    description: "We evaluate how your application performs under load to ensure optimal speed and stability.",
    icon: Zap,
    features: [
      "Load & stress testing",
      "Performance bottleneck analysis",
      "Scalability & reliability evaluation",
    ],
  },
  {
    title: "Mobile App Testing",
    description: "We test mobile apps across multiple devices, network conditions, and environments.",
    icon: Smartphone,
    features: [
      "Android/iOS testing",
      "UI/UX validation",
      "Real-device compatibility testing",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-brand-600 font-semibold tracking-wider uppercase text-sm mb-3">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Build &amp; Test With Confidence
          </h2>
          <p className="text-slate-600 text-lg">
            From custom websites, mobile apps, and digital solutions to comprehensive QA testing, we deliver reliable software end to end.
          </p>
        </div>

        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl md:text-2xl font-display font-bold text-slate-900">
              Development &amp; Digital Solutions
            </h3>
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              Web • Mobile • Custom
            </span>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {developmentServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ y: 16 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="p-7 rounded-2xl bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all flex flex-col group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-5 group-hover:bg-brand-600 transition-colors shrink-0">
                    <Icon className="w-6 h-6 text-brand-600 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-2.5">{service.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-grow">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mt-auto">
                    {service.features.map((feature) => (
                      <li key={feature} className="text-xs text-slate-600 flex items-start gap-2">
                        <span className="text-brand-500 mt-0.5">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl md:text-2xl font-display font-bold text-slate-900">
              Quality Assurance &amp; Testing
            </h3>
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-accent-500 bg-accent-500/10 px-3 py-1 rounded-full">
              Manual • Automation • Performance
            </span>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qaServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ y: 16 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="p-7 rounded-2xl bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all flex flex-col group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-5 group-hover:bg-brand-600 transition-colors shrink-0">
                    <Icon className="w-6 h-6 text-brand-600 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-2.5">{service.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-grow">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mt-auto">
                    {service.features.map((feature) => (
                      <li key={feature} className="text-xs text-slate-600 flex items-start gap-2">
                        <span className="text-brand-500 mt-0.5">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
