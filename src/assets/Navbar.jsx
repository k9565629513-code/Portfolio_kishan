import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <a className="logo" href="#home" onClick={closeMenu} aria-label="Kishan Gupta home">
        <span>&lt;/&gt;</span>
        <div>
          <h2>KISHAN <b>GUPTA</b></h2>
          <p>FULL STACK DEVELOPER</p>
        </div>
      </a>

      <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#internship" onClick={closeMenu}>Internship</a>
        <a href="#resume" onClick={closeMenu}>Resume</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>

      <div className="navbar-actions">
        <a className="cv-btn" href="/src/assets/cv.pdf" target="_blank" rel="noreferrer">
          Download CV
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
