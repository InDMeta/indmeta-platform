import lockup from "../assets/lockup.png";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <img className="foot-lock" src={lockup} alt="InDMeta \u2014 Engineering Intelligent Systems" />
            <p>Engineering intelligent systems across AI, cybersecurity, robotics, and autonomous platforms.</p>
          </div>
          <div className="fcol"><h5>Company</h5><a href="#about">About</a><a href="#why">Why InDMeta</a><a href="#careers">Careers</a><a href="#contact">Contact</a></div>
          <div className="fcol"><h5>Work</h5><a href="#solutions">Solutions</a><a href="#products">Products</a><a href="#labs">Labs</a><a href="#industries">Industries</a></div>
          <div className="fcol"><h5>Sectors</h5><a href="#government">Government</a><a href="#government">Defense</a><a href="#government">Public Safety</a><a href="#government">Infrastructure</a></div>
        </div>
        <div className="foot-base">
          <span>\u00a9 2026 InDMeta. All rights reserved.</span>
          <span>Engineering Intelligent Systems. Securing Tomorrow.</span>
        </div>
      </div>
    </footer>
  );
}
