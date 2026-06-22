import { Phone } from "lucide-react";
import { LANDING } from "@/constants/testIds/landing";
import { whatsappLink, callLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/Header";

export default function FloatingWhatsapp() {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[60] flex flex-col items-end gap-3">
      <a
        href={callLink()}
        aria-label="Call the clinic"
        data-testid="floating-call-btn"
        className="inline-flex items-center gap-2 rounded-full bg-[#2c4c3b] hover:bg-[#1f3729] text-white pl-4 pr-5 py-3 font-semibold shadow-[0_18px_40px_rgba(44,76,59,0.30)] transition-colors btn-float"
      >
        <Phone className="w-4 h-4" strokeWidth={2.4} />
        <span className="hidden sm:inline text-sm">Call us</span>
      </a>
      <a
        data-testid={LANDING.floatingWhatsapp}
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message us on WhatsApp"
        className="wa-pulse inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fbf5a] text-white pl-4 pr-5 py-3.5 font-semibold shadow-[0_18px_40px_rgba(37,211,102,0.35)] transition-colors btn-float"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span className="hidden sm:inline text-sm">Chat with us</span>
      </a>
    </div>
  );
}
