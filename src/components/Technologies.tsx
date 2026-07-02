import SecHead from "./SecHead";
import { TECH } from "../data/site";

export default function Technologies() {
  return (
    <section id="tech">
      <div className="wrap">
        <SecHead idx="003 / Technologies" title="Core technologies"
          lead="A connected stack \u2014 each capability reinforces the next, from data and models down to silicon and sensors." />
        <div className="tgrid" id="tgrid">
          {TECH.map((t, i) => (
            <div className={`tcard reveal d${(i % 4) + 1}`} key={t}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span><span className="dot" />
              </div>
              <span className="t">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
