import { useEffect, useState } from "react";
import { LANDING } from "@/constants/testIds/landing";
import { SITE, whatsappLink } from "@/lib/site";

const links = [
  { id: "services", label: "Services", testId: LANDING.navLinkServices },
  { id: "about", label: "About", testId: LANDING.navLinkAbout },
  { id: "testimonials", label: "Smiles", testId: LANDING.navLinkTestimonials },
  { id: "visit", label: "Visit", testId: LANDING.navLinkVisit },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#f9f8f6]/75 backdrop-blur-xl border-b border-[#2c4c3b]/8"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between">
        <button
          data-testid={LANDING.navLogo}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group"
        >
          <span className="w-9 h-9 rounded-full bg-[#2c4c3b] text-[#f9f8f6] grid place-items-center font-display text-lg leading-none">
            D
          </span>
          <span className="font-display text-xl text-[#2c4c3b] tracking-tight">
            {SITE.name}
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={l.testId}
              onClick={() => scrollTo(l.id)}
              className="text-sm font-medium text-[#2c4c3b]/80 hover:text-[#d68c7a] transition-colors relative"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <a
          data-testid={LANDING.navWhatsappBtn}
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-float inline-flex items-center gap-2 rounded-full bg-[#2c4c3b] text-[#f9f8f6] px-5 py-2.5 text-sm font-semibold"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span className="hidden sm:inline">Message Us</span>
          <span className="sm:hidden">Chat</span>
        </a>
      </div>
    </header>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.97 0 2.456-.5 2.456-1.748 0-.116-.014-.244-.014-.342 0-.115-.085-.243-.243-.328-.514-.27-1.96-.93-2.247-.93zM16.5 4.5c-6.075 0-11 4.925-11 11 0 1.94.504 3.84 1.464 5.51L5.18 26.5l5.66-1.732A11.05 11.05 0 0 0 16.5 26.5c6.075 0 11-4.925 11-11s-4.925-11-11-11zm0 20.196c-1.69 0-3.342-.45-4.787-1.298l-.342-.2-3.36 1.027.998-3.272-.215-.342A8.7 8.7 0 0 1 7.45 15.5c0-4.99 4.06-9.05 9.05-9.05s9.05 4.06 9.05 9.05-4.06 9.196-9.05 9.196z" />
    </svg>
  );
}
