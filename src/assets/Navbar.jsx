function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <span>&lt;/&gt;</span>
        <div>
          <h2>KISHAN <b>GUPTA</b></h2>
          <p>FULL STACK DEVELOPER</p>
        </div>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#internship">Internship</a>
        <a href="#resume">Resume</a>
        <a href="#contact">Contact</a>
      </div>

      <a
        className="cv-btn"
        href="/src/assets/cv.pdf"
        target="_blank"
        rel="noreferrer"
      >
        Download CV
      </a>

    </nav>
  );
}

export default Navbar;