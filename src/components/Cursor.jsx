import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Custom cursor + jis element par mouse jaye wahan glow effect
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 180, damping: 22, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.body.classList.add("custom-cursor");

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      // .glow elements ke andar mouse ki position (spotlight ke liye)
      const g = e.target.closest?.(".glow");
      if (g) {
        const r = g.getBoundingClientRect();
        g.style.setProperty("--gx", `${e.clientX - r.left}px`);
        g.style.setProperty("--gy", `${e.clientY - r.top}px`);
      }
    };
    const over = (e) => {
      const el = e.target.closest?.("a, button, [data-cursor], input, select, textarea");
      setHover(!!el);
      setLabel(el?.closest("[data-cursor]")?.getAttribute("data-cursor") || "");
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div className="cursor-anchor" style={{ x, y }}>
        <motion.div className="cursor-dot" animate={{ scale: hover ? 0 : 1 }} />
      </motion.div>
      <motion.div className="cursor-anchor" style={{ x: rx, y: ry }}>
        <motion.div
          className="cursor-ring"
          animate={{
            width: label ? 72 : hover ? 56 : 34,
            height: label ? 72 : hover ? 56 : 34,
            backgroundColor: label ? "rgba(31,122,58,0.95)" : hover ? "rgba(31,122,58,0.18)" : "rgba(31,122,58,0)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          {label && <span>{label}</span>}
        </motion.div>
      </motion.div>
    </>
  );
}
