import SecHead from "./SecHead";
import { SERVICES } from "../data/site";

export default function Solutions() {
  return (
    <section id="solutions">
      <div className="wrap">
        <SecHead idx="004 / Solutions" title="Solutions"
          lead="Full lifecycle \u2014 strategy, engineering, deployment, and security \u2014 under one accountable team." />
        <div className="svc" id="svc">
          {SERVICES.map((s, i) => (
            <article className={`scard reveal d${(i % 3) + 1}`} key={s.t}>
              <div className="ico">
                <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: s.ico }} />
              </div>
              <h3>{s.t}</h3>
              <ul>{s.items.map((x) => (<li key={x}>{x}</li>))}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
