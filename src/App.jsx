import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Portfolio from "./components/Portfolio";
import TargetRoles from "./components/TargetRoles";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Portfolio />
        <TargetRoles />
        <Contact />
      </main>
    </div>
  );
}
