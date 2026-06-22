import { motion } from "framer-motion";
import { LANDING } from "@/constants/testIds/landing";

const reviews = [
  {
    quote:
      "I was terrified of dentists for years. Dr. Vandana made it feel like a conversation, not a procedure. Painless cleaning and I actually look forward to my next check-up.",
    name: "Ananya R.",
    role: "Patient · Cleaning & whitening",
  },
  {
    quote:
      "Honest, transparent and never pushy. Got my aligners here and the whole journey felt personal. The clinic itself feels more like a quiet studio than a hospital.",
    name: "Karan M.",
    role: "Patient · Invisible aligners",
  },
  {
    quote:
      "Took my 5-year-old here for his first filling. They made him laugh through the entire thing. The kindest dental team I've met in Delhi.",
    name: "Pooja S.",
    role: "Parent · Pediatric visit",
  },
  {
    quote:
      "Beautiful work on my front crown — colour-matched perfectly. You can't tell which tooth is the new one, even up close.",
    name: "Rohit K.",
    role: "Patient · Crown & implant",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      data-testid={LANDING.testimonials}
      className="relative py-24 sm:py-32 bg-[#2c4c3b] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 left-1/3 w-[600px] h-[600px] rounded-full bg-[#d68c7a]/15 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <div className="eyebrow mb-5" style={{ color: "#f1c8b6" }}>
              Smiles we&apos;ve shaped
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#f9f8f6] leading-[1.05] tracking-tight">
              Hundreds of happy
              <br />
              <span className="italic text-[#f1c8b6]">honest reviews.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 text-[#f9f8f6]/70 leading-relaxed">
            Real words from real patients across Satya Niketan and around
            Delhi.
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-[#f9f8f6]/8 backdrop-blur-md border border-[#f9f8f6]/15 rounded-[1.5rem] p-8 sm:p-10"
            >
              <div className="text-[#f1c8b6] text-3xl font-display leading-none mb-4">
                &ldquo;
              </div>
              <blockquote className="text-[#f9f8f6] text-lg leading-relaxed font-display">
                {r.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#d68c7a] grid place-items-center text-white font-semibold">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[#f9f8f6] font-semibold text-sm">
                    {r.name}
                  </div>
                  <div className="text-[#f9f8f6]/60 text-xs">{r.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
