import { PROGRAMS } from "../data/site";

export default function Programs() {
  return (
    <section id="programs">
      <div className="wrap">
        <div className="sec-head reveal">
          <div><span className="eyebrow">006 / Programs</span><h2 style={{ marginTop: 18 }}>What we're building</h2></div>
          <p className="lead">Active programs in development and deployment across the InDMeta stack.</p>
        </div>
      </div>
      <div className="prog-scroll reveal d1" id="progScroll">
        {PROGRAMS.map((p) => (
          <article className="prog-card" key={p.nm}>
            <div className="prog-top">
              <span className="prog-type">{p.ty}</span>
              <span className={`prog-status ${p.sc}`}>{p.status}</span>
            </div>
            <h3>{p.nm}</h3>
            <p>{p.de}</p>
            <div className="prog-line" />
          </article>
        ))}
      </div>
    </section>
  );
}
