import { useState } from "react";
import { FaMoon, FaSun, FaBars } from "react-icons/fa";
import "./Navbar.css";

function Navbar({ darkMode, setDarkMode }) {
  const [menu, setMenu] = useState(false);

  return (
    <header className="navbar">
      <div className="logo">TechNova</div>

      <nav className={menu ? "nav active" : "nav"}>
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="nav-actions">
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <FaBars className="menu" onClick={() => setMenu(!menu)} />
      </div>
    </header>
  );
}

export default Navbar;
