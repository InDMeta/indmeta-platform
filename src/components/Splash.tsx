import { useEffect, useRef } from "react";
import mark from "../assets/mark.png";
import { SPLASH_CHECKS } from "../data/site";

export default function Splash() {
  const root = useRef<HTMLDivElement>(null);
  const net = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLElement>(null);
  const pct = useRef<HTMLDivElement>(null);
  const checksRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sp = root.current;
    if (!sp) return;
    document.body.classList.add("no-scroll");
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      sp.classList.add("hide");
      document.body.classList.remove("no-scroll");
      setTimeout(() => sp.parentNode && sp.remove(), 800);
    };
    const checkEls = checksRef.current
      ? Array.from(checksRef.current.querySelectorAll<HTMLLIElement>("li"))
      : [];
    if (reduce) {
      if (bar.current) bar.current.style.width = "100%";
      if (pct.current) pct.current.textContent = "100%";
      checkEls.forEach((li) => li.classList.add("on"));
      setTimeout(reveal, 650);
      return;
    }
    // particle field
    let raf = 0;
    const c = net.current;
    if (c) {
      const x = c.getContext("2d")!;
      let W = 0, H = 0;
      const d = Math.min(devicePixelRatio || 1, 2);
      const sz = () => { W = c.width = innerWidth * d; H = c.height = innerHeight * d; x.setTransform(d, 0, 0, d, 0, 0); };
      sz();
      const n = Math.min(60, Math.floor(innerWidth / 26));
      const N = Array.from({ length: n }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18 }));
      const fr = () => {
        const w = innerWidth, hh = innerHeight;
        x.clearRect(0, 0, W, H);
        for (const p of N) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > hh) p.vy *= -1; }
        for (let i = 0; i < N.length; i++) {
          for (let j = i + 1; j < N.length; j++) {
            const a = N[i], b = N[j], di = Math.hypot(a.x - b.x, a.y - b.y);
            if (di < 150) { x.strokeStyle = "rgba(95,150,235," + (1 - di / 150) * 0.32 + ")"; x.lineWidth = 0.5; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
          }
          x.beginPath(); x.arc(N[i].x, N[i].y, 1.3, 0, 7); x.fillStyle = "rgba(150,175,215,.5)"; x.fill();
        }
        raf = requestAnimationFrame(fr);
      };
      fr();
    }
    let p = 0;
    const bt = setInterval(() => {
      p += Math.random() * 5 + 2.4;
      if (p >= 100) { p = 100; clearInterval(bt); }
      const pr = Math.round(p);
      if (bar.current) bar.current.style.width = p + "%";
      if (pct.current) pct.current.textContent = pr + "%";
      checkEls.forEach((li) => { if (pr >= +(li.getAttribute("data-at") || 0)) li.classList.add("on"); });
    }, 90);
    const t1 = setTimeout(reveal, 2700);
    const back = setTimeout(reveal, 5200);
    const onClick = () => { clearTimeout(back); reveal(); };
    sp.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf); clearInterval(bt); clearTimeout(t1); clearTimeout(back);
      sp.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div id="splash" ref={root}>
      <canvas id="splashNet" ref={net} />
      <div className="splash-inner">
        <img id="splashLogo" className="splash-logo" src={mark} alt="InDMeta" />
        <div className="splash-tag">Engineering Intelligent Systems.</div>
        <div className="splash-status" id="splashStatus">Initializing Intelligent Systems\u2026</div>
        <div className="splash-bar"><i ref={bar as any} /></div>
        <div className="splash-pct" id="splashPct" ref={pct}>0%</div>
        <ul className="splash-checks" id="splashChecks" ref={checksRef}>
          {SPLASH_CHECKS.map((c) => (
            <li key={c.label} data-at={c.at}>{c.label}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
