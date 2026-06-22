import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";
import { LANDING } from "@/constants/testIds/landing";
import { SITE, whatsappLink, callLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/Header";

export default function Visit() {
  const mapsQuery = encodeURIComponent(SITE.address);
  return (
    <section
      id="visit"
      data-testid={LANDING.visit}
      className="relative py-24 sm:py-32 bg-[#f0ebe1]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-12 gap-10 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 flex flex-col"
        >
          <div className="eyebrow mb-5">Visit the clinic</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#2c4c3b] leading-[1.05] tracking-tight">
            Find us in the heart of
            <br />
            <span className="italic text-[#d68c7a]">Satya Niketan.</span>
          </h2>

          <div className="mt-10 space-y-7">
            <InfoRow icon={<MapPin className="w-5 h-5" />} title="Address">
              {SITE.address}
            </InfoRow>
            <InfoRow icon={<Clock className="w-5 h-5" />} title="Open hours">
              <div className="space-y-1">
                <div>
                  <span className="font-semibold text-[#2c4c3b]">
                    {SITE.hoursLabel}
                  </span>
                </div>
                <div>Morning · {SITE.hoursMorning}</div>
                <div>Evening · {SITE.hoursEvening}</div>
                <div className="text-[#5c6b61]/80 text-sm">Sunday — Closed</div>
              </div>
            </InfoRow>
            <InfoRow icon={<Phone className="w-5 h-5" />} title="Reach out">
              WhatsApp for the quickest reply — or call us directly at{" "}
              <a href={callLink()} className="font-semibold text-[#2c4c3b] underline decoration-[#d68c7a]/50 underline-offset-2 hover:decoration-[#d68c7a]">
                {SITE.phoneDisplay}
              </a>
              .<br />
              <span className="text-[#5c6b61] text-sm">
                Consultation fee — {SITE.consultationFee}
              </span>
            </InfoRow>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              data-testid={LANDING.visitWhatsappBtn}
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-float inline-flex w-fit items-center gap-2.5 rounded-full bg-[#d68c7a] hover:bg-[#c27a68] text-white pl-5 pr-6 py-3.5 text-sm font-semibold tracking-wide"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Message {SITE.doctor.split(" ").slice(0, 2).join(" ")}
            </a>
            <a
              href={callLink()}
              data-testid="visit-call-btn"
              className="btn-float inline-flex w-fit items-center gap-2.5 rounded-full bg-[#2c4c3b] text-[#f9f8f6] pl-5 pr-6 py-3.5 text-sm font-semibold tracking-wide"
            >
              <Phone className="w-4 h-4" strokeWidth={2.4} />
              Call the clinic
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 rounded-[2rem] overflow-hidden border border-[#2c4c3b]/8 shadow-[0_20px_50px_rgb(44,76,59,0.08)] min-h-[480px] bg-white"
        >
          <iframe
            title="Dental Options clinic location"
            src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
            className="w-full h-full block"
            style={{ border: 0, minHeight: 520 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}

function InfoRow({ icon, title, children }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-2xl bg-white text-[#d68c7a] grid place-items-center border border-[#2c4c3b]/8 flex-none">
        {icon}
      </div>
      <div>
        <div className="text-xs uppercase tracking-[0.18em] text-[#5c6b61] mb-1">
          {title}
        </div>
        <div className="text-[#2c4c3b] text-base leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
