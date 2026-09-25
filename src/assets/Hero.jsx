function Hero() {
  return (
    <section className="hero" id="home">

      {/* =========================================
          LEFT SIDE - HERO CONTENT
      ========================================= */}

      <div className="hero-content">

        {/* Small introduction badge */}
        <div className="hero-badge">
          <span>👋</span>
          <span>Hello, I'm</span>
        </div>

        {/* Main name */}
        <h1 className="hero-title">
          Kishan Kumar
          <br />
          <span>Gupta</span>
        </h1>

        {/* Job role */}
        <h2 className="hero-role">
          Full Stack <span>Developer</span>
        </h2>

        {/* Introduction */}
        <p className="hero-description">
          I build modern, responsive and user-friendly web applications
          using modern technologies. I love writing clean code, solving
          real-world problems and creating better digital experiences.
        </p>

        {/* =========================================
            BUTTONS
        ========================================= */}

        <div className="hero-buttons">

          {/* Hire Me button */}
          <a href="#contact" className="hero-btn hero-btn-primary">
            Hire Me
            <span>→</span>
          </a>

          {/* CV button */}
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="hero-btn hero-btn-secondary"
          >
            Download CV
          </a>

        </div>

        {/* =========================================
            SOCIAL LINKS
        ========================================= */}

        <div className="hero-social">

          <span className="connect-text">
            Connect with me
          </span>

          <a
            href="https://github.com/k9565629513-code"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/kishan-gupta-webdevloper"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

        </div>

      </div>


      {/* =========================================
          RIGHT SIDE - PROFILE IMAGE
      ========================================= */}

      <div className="hero-visual">

        {/* Background blue glow */}
        <div className="hero-glow"></div>

        {/* Decorative circle */}
        <div className="hero-circle"></div>

        {/* Profile image */}
        <div className="hero-photo">

          <img
            src="/kishan.png"
            alt="Kishan Kumar Gupta"
          />

        </div>


        {/* =========================================
            FLOATING CODE CARD
        ========================================= */}

        <div className="floating-code">
          &lt;/&gt;
        </div>


        {/* =========================================
            FLOATING TECHNOLOGY CARD
        ========================================= */}

        <div className="floating-tech">

          <div className="tech-icon">
            ⚡
          </div>

          <div className="tech-text">
            <small>Specialized in</small>
            <strong>Web Development</strong>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;