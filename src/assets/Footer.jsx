function Footer() {
  return (
    <footer className="footer">

      {/* Footer main content */}
      <div className="footer-container">

        {/* Developer information */}
        <div className="footer-brand">
          <h2>
            &lt;/&gt; <span>Kishan Gupta</span>
          </h2>

          <p>
            Full Stack Developer
          </p>

          <p className="footer-description">
            Building modern, responsive and user-friendly
            web applications.
          </p>
        </div>

        {/* Quick links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#internship">Internship</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact</h3>

          <a href="mailto:kg9565629513@gmail.com">
            ✉️ kg9565629513@gmail.com
          </a>

          <a href="tel:+916393243982">
            📱 +91 6393243982
          </a>

          <p>
            📍 Uttar Pradesh, Jaunpur
          </p>
        </div>

      </div>

      {/* Social links */}
      <div className="footer-social">
        <a href="https://github.com/" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Kishan Gupta. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;