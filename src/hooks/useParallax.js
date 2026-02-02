import { useEffect, useRef, useState } from "react";

export default function useMouseParallax(strength = 12) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handle = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      setPos({
        x: x * strength,
        y: y * strength,
      });
    };

    const reset = () => setPos({ x: 0, y: 0 });

    el.addEventListener("mousemove", handle);
    el.addEventListener("mouseleave", reset);

    return () => {
      el.removeEventListener("mousemove", handle);
      el.removeEventListener("mouseleave", reset);
    };
  }, [strength]);

  return { ref, pos };
}
