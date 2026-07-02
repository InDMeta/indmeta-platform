import { useEffect, useRef, useState } from "react";

const OFF = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M17 9l4 6M21 9l-4 6" />
  </svg>
);
const ON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16 8.5a4 4 0 010 7M18.5 6a7 7 0 010 12" />
  </svg>
);

export default function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const onRef = useRef(on);
  onRef.current = on;

  const tone = (f: number, d: number, g: number) => {
    if (!onRef.current) return;
    try {
      ctx.current = ctx.current || new (window.AudioContext || (window as any).webkitAudioContext)();
      const c = ctx.current!, o = c.createOscillator(), ga = c.createGain();
      o.type = "sine"; o.frequency.value = f; ga.gain.value = g;
      o.connect(ga); ga.connect(c.destination); o.start();
      ga.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + d);
      o.stop(c.currentTime + d + 0.01);
    } catch {}
  };

  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".btn,.nav-cta,nav.links a,.div-card summary"));
    const h = () => tone(520, 0.06, 0.022);
    els.forEach((el) => el.addEventListener("click", h));
    return () => els.forEach((el) => el.removeEventListener("click", h));
  }, []);

  return (
    <button id="sound" aria-label="Toggle interface sound" data-on={on}
      onClick={() => { const v = !on; setOn(v); if (v) tone(660, 0.12, 0.04); }}>
      {on ? ON : OFF}
    </button>
  );
}
