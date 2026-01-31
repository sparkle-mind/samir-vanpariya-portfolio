import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Tools from "./components/Tools";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden text-white bg-black">
      {/* Dynamic Background Noise/Gradient */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-blue-900/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-[500px] bg-gradient-to-t from-purple-900/10 to-transparent"></div>
      </div>

      <Navbar />
      <Hero />
      <About />
      <Journey />
      <Skills />
      <Tools />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
