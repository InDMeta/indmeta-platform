import { LABS } from "../data/site";

export default function Labs() {
  return (
    <section id="labs">
      <div className="wrap">
        <div className="sec-head labs-head reveal">
          <div>
            <span className="eyebrow">009 / Labs</span>
            <h2 style={{ marginTop: 18 }}>InDMeta Labs</h2>
          </div>
          <p className="lead">Researching tomorrow's intelligent systems \u2014 prototypes, builds, and experiments, shared as we make them.</p>
        </div>
        <div className="labs-stages reveal d1"><span>Research</span><span>Prototype</span><span>Build</span><span>Deploy</span></div>
        <div className="labgrid" id="labsGrid">
          {LABS.map((x, i) => (
            <div className={`lab reveal d${(i % 3) + 1}`} key={x[0]}>
              <span className={`status ${x[2] === "Deployed" ? "deployed" : ""}`}><i /> {x[2]}</span>
              <h4>{x[0]}</h4><p>{x[1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
