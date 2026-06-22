import { Phone } from "lucide-react";
import { LANDING } from "@/constants/testIds/landing";
import { SITE, whatsappLink, callLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/Header";

export default function Footer() {
  return (
    <footer
      data-testid={LANDING.footer}
      className="relative bg-[#f9f8f6] border-t border-[#2c4c3b]/10 pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-[#2c4c3b] text-[#f9f8f6] grid place-items-center font-display text-lg">
              D
            </span>
            <span className="font-display text-2xl text-[#2c4c3b]">
              {SITE.name}
            </span>
          </div>
          <p className="mt-5 text-[#5c6b61] max-w-md leading-relaxed">
            Gentle, honest dentistry led by {SITE.doctor} in Satya Niketan,
            New Delhi.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="eyebrow mb-4">Visit</div>
          <div className="text-[#2c4c3b] text-sm leading-relaxed">
            {SITE.address}
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="eyebrow mb-4">Hours</div>
          <div className="text-[#2c4c3b] text-sm leading-relaxed">
            <div>{SITE.hoursLabel}</div>
            <div className="text-[#5c6b61]">{SITE.hoursMorning}</div>
            <div className="text-[#5c6b61]">{SITE.hoursEvening}</div>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="eyebrow mb-4">Contact</div>
          <a
            data-testid={LANDING.footerWhatsapp}
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#2c4c3b] hover:text-[#d68c7a] text-sm font-semibold transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            WhatsApp us
          </a>
          <a
            href={callLink()}
            data-testid="footer-call-btn"
            className="mt-3 inline-flex items-center gap-2 text-[#2c4c3b] hover:text-[#d68c7a] text-sm font-semibold transition-colors"
          >
            <Phone className="w-4 h-4" strokeWidth={2.4} />
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mt-16 pt-8 border-t border-[#2c4c3b]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="text-xs text-[#5c6b61]">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </div>
        <div className="text-xs text-[#5c6b61]">
          Crafted with care for healthier smiles.
        </div>
      </div>
    </footer>
  );
}
