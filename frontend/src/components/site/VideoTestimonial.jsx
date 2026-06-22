import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function VideoTestimonial() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section
      id="video-testimonial"
      data-testid="video-testimonial-section"
      className="relative py-24 sm:py-32 bg-[#2c4c3b] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 right-1/4 w-[600px] h-[600px] rounded-full bg-[#d68c7a]/15 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative grid lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5"
        >
          <div className="eyebrow mb-5" style={{ color: "#f1c8b6" }}>
            In their own words
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#f9f8f6] leading-[1.05] tracking-tight">
            A patient story,
            <br />
            <span className="italic text-[#f1c8b6]">unscripted.</span>
          </h2>
          <p className="mt-7 text-[#f9f8f6]/75 leading-relaxed text-base sm:text-lg max-w-md">
            We don&apos;t write our testimonials. Hear directly from someone
            who walked into the clinic and walked out with a story worth
            sharing.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-7"
        >
          <div className="relative rounded-[1.5rem] overflow-hidden bg-black border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <video
              ref={videoRef}
              src="/media/testimonial.mp4"
              data-testid="video-testimonial-player"
              className="w-full aspect-video object-cover"
              playsInline
              muted={muted}
              onClick={toggle}
              onEnded={() => setPlaying(false)}
            />

            {/* Overlay controls */}
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-5">
              {/* play button center */}
              {!playing && (
                <button
                  onClick={toggle}
                  data-testid="video-play-btn"
                  aria-label="Play testimonial video"
                  className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-[#d68c7a] hover:bg-[#c27a68] text-white grid place-items-center pointer-events-auto transition-transform hover:scale-105 shadow-[0_20px_50px_rgba(214,140,122,0.45)]"
                >
                  <Play className="w-7 h-7 ml-1" fill="currentColor" />
                </button>
              )}
              <div className="flex justify-between items-end mt-auto pointer-events-auto">
                <button
                  onClick={toggle}
                  className="inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur text-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-black/70 transition-colors"
                  aria-label={playing ? "Pause video" : "Play video"}
                  data-testid="video-control-toggle"
                >
                  {playing ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5" fill="currentColor" />
                  )}
                  {playing ? "Pause" : "Play"}
                </button>
                <button
                  onClick={toggleMute}
                  className="inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur text-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-black/70 transition-colors"
                  aria-label={muted ? "Unmute" : "Mute"}
                  data-testid="video-control-mute"
                >
                  {muted ? (
                    <VolumeX className="w-3.5 h-3.5" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  {muted ? "Unmute" : "Mute"}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
