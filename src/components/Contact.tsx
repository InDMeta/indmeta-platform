import { useState } from "react";

export default function Contact() {
  const [msg, setMsg] = useState<{ text: string; err?: boolean }>({ text: "" });
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const name = (f.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (f.elements.namedItem("email") as HTMLInputElement).value.trim();
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setMsg({ text: "Add your name and a valid email to continue.", err: true });
      return;
    }
    setMsg({ text: "Request received \u2014 our team will reach out shortly." });
    f.reset();
  };
  return (
    <section id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-l reveal">
            <span className="eyebrow">013 / Contact</span>
            <h2 style={{ marginTop: 18 }}>Let's build what's next.</h2>
            <p className="muted">Tell us about your mission. We'll connect you with the right engineering team.</p>
            <div className="clist">
              <div className="crow"><b>General</b> hello@indmeta.com</div>
              <div className="crow"><b>Government</b> gov@indmeta.com</div>
              <div className="crow"><b>Partners</b> partners@indmeta.com</div>
            </div>
          </div>
          <form className="reveal d1" onSubmit={onSubmit} noValidate>
            <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" type="text" autoComplete="name" required /></div>
            <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
            <div className="field"><label htmlFor="org">Organization</label><input id="org" name="org" type="text" /></div>
            <div className="field">
              <label htmlFor="area">Area of interest</label>
              <select id="area" name="area">
                <option>Artificial Intelligence</option><option>Cybersecurity</option><option>Software Engineering</option>
                <option>Robotics &amp; Embedded</option><option>Autonomous Systems</option><option>Government &amp; Defense</option>
              </select>
            </div>
            <div className="field full"><label htmlFor="message">Message</label><textarea id="message" name="message" placeholder="What are you trying to build or secure?" /></div>
            <div className="field full"><button type="submit" className="btn btn-primary" style={{ width: "auto" }}>Request a briefing <span className="arr">\u2192</span></button></div>
            <div className="form-msg" role="status" style={{ color: msg.err ? "#ff8080" : undefined }}>{msg.text}</div>
          </form>
        </div>
      </div>
    </section>
  );
}
