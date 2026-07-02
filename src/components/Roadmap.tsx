import SecHead from "./SecHead";
import { ROADMAP } from "../data/site";

export default function Roadmap() {
  return (
    <section id="roadmap">
      <div className="wrap">
        <SecHead idx="007 / Roadmap" title="Research roadmap"
          lead="A long-view trajectory \u2014 from today's platforms to tomorrow's intelligent infrastructure." />
        <ol className="timeline">
          {ROADMAP.map((r, i) => (
            <li className={`reveal${i ? " d" + i : ""}`} key={r.year}>
              <span className="ty">{r.year}</span>
              <div className="ti">{r.items.map((it) => (<span key={it}>{it}</span>))}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
