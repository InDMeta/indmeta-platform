import { useEffect, useRef } from "react";
import NetworkCanvas from "./NetworkCanvas";

export default function Hero() {
  const clock = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = clock.current;
    if (!el) return;
    const p = (n: number) => (n < 10 ? "0" : "") + n;
    const t = () => { const d = new Date(); el.textContent = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`; };
    t();
    const id = setInterval(t, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <NetworkCanvas />
      <div className="hero-vignette" />
      <div className="hero-scan" />
      <div className="hero-hud" aria-hidden="true">
        <span className="hud-c tl" /><span className="hud-c tr" /><span className="hud-c bl" /><span className="hud-c br" />
        <div className="hud-panel"><span>SYS</span><b id="hudClock" ref={clock as any}>--:--:--</b><span>All Systems Online</span></div>
      </div>
      <div className="wrap">
        <span className="eyebrow">Advanced Technology \u00b7 Secure by Design</span>
        <h1>Engineering the Next Generation of Intelligent Systems.</h1>
        <p className="hero-capline">Artificial Intelligence. Cybersecurity. Robotics. Embedded Systems. Autonomous Technologies.</p>
        <p className="sub">We engineer secure intelligent technologies powering industry, government, public safety, infrastructure, and the future of human innovation.</p>
        <div className="cta-row">
          <a href="#tech" className="btn btn-primary">Explore Technologies <span className="arr">\u2192</span></a>
          <a href="#products" className="btn btn-ghost">View Products <span className="arr">\u2192</span></a>
        </div>
        <div className="chev-divider">
          <span />
          <svg width="16" height="9" viewBox="0 0 16 9" fill="none">
            <path d="M1 1l7 6 7-6" stroke="#4FA3F8" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span />
        </div>
      </div>
      <div className="scroll-cue"><span>Scroll</span><i /></div>
    </section>
  );
}
