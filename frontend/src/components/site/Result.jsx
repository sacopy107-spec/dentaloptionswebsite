import { motion } from "framer-motion";
import { whatsappLink, SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/Header";

/**
 * Result section — final cinematic reveal. The 3D tooth performs a
 * slow orbit under bright premium lighting. Background is mostly
 * transparent so the canvas takes the stage.
 */
export default function Result() {
  return (
    <section
      id="result"
      data-testid="result-section"
      className="relative min-h-[110vh] flex items-center"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-10 w-full py-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-20%" }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-5 lg:col-start-1"
        >
          <div className="eyebrow mb-5">The result</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#2c4c3b] leading-[1.05] tracking-tight">
            A smile that
            <br />
            <span className="italic text-[#d68c7a]">
              looks lived&#8209;in
            </span>
            <br />
            and loved.
          </h2>
          <p className="mt-7 text-[#5c6b61] text-base sm:text-lg leading-relaxed max-w-md">
            Healthy enamel, calm gums, and a smile that quietly does the
            work it&apos;s meant to. That&apos;s the only kind of result we
            care about — yours.
          </p>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-float mt-10 inline-flex items-center gap-2.5 rounded-full bg-[#2c4c3b] text-[#f9f8f6] pl-5 pr-6 py-3.5 text-sm font-semibold tracking-wide"
            data-testid="result-whatsapp-btn"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Start your story with {SITE.doctor.split(" ").slice(0, 2).join(" ")}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
