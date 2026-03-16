import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ParticlesBackground from "./components/ParticlesBackground";
import "./app.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <ParticlesBackground />

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Hero />

      <Features />

      <About />

      <Testimonials />

      <Contact />

      <Footer />
    </div>
  );
}

export default App;
