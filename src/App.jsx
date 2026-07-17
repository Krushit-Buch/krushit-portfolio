import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CredibilityBar from "./components/CredibilityBar";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import FreelanceCTA from "./components/FreelanceCTA";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white">
      <Navbar />
      <main>
        <Hero />
        <CredibilityBar />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <FreelanceCTA />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
