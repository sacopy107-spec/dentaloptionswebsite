import { motion } from "framer-motion";
import {
  Sparkles,
  Smile,
  HeartPulse,
  Baby,
  ShieldCheck,
  Wand2,
} from "lucide-react";
import { LANDING } from "@/constants/testIds/landing";

const services = [
  {
    slug: "general",
    title: "General Dentistry",
    body: "Cleanings, fillings, gum care and check-ups — the foundation of a healthy smile.",
    Icon: HeartPulse,
  },
  {
    slug: "cosmetic",
    title: "Cosmetic Care",
    body: "Professional whitening, veneers and smile makeovers tailored to your features.",
    Icon: Sparkles,
  },
  {
    slug: "orthodontics",
    title: "Aligners & Braces",
    body: "Clear aligners and traditional orthodontics for confident, balanced smiles.",
    Icon: Smile,
  },
  {
    slug: "implants",
    title: "Implants & Crowns",
    body: "Modern tooth-replacement solutions designed to look and feel like your own.",
    Icon: ShieldCheck,
  },
  {
    slug: "kids",
    title: "Kids' Dentistry",
    body: "Gentle, friendly care that builds healthy habits from the very first visit.",
    Icon: Baby,
  },
  {
    slug: "emergency",
    title: "Pain Relief",
    body: "Same-day emergency relief — root canals, extractions and urgent fixes.",
    Icon: Wand2,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      data-testid={LANDING.services}
      className="relative bg-[#f0ebe1] pt-40 sm:pt-48 pb-24 sm:pb-32"
    >
      {/* Soft gradient mask at the top so the section fades in rather than
          appearing abruptly after the transparent 3D-scene sections above. */}
      <div className="absolute -top-1 inset-x-0 h-44 sm:h-56 bg-gradient-to-b from-[#f9f8f6] to-transparent pointer-events-none z-[1]" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="grid lg:grid-cols-12 gap-10 mb-16 items-end"
        >
          <div className="lg:col-span-7">
            <div className="eyebrow mb-5">What we do</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#2c4c3b] leading-[1.04] tracking-tight">
              Every treatment, designed
              <br />
              around <span className="italic text-[#d68c7a]">your comfort.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 text-[#5c6b61] text-base sm:text-lg leading-relaxed">
            From a quiet cleaning to a complete smile transformation, our chair
            is a place where dentistry feels less clinical — and more like care.
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.article
              key={s.slug}
              data-testid={LANDING.serviceCard(s.slug)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group relative bg-white rounded-[1.75rem] p-8 sm:p-10 border border-[#2c4c3b]/8 hover:border-[#d68c7a]/40 transition-colors shadow-[0_8px_30px_rgb(44,76,59,0.04)] hover:shadow-[0_20px_40px_rgb(44,76,59,0.08)]"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#f0ebe1] grid place-items-center text-[#2c4c3b] group-hover:bg-[#d68c7a] group-hover:text-white transition-colors">
                <s.Icon className="w-6 h-6" strokeWidth={1.4} />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl mt-7 text-[#2c4c3b] leading-tight">
                {s.title}
              </h3>
              <p className="mt-3 text-[#5c6b61] leading-relaxed text-[15px]">
                {s.body}
              </p>
              <div className="mt-8 inline-flex items-center text-sm font-semibold text-[#d68c7a] tracking-wide">
                Learn more
                <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
