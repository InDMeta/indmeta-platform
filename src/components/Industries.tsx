import SecHead from "./SecHead";
import { INDUSTRIES } from "../data/site";

export default function Industries() {
  return (
    <section id="industries">
      <div className="wrap">
        <SecHead idx="008 / Industries" title="Where we operate"
          lead="From regulated infrastructure to frontline public safety, we work where reliability and security are non-negotiable." />
        <div className="ind" id="ind">
          {INDUSTRIES.map((x, i) => (
            <div className={`icell reveal d${(i % 3) + 1}`} key={x[0]}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h4>{x[0]}</h4><p>{x[1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
