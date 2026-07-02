import { useEffect, useRef } from "react";
import { STATS } from "../data/site";

export default function Stats() {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nodes = grid.current ? Array.from(grid.current.querySelectorAll<HTMLDivElement>(".stat .v")) : [];
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const node = en.target as HTMLElement;
      const target = +(node.dataset.target || 0);
      const suf = node.dataset.suffix || "";
      const dur = 1500, t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        node.textContent = Math.round(target * e) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.5 });
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return (
    <section className="stats" id="stats" style={{ padding: 0 }}>
      <div className="statgrid" id="statgrid" ref={grid}>
        {STATS.map((s) => (
          <div className="stat" key={s[3]}>
            <div className="v" data-target={s[1]} data-suffix={s[2]}>0</div>
            <div className="l">{s[3]}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
