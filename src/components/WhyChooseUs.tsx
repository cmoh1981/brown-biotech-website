"use client";

import { motion } from "framer-motion";
import {
  Layers,
  BrainCircuit,
  Database,
  FileText,
  ShieldCheck,
  Settings,
} from "lucide-react";

const differentiators = [
  {
    icon: Layers,
    title: "Dual Modality",
    desc: "Unified platform supporting both small molecule and peptide drug discovery in a single pipeline.",
  },
  {
    icon: BrainCircuit,
    title: "AI-First Approach",
    desc: "Every module is powered by state-of-the-art machine learning models purpose-built for drug discovery.",
  },
  {
    icon: Database,
    title: "7 Global Databases",
    desc: "Integrated access to ChEMBL, DrugBank, COCONUT, ZINC22, BIOPEP, APD3, and DBAASP.",
  },
  {
    icon: FileText,
    title: "Automated Reporting",
    desc: "Publication-ready reports with candidate rankings, visualizations, and comprehensive analysis.",
  },
  {
    icon: ShieldCheck,
    title: "Resilient Design",
    desc: "Graceful fallbacks ensure pipeline completion even when individual external services are unavailable.",
  },
  {
    icon: Settings,
    title: "Fully Configurable",
    desc: "YAML and CLI-driven configuration lets you customize every pipeline parameter to your needs.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-28 bg-dark relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <span className="text-primary-light font-semibold text-sm uppercase tracking-widest mb-3 block">
            Our Advantage
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Built by scientists, for scientists. Here&apos;s what sets our platform apart.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {differentiators.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="bg-dark-light/60 rounded-2xl p-7 border border-white/10 hover:border-primary/30 transition-all duration-200 cursor-default group"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/20 to-cta/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-cta/30 transition-all duration-200">
                <item.icon className="h-5 w-5 text-primary-light" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
