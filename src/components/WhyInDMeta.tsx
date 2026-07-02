import SecHead from "./SecHead";
import { WHY } from "../data/site";

export default function WhyInDMeta() {
  return (
    <section id="why">
      <div className="wrap">
        <SecHead idx="010 / Why InDMeta" title="Why organizations choose InDMeta"
          lead="A value proposition that holds up to a CIO, a CTO, and a procurement officer alike." />
        <div className="why" id="whyGrid">
          {WHY.map((x, i) => (
            <div className={`pillar reveal d${(i % 3) + 1}`} key={x[0]}>
              <span className="k">{"0" + (i + 1)}</span>
              <h4>{x[0]}</h4><p>{x[1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
