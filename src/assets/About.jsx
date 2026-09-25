function About() {
  return (
    <section className="about" id="about">

      {/* =====================================
          ABOUT SECTION HEADER
      ===================================== */}

      <div className="section-heading">

        <span className="section-tag">
          ABOUT ME
        </span>

        <h2>
          Turning Ideas Into
          <span> Digital Experiences</span>
        </h2>

        <p>
          A passionate developer focused on building modern
          and scalable web applications.
        </p>

      </div>


      {/* =====================================
          ABOUT CONTENT
      ===================================== */}

      <div className="about-container">

        {/* LEFT SIDE - DEVELOPER CARD */}
        <div className="about-card">

          <div className="about-logo">
            &lt;/&gt;
          </div>

          <h3>
            Full Stack
            <span> Developer</span>
          </h3>

          <p>
            I enjoy transforming ideas into functional,
            beautiful and responsive web applications.
          </p>

          <div className="about-line"></div>

          <div className="about-mini-info">
            <div>
              <strong>Frontend</strong>
              <small>React & JavaScript</small>
            </div>

            <div>
              <strong>Backend</strong>
              <small>Python & APIs</small>
            </div>

            <div>
              <strong>Database</strong>
              <small>SQL</small>
            </div>
          </div>

        </div>


        {/* RIGHT SIDE - PERSONAL INFORMATION */}
        <div className="about-content">

          <h3>
            Hello! I'm
            <span> Kishan Kumar Gupta</span>
          </h3>

          <p>
            I am a BCA student and aspiring Full Stack Developer.
            I love creating modern websites and web applications
            that are responsive, fast and easy to use.
          </p>

          <p>
            Currently, I am improving my skills in frontend,
            backend, databases and APIs while working on real-world
            projects and internship experience.
          </p>


          {/* =====================================
              PERSONAL DETAILS
          ===================================== */}

          <div className="about-details">

            <div className="detail-item">
              <span>👨‍💻</span>
              <div>
                <small>Role</small>
                <strong>Full Stack Developer</strong>
              </div>
            </div>

            <div className="detail-item">
              <span>🎓</span>
              <div>
                <small>Education</small>
                <strong>BCA Student</strong>
              </div>
            </div>

            <div className="detail-item">
              <span>💻</span>
              <div>
                <small>Experience</small>
                <strong>Web Development Internship</strong>
              </div>
            </div>

            <div className="detail-item">
              <span>🚀</span>
              <div>
                <small>Focus</small>
                <strong>Web & Full Stack Development</strong>
              </div>
            </div>

          </div>


          {/* =====================================
              ABOUT BUTTON
          ===================================== */}

          <a href="#skills" className="about-button">
            Explore My Skills
            <span>→</span>
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;