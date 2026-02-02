import { useEffect, useRef, useState } from "react";

export default function useMouseParallax(strength = 18) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;

      const dx = (e.clientX - cx) / (r.width / 2);
      const dy = (e.clientY - cy) / (r.height / 2);

      const x = Math.max(-1, Math.min(1, dx)) * strength;
      const y = Math.max(-1, Math.min(1, dy)) * strength;

      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setPos({ x, y }));
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", () => setPos({ x: 0, y: 0 }));

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("mousemove", onMove);
    };
  }, [strength]);

  return { ref, pos };
}
