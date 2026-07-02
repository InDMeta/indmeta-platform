const STEPS = ["Research","Prototype","Design","Build","Deploy","Secure","Improve"];

export default function Company() {
  return (
    <section className="mission" id="about">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <span className="eyebrow">001 / Company</span>
            <p style={{ marginTop: 22 }}>
              Every intelligent system must be <span className="hl">secure</span>.<br />
              Every secure system should be <span className="hl">intelligent</span>.
            </p>
          </div>
          <p className="lead">We engineer intelligent systems that combine artificial intelligence, cybersecurity, robotics, embedded computing, autonomous technologies, cloud infrastructure, and advanced software engineering to solve complex real-world problems.</p>
        </div>
        <div className="meta reveal d1">
          <div><h4>Vision</h4><p>To become one of the world's most trusted advanced technology companies \u2014 designing secure, intelligent systems that improve industries, strengthen public safety, and accelerate innovation.</p></div>
          <div><h4>Who we are</h4><p>We are not a consulting company. We are engineers. We research, prototype, design, build, deploy, and secure the systems we ship \u2014 and we keep improving them.</p></div>
        </div>
        <div className="practice reveal d2">
          <div className="practice-label">Our practice</div>
          <ol className="lifecycle">
            {STEPS.map((s, i) => (
              <li key={s}><span className="ls">{String(i + 1).padStart(2, "0")}</span><span className="lt">{s}</span></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
