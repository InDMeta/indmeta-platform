import { useReveal } from "./hooks/useReveal";
import Splash from "./components/Splash";
import Cursor from "./components/Cursor";
import SoundToggle from "./components/SoundToggle";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import FutureBand from "./components/FutureBand";
import Company from "./components/Company";
import Divisions from "./components/Divisions";
import Technologies from "./components/Technologies";
import Solutions from "./components/Solutions";
import Products from "./components/Products";
import Programs from "./components/Programs";
import Roadmap from "./components/Roadmap";
import Industries from "./components/Industries";
import Labs from "./components/Labs";
import Philosophy from "./components/Philosophy";
import WhyInDMeta from "./components/WhyInDMeta";
import Stats from "./components/Stats";
import Government from "./components/Government";
import Careers from "./components/Careers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useReveal();
  return (
    <>
      <Splash />
      <Cursor />
      <SoundToggle />
      <Nav />
      <main>
        <Hero />
        <FutureBand />
        <Company />
        <Divisions />
        <Technologies />
        <Solutions />
        <Products />
        <Programs />
        <Roadmap />
        <Industries />
        <Labs />
        <Philosophy />
        <WhyInDMeta />
        <Stats />
        <Government />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
