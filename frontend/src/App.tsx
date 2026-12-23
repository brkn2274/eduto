import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { QuickTest } from "./components/QuickTest";
import { Compare } from "./components/Compare";
import { Ask } from "./components/Ask";
import { Reasons } from "./components/Reasons";
import { Services } from "./components/Services";
import { Programs } from "./components/Programs";
import { Pricing } from "./components/Pricing";
import { Timeline } from "./components/Timeline";
import { Cities } from "./components/Cities";
import { Guide } from "./components/Guide";
import { Isee } from "./components/Isee";
import { Finder } from "./components/Finder";
import { Journey } from "./components/Journey";
import { Universities } from "./components/Universities";
import { Testimonials } from "./components/Testimonials";
import { FloatWhatsApp } from "./components/FloatWhatsApp";
import { Faq } from "./components/Faq";
import { About } from "./components/About";
import { Posts } from "./components/Posts";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { MobileBar } from "./components/MobileBar";
import { useReveal, useSpotlight } from "./hooks";

export default function App() {
  useReveal();
  useSpotlight();
  return (
    <>
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>
      <Header />
      <main id="main">
        <Hero />
        <QuickTest />
        <Reasons />
        <Services />
        <Journey />
        <Programs />
        <Finder />
        <Compare />
        <Pricing />
        <Timeline />
        <Cities />
        <Universities />
        <Guide />
        <Isee />
        <Ask />
        <Faq />
        <About />
        <Testimonials />
        <Posts />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <FloatWhatsApp />
    </>
  );
}
