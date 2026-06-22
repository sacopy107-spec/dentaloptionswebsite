import { motion } from "framer-motion";
import { LANDING } from "@/constants/testIds/landing";
import { SITE, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/Header";

/**
 * Hero — first scroll phase. The 3D scene is in extreme close-up of
 * an enamel surface. Layout keeps a clear left column for typography
 * so the cusp surface fills the right side of the viewport.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      data-testid={LANDING.hero}
      className="relative min-h-[100svh] flex items-center pt-28 pb-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-10 items-center w-full">
        <div className="lg:col-span-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="eyebrow mb-6"
          >
            Established practice · New Delhi
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18 }}
            className="font-display text-[2.6rem] sm:text-5xl lg:text-[5.2rem] leading-[1.02] tracking-tight text-[#2c4c3b]"
          >
            Look closer at
            <br />
            <span className="italic text-[#d68c7a]">your smile.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="mt-7 max-w-md text-[#5c6b61] text-base sm:text-lg leading-relaxed"
          >
            {SITE.tagline} Led by {SITE.doctor} — every visit begins with
            understanding the smallest details.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              data-testid={LANDING.heroWhatsappBtn}
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-float inline-flex items-center gap-2.5 rounded-full bg-[#d68c7a] hover:bg-[#c27a68] text-white pl-5 pr-6 py-3.5 text-sm font-semibold tracking-wide"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Book on WhatsApp
            </a>
            <button
              data-testid={LANDING.heroBookBtn}
              onClick={() =>
                document
                  .getElementById("anatomy")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-float inline-flex items-center gap-2 rounded-full border border-[#2c4c3b]/25 hover:border-[#2c4c3b] text-[#2c4c3b] px-6 py-3.5 text-sm font-semibold"
            >
              Begin the story
              <span aria-hidden>↓</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 grid grid-cols-3 max-w-md gap-6 text-[#2c4c3b]"
          >
            <Stat number="25+" label="Years of care" />
            <Stat number="4.9★" label="Patient rating" />
            <Stat number="Mon–Sat" label="Open" />
          </motion.div>
        </div>

        <div className="hidden lg:block lg:col-span-6 h-[600px] relative pointer-events-none">
          <div className="absolute bottom-5 right-2 text-[#2c4c3b]/55 text-[10px] font-semibold tracking-[0.32em] uppercase">
            Scroll to explore →
          </div>
        </div>
      </div>

      {/* Scroll indicator at very bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[#2c4c3b] text-[10px] font-semibold tracking-[0.32em] uppercase flex flex-col items-center gap-2"
      >
        <span>Scroll</span>
        <span className="block w-px h-7 bg-[#2c4c3b]/40 animate-pulse" />
      </motion.div>
    </section>
  );
}

function Stat({ number, label }) {
  return (
    <div>
      <div className="font-display text-3xl leading-none">{number}</div>
      <div className="mt-2 text-xs uppercase tracking-[0.18em] text-[#5c6b61]">
        {label}
      </div>
    </div>
  );
}
