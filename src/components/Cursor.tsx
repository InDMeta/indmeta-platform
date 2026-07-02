import { useEffect, useRef } from "react";

export default function Cursor() {
  const cur = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(pointer: coarse)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = cur.current, d = dot.current;
    if (!c || !d) return;
    document.body.classList.add("cursor-on");
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    let mag: Element | null = null;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      d.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    };
    addEventListener("mousemove", onMove);
    const sel = ".btn,.nav-cta,.tcard,.scard,.pcard,.lab,.icell,.prog-card,.div-card summary,nav.links a,#sound,.gcap,.stat";
    const enter = (el: Element) => () => { mag = el; c.classList.add("mag"); };
    const leave = () => { mag = null; c.classList.remove("mag"); };
    const mags = Array.from(document.querySelectorAll(sel));
    const handlers: Array<[Element, () => void]> = [];
    mags.forEach((el) => {
      const en = enter(el);
      el.addEventListener("mouseenter", en);
      el.addEventListener("mouseleave", leave);
      handlers.push([el, en]);
    });
    let raf = 0;
    const loop = () => {
      let tx = mx, ty = my;
      if (mag) { const r = (mag as HTMLElement).getBoundingClientRect(); tx = r.left + r.width / 2; ty = r.top + r.height / 2; }
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
      c.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("mousemove", onMove);
      handlers.forEach(([el, en]) => { el.removeEventListener("mouseenter", en); el.removeEventListener("mouseleave", leave); });
      document.body.classList.remove("cursor-on");
    };
  }, []);
  return (<><div id="cur" ref={cur} /><div id="curDot" ref={dot} /></>);
}
