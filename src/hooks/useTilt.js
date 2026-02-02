import { useMemo, useRef } from "react";

export default function useTilt({ max = 10, scale = 1.03 } = {}) {
  const ref = useRef(null);

  const api = useMemo(() => {
    const onMove = (e) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const px = x / rect.width;
      const py = y / rect.height;

      const rotY = (px - 0.5) * max * 2;
      const rotX = -(py - 0.5) * max * 2;

      el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`;
    };

    const onLeave = () => {
      const el = ref.current;
      if (!el) return;
      el.style.transform = `perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)`;
    };

    return { onMove, onLeave };
  }, [max, scale]);

  return { ref, ...api };
}
