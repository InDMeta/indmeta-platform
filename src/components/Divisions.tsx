import { DIVISIONS, ECO_NODES } from "../data/site";

export default function Divisions() {
  return (
    <section id="ecosystem">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <span className="eyebrow">002 / Divisions</span>
            <h2 style={{ marginTop: 18 }}>Operating divisions</h2>
          </div>
          <p className="lead">Seven operating divisions, one engineering company \u2014 each a focused discipline, all built on the same foundation. Each will grow into its own platform.</p>
        </div>

        <div className="eco-wrap reveal d1">
          <svg className="eco-svg" viewBox="0 0 960 600" role="img" aria-label="InDMeta technology ecosystem">
            <defs>
              <linearGradient id="ecoLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#3D82E0" stopOpacity="0.55" />
                <stop offset="1" stopColor="#3D82E0" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="ecoHub" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#10233f" /><stop offset="1" stopColor="#0a1626" />
              </linearGradient>
            </defs>
            <g>{ECO_NODES.map((n) => (<line key={"l" + n.label} className="eco-line" x1="480" y1="300" x2={n.x} y2={n.y} />))}</g>
            <g>{ECO_NODES.map((n) => (<circle key={"d" + n.label} className="eco-dot" cx={n.x} cy={n.y} r="3.5" />))}</g>
            {ECO_NODES.map((n) => (
              <a key={n.label} href={n.href} className="eco-node">
                <rect x={n.x - 86} y={n.y - 28} width="172" height="56" rx="13" />
                <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central">{n.label}</text>
              </a>
            ))}
            <g className="eco-hub">
              <rect x="375" y="256" width="210" height="88" rx="16" />
              <text x="480" y="300" textAnchor="middle" dominantBaseline="central">
                <tspan fill="#E5E5E6">IND</tspan><tspan fill="#4FA3F8">META</tspan>
              </text>
            </g>
          </svg>
        </div>

        <div className="div-grid reveal d2">
          {DIVISIONS.map((d) => (
            <details className="div-card" key={d.k} style={{ ["--dc" as any]: d.color }}>
              <summary>
                <span className="div-k">{d.k}</span>
                <span className="div-t">{d.t}</span>
                <i className="div-x" />
              </summary>
              <div className="div-body">
                <p>{d.desc}</p>
                <div className="div-focus">{d.focus.map((f) => (<span key={f}>{f}</span>))}</div>
                <span className="div-link">Visit division \u2014 coming soon \u2192</span>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
