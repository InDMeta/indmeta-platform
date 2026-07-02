import SecHead from "./SecHead";
import { PLACEHOLDERS } from "../data/site";

export default function Products() {
  return (
    <section id="products">
      <div className="wrap">
        <SecHead idx="005 / Products" title="Platforms in production"
          lead="Operational products today, with a roadmap of programs advancing through InDMeta Labs." />
        <div className="prod">
          <article className="pcard feature reveal">
            <div className="glow" />
            <span className="ptag">Security Operations</span>
            <div>
              <h3>Sentinel</h3>
              <p>An AI-powered security operations platform that correlates threats, automates triage, and accelerates incident response across the enterprise.</p>
            </div>
            <div className="pcaps"><span>Threat Correlation</span><span>Automated Triage</span><span>Incident Response</span><span>Zero Trust</span></div>
            <span className="more">Learn more \u2192</span>
          </article>
          <article className="pcard reveal d1">
            <div className="glow" />
            <span className="ptag">Media</span>
            <div>
              <h3>VCinema</h3>
              <p>A creator technology platform built for scale, performance, and monetization.</p>
            </div>
            <div className="pcaps"><span>Streaming</span><span>Creator Tools</span><span>Monetization</span></div>
            <span className="more">Learn more \u2192</span>
          </article>
          <article className="pcard reveal d2">
            <div className="glow" />
            <span className="ptag">R&amp;D</span>
            <div>
              <h3>InDMeta Labs</h3>
              <p>Where experimental technologies are prototyped, tested, and matured into products.</p>
            </div>
            <div className="pcaps"><span>Prototyping</span><span>R&amp;D</span><span>3D Printing</span></div>
            <span className="more">Explore Labs \u2192</span>
          </article>
          <div className="placeholders reveal d1" id="placeholders">
            {PLACEHOLDERS.map((p) => (
              <div className="ph" key={p}><div className="s">In Development</div><div className="nm">Project {p}</div></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
