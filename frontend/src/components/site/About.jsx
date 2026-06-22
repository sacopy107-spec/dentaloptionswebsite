import { motion } from "framer-motion";
import { Check, Phone } from "lucide-react";
import { LANDING } from "@/constants/testIds/landing";
import { SITE, whatsappLink, callLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/Header";

const points = [
  "Pain-free, judgement-free consultations",
  "Modern sterilisation & single-use protocols",
  "Honest treatment plans — only what you truly need",
  "Family-friendly, calm clinic environment",
];

export default function About() {
  return (
    <section
      id="about"
      data-testid={LANDING.about}
      className="relative py-24 sm:py-32 bg-[#f9f8f6]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Doctor avatar card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-center gap-5 sm:gap-7 mb-10"
        >
          <div className="relative flex-none">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-white shadow-[0_12px_30px_rgb(44,76,59,0.18)] bg-[#f0ebe1]">
              <img
                src="/media/doctor.jpg"
                alt={SITE.doctor}
                className="w-full h-full object-cover"
                style={{ filter: "saturate(1.05) contrast(1.04)" }}
              />
            </div>
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#d68c7a] border-2 border-white" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-display text-2xl sm:text-3xl text-[#2c4c3b] leading-tight">
              {SITE.doctor}
            </div>
            <div className="mt-1.5 font-semibold text-sm sm:text-base text-[#1a1a1a] leading-snug">
              {SITE.credentials}
            </div>
            <div className="text-xs sm:text-sm text-[#5c6b61] mt-1.5 leading-relaxed">
              {SITE.education} · {SITE.experience} of practice
            </div>
          </div>

          {/* Quick-action chips */}
          <div className="flex flex-wrap items-center gap-3 ml-auto">
            <div className="px-4 py-2 rounded-full bg-[#f0ebe1] text-[#2c4c3b] text-xs sm:text-sm font-semibold">
              Consultation · <span className="text-[#d68c7a]">{SITE.consultationFee}</span>
            </div>
            <a
              href={callLink()}
              data-testid="about-call-btn"
              className="btn-float inline-flex items-center gap-2 rounded-full bg-[#2c4c3b] text-[#f9f8f6] px-4 py-2 text-xs sm:text-sm font-semibold"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={2.4} />
              Call · {SITE.phoneDisplay}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.12 }}
        >
          <div className="eyebrow mb-5">About the practice</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.05] text-[#2c4c3b] tracking-tight">
            A quieter kind of dentistry,
            <br />
            led by{" "}
            <span className="italic text-[#d68c7a]">a doctor who listens.</span>
          </h2>
          <p className="mt-7 text-[#5c6b61] text-base sm:text-lg leading-relaxed max-w-2xl">
            Dental Options was founded with one belief — that the right
            treatment begins with being heard. {SITE.doctor} and her team take
            time to understand your history, your worries, and your goals
            before suggesting a single thing.
          </p>

          <ul className="mt-9 grid sm:grid-cols-2 gap-x-8 gap-y-4 max-w-3xl">
            {points.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-[#2c4c3b]/90 leading-relaxed text-[15px]"
              >
                <span className="mt-1 w-6 h-6 grid place-items-center rounded-full bg-[#d68c7a]/15 text-[#d68c7a] flex-none">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              data-testid={LANDING.heroWhatsappBtn + "-about"}
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-float inline-flex items-center gap-2.5 rounded-full bg-[#d68c7a] hover:bg-[#c27a68] text-white pl-5 pr-6 py-3.5 text-sm font-semibold tracking-wide"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp Dr. Vandana
            </a>
            <a
              href={callLink()}
              data-testid="about-call-btn-large"
              className="btn-float inline-flex items-center gap-2.5 rounded-full border border-[#2c4c3b]/25 hover:border-[#2c4c3b] text-[#2c4c3b] px-6 py-3.5 text-sm font-semibold"
            >
              <Phone className="w-4 h-4" strokeWidth={2.2} />
              Call the clinic
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
