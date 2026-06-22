import { motion } from "framer-motion";
import { LANDING } from "@/constants/testIds/landing";

/**
 * Anatomy section — corresponds to the 3D "anatomy" scroll phase
 * (exploded view with labels). Background is transparent so the
 * fixed-position 3D canvas remains fully visible.
 */
export default function Anatomy() {
  return (
    <section
      id="anatomy"
      data-testid="anatomy-section"
      className="relative min-h-[120vh] flex items-center"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-10 w-full py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-30%" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 lg:col-start-1"
        >
          <div className="eyebrow mb-5">Anatomy of a smile</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#2c4c3b] leading-[1.05] tracking-tight">
            Four cusps. Three roots.
            <br />
            <span className="italic text-[#d68c7a]">One living tooth.</span>
          </h2>
          <p className="mt-7 text-[#5c6b61] text-base sm:text-lg leading-relaxed max-w-md">
            A real upper molar is a small architectural marvel — a glassy
            enamel shell wrapped around warm dentin, with a living pulp at
            its core and three roots anchoring it to bone. Understanding
            this is the first step in caring for it.
          </p>

          <ul className="mt-9 space-y-4 text-[#2c4c3b]">
            <Layer index="01" name="Enamel" desc="The hardest tissue in your body — protects everything inside." />
            <Layer index="02" name="Dentin" desc="A warm, fibrous layer that gives the tooth its colour." />
            <Layer index="03" name="Pulp" desc="Nerves and blood vessels — what makes a tooth alive." />
            <Layer index="04" name="Roots" desc="Three anchors of an upper molar that hold it in the jaw." />
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function Layer({ index, name, desc }) {
  return (
    <li className="flex items-start gap-4">
      <span className="font-display text-[#d68c7a] text-lg pt-1 w-9">{index}</span>
      <div>
        <div className="font-display text-xl text-[#2c4c3b]">{name}</div>
        <div className="text-sm text-[#5c6b61] leading-relaxed">{desc}</div>
      </div>
    </li>
  );
}
