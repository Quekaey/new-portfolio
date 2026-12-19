import { motion, useScroll, useSpring } from "framer-motion";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Experience from "./components/Experience";
import CaseStudies from "./components/CaseStudies";
import LiveWorks from "./components/LiveWorks";
import Skills from "./components/Skills";
import Recognition from "./components/Recognition";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="noise relative min-h-screen overflow-x-clip">
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-accent to-accent-cyan"
      />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <About />
        <Experience />
        <CaseStudies />
        <LiveWorks />
        <Skills />
        <Recognition />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
