import { motion } from "framer-motion";
import { LANDING } from "@/constants/testIds/landing";

const cases = [
  {
    src: "/media/ba1.webp",
    title: "Gap closure & alignment",
    desc: "A chipped, uneven front line restored with conservative bonding and reshaping.",
  },
  {
    src: "/media/ba2.webp",
    title: "Stain removal & cleaning",
    desc: "Years of tartar and staining lifted in a single careful deep-clean session.",
  },
  {
    src: "/media/ba3.webp",
    title: "Whitening transformation",
    desc: "A multi-shade whitening protocol — brighter, but still naturally yours.",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="relative py-24 sm:py-32 bg-[#f0ebe1]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
          <div className="lg:col-span-7">
            <div className="eyebrow mb-5">Before &amp; after</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#2c4c3b] leading-[1.04] tracking-tight">
              Real smiles,
              <br />
              <span className="italic text-[#d68c7a]">real transformations.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 text-[#5c6b61] text-base sm:text-lg leading-relaxed">
            Each result is the outcome of a careful plan, gentle execution, and
            many small details — no filters, no retouching.
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {cases.map((c, i) => (
            <motion.figure
              key={c.title}
              data-testid={`gallery-card-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group bg-white rounded-[1.5rem] overflow-hidden border border-[#2c4c3b]/8 shadow-[0_8px_30px_rgb(44,76,59,0.05)] hover:shadow-[0_20px_40px_rgb(44,76,59,0.10)] transition-shadow"
            >
              <div className="aspect-[4/5] overflow-hidden bg-[#f9f8f6]">
                <img
                  src={c.src}
                  alt={c.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="p-6 sm:p-7">
                <div className="eyebrow mb-2 text-[10px]">Before · After</div>
                <div className="font-display text-xl sm:text-2xl text-[#2c4c3b] leading-tight">
                  {c.title}
                </div>
                <p className="mt-2 text-sm text-[#5c6b61] leading-relaxed">
                  {c.desc}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
