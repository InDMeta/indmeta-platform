import { useEffect, useRef, useState } from "react";
import mark from "../assets/mark.png";

const LINKS = [
  ["#solutions", "Solutions"], ["#tech", "Technologies"], ["#products", "Products"],
  ["#labs", "Labs"], ["#industries", "Industries"], ["#government", "Government"], ["#about", "Company"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`} ref={navRef}>
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label="InDMeta home">
          <img className="mark" src={mark} alt="InDMeta" />
          <span className="wm">IND<b>META</b></span>
        </a>
        <nav className={`links${open ? " open" : ""}`} id="links">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a href="#contact" className="nav-cta">Request a briefing</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
