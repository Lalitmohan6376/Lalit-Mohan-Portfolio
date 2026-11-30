import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import GithubPulse from "./components/GithubPulse";
import EngineeringJourney from "./components/EngineeringJourney";
import InteractiveTerminal from "./components/InteractiveTerminal";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />

        {/* Exactly 3 Dedicated, Portfolio-Oriented Features */}
        <GithubPulse />
        <EngineeringJourney />
        <InteractiveTerminal />

        <Contact />
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>© {new Date().getFullYear()} Lalit Mohan. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
