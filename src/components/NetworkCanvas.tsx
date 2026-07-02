import { useEffect, useRef } from "react";

export default function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = ref.current;
    if (!c) return;
    const x = c.getContext("2d");
    if (!x) return;
    let w = 0, h = 0, raf = 0;
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const mouse = { x: -9999, y: -9999 };
    let parX = 0, parY = 0;
    const COUNT = () => Math.min(72, Math.floor(innerWidth / 22));
    function size() {
      const d = Math.min(devicePixelRatio || 1, 2);
      w = c!.width = innerWidth * d;
      h = c!.height = c!.offsetHeight * d;
      x!.setTransform(d, 0, 0, d, 0, 0);
    }
    function init() {
      c!.style.height = Math.max(innerHeight, 560) + "px";
      size();
      const W = innerWidth, H = c!.offsetHeight, n = COUNT();
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
      }));
    }
    function frame() {
      const W = innerWidth, H = c!.offsetHeight;
      x!.clearRect(0, 0, w, h);
      parX += ((mouse.x - W / 2) * 0.012 - parX) * 0.05;
      parY += ((mouse.y - H / 2) * 0.012 - parY) * 0.05;
      for (const p of nodes) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i], ax = a.x + parX, ay = a.y + parY;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, dist = Math.hypot(dx, dy);
          if (dist < 150) {
            x!.strokeStyle = "rgba(80,140,225," + (1 - dist / 150) * 0.4 + ")";
            x!.lineWidth = 0.6;
            x!.beginPath(); x!.moveTo(ax, ay); x!.lineTo(b.x + parX, b.y + parY); x!.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        const near = md < 170;
        x!.beginPath(); x!.arc(ax, ay, near ? 2.4 : 1.5, 0, 7);
        x!.fillStyle = near ? "rgba(120,180,255,.95)" : "rgba(150,170,200,.55)"; x!.fill();
        if (near) {
          const o = (1 - md / 170) * 0.5;
          x!.strokeStyle = "rgba(80,140,225," + o + ")"; x!.lineWidth = 0.7;
          x!.beginPath(); x!.moveTo(ax, ay); x!.lineTo(mouse.x, mouse.y); x!.stroke();
        }
      }
      raf = requestAnimationFrame(frame);
    }
    const onMove = (e: MouseEvent) => {
      const r = c!.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    addEventListener("mousemove", onMove);
    addEventListener("mouseleave", onLeave);
    let to: number;
    const onResize = () => {
      clearTimeout(to);
      to = window.setTimeout(() => { cancelAnimationFrame(raf); init(); if (!reduce) frame(); }, 180);
    };
    addEventListener("resize", onResize);
    init();
    if (reduce) { frame(); cancelAnimationFrame(raf); } else frame();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("mousemove", onMove);
      removeEventListener("mouseleave", onLeave);
      removeEventListener("resize", onResize);
    };
  }, []);
  return <canvas id="net" ref={ref} />;
}
