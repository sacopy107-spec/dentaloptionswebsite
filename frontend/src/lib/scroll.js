import { useEffect, useRef, useState } from "react";

// Generic scroll progress 0..1 (still used a few places)
export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = max > 0 ? window.scrollY / max : 0;
      setP(Math.max(0, Math.min(1, next)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return p;
}

export function useScrollProgressRef() {
  const p = useScrollProgress();
  const ref = useRef(0);
  ref.current = p;
  return ref;
}

export function useViewport() {
  const [v, setV] = useState({ w: 1440, h: 800 });
  useEffect(() => {
    const on = () => setV({ w: window.innerWidth, h: window.innerHeight });
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return v;
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/**
 * Drives 3D phase intensities from the ACTUAL DOM section centers,
 * not from arbitrary scroll percentages. Returns a ref containing
 * { hero, anatomy, problem, treatment, result } each in 0..1.
 *
 * Intensity is 1 when the section's center is at the viewport center
 * and falls off linearly to 0 over `falloffPx`.
 */
const SECTION_IDS = ["hero", "anatomy", "problem", "treatment", "result"];

export function usePhaseIntensitiesRef() {
  const ref = useRef({
    hero: 1, anatomy: 0, problem: 0, treatment: 0, result: 0,
  });

  useEffect(() => {
    const update = () => {
      const vh = window.innerHeight;
      const viewportCenter = window.scrollY + vh / 2;
      const out = {};
      // Use viewport height as falloff window — gives a smooth
      // overlap between adjacent sections.
      const falloff = vh * 0.7;
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) { out[id] = 0; return; }
        const rect = el.getBoundingClientRect();
        const top = window.scrollY + rect.top;
        const center = top + rect.height / 2;
        const dist = Math.abs(viewportCenter - center);
        const i = Math.max(0, 1 - dist / falloff);
        // ease for smoother transitions
        out[id] = i * i * (3 - 2 * i);
      });
      ref.current = out;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // re-run after content settles (images, fonts)
    const t1 = setTimeout(update, 600);
    const t2 = setTimeout(update, 2000);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      clearTimeout(t1); clearTimeout(t2);
    };
  }, []);

  return ref;
}
