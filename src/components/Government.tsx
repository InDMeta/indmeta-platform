import SecHead from "./SecHead";
import { GOV_CAPS, GOV_CODES, GOV_TAGS } from "../data/site";

export default function Government() {
  return (
    <section id="government">
      <div className="wrap">
        <SecHead idx="011 / Government" title="Government Solutions"
          lead="Engineered for federal, state, and local missions \u2014 with secure platforms for critical infrastructure and public safety." />
        <div className="gov reveal d1">
          <div className="gov-top">
            <div className="gov-l">
              <span className="eyebrow">Capability Statement</span>
              <h3>Federal contracting readiness</h3>
              <p>InDMeta supports agencies with secure software, AI systems, autonomous platforms, and mission technology \u2014 from prototype to sustained operations.</p>
              <div className="gov-tags">{GOV_TAGS.map((t) => (<span key={t}>{t}</span>))}</div>
              <button className="download" type="button"
                onClick={(e) => { const b = e.currentTarget; const o = b.innerHTML; b.textContent = "Capability statement \u2014 available on request"; setTimeout(() => (b.innerHTML = o), 2600); }}>
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M8 1v9m0 0L4.5 6.5M8 10l3.5-3.5M2 13h12" stroke="#4FA3F8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Download Capability Statement (PDF)
              </button>
            </div>
            <div className="codes">
              {GOV_CODES.map((c) => (
                <div className="code" key={c[0]}>
                  <div className="k">{c[0]}</div>
                  <div className="v">{c[1].split("\n").map((line, i, a) => (<span key={i}>{line}{i < a.length - 1 ? <br /> : null}</span>))}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="gov-caps">
            {GOV_CAPS.map((g) => (<div className="gcap" key={g[0]}><h5>{g[0]}</h5><p>{g[1]}</p></div>))}
          </div>
        </div>
      </div>
    </section>
  );
}
