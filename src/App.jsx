import About from "./components/About";
import Contact from './components/Contact';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';

function App() {
  return (
    <div className="bg-darkBg text-white min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <footer className="py-10 text-center text-gray-600 text-xs tracking-[0.2em] uppercase">
        © 2026 Vipul Kumar • All Rights Reserved
      </footer>
    </div>
  );
}

export default App;