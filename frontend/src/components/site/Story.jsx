import { motion } from "framer-motion";

/**
 * Story section — runs through the "Problem" and "Treatment" phases.
 * Visually a vertical narrative the user reads while the 3D tooth
 * develops plaque/cracks (problem) then heals with particles (treatment).
 *
 * Background is intentionally transparent so the canvas shines through.
 */
export default function Story() {
  return (
    <section
      id="story"
      data-testid="story-section"
      className="relative"
    >
      {/* PROBLEM */}
      <div id="problem" className="min-h-[110vh] flex items-center">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-10 w-full py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-30%" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 lg:col-start-8 text-right"
          >
            <div className="eyebrow mb-5" style={{ color: "#9a3a2a" }}>
              The problem
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#2c4c3b] leading-[1.05] tracking-tight">
              Plaque, stains
              <br />
              <span className="italic text-[#9a3a2a]">
                and the small cracks
              </span>
              <br />
              that quietly grow.
            </h2>
            <p className="mt-7 text-[#5c6b61] text-base sm:text-lg leading-relaxed ml-auto max-w-md">
              Most dental issues don&apos;t arrive overnight. They build —
              years of plaque, micro-cracks under pressure, the slow change in
              colour you only notice when you look up close. Caught early,
              almost all of it is reversible.
            </p>
          </motion.div>
        </div>
      </div>

      {/* TREATMENT */}
      <div id="treatment" className="min-h-[110vh] flex items-center">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-10 w-full py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-30%" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 lg:col-start-1"
          >
            <div className="eyebrow mb-5">The treatment</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#2c4c3b] leading-[1.05] tracking-tight">
              Cleaned. Sealed.
              <br />
              <span className="italic text-[#d68c7a]">
                Restored to life.
              </span>
            </h2>
            <p className="mt-7 text-[#5c6b61] text-base sm:text-lg leading-relaxed max-w-md">
              A focused cleaning lifts the plaque. Fine bonding seals
              hairline cracks. Targeted whitening and polishing bring back
              the natural lustre. No drama, no rush — just careful,
              evidence-based dentistry done well.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
