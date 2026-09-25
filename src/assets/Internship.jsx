function Internship() {
  return (
    <section className="internship" id="internship">

      {/* ================= SECTION HEADER ================= */}

      <div className="section-heading">
        <span className="section-tag">EXPERIENCE</span>

        <h2>
          My <span>Internship</span>
        </h2>

        <p>
          Practical experience and learning through web development.
        </p>
      </div>


      {/* ================= INTERNSHIP CARD ================= */}

      <div className="internship-card">

        {/* LEFT SIDE */}

        <div className="internship-left">

          <div className="company-logo">
            &lt;/&gt;
          </div>

          <div className="company-info">

            <span className="internship-status">
              WEB DEVELOPMENT INTERNSHIP
            </span>

            
            <h3>

            <div className="internship-logo">
              <img src="/easy.png" alt="" />
             </div>
             <br /><br />  
             <a
             href="https://share.google/c2do51MLliYn6WHHn"
            target="_blank"
             rel="noopener noreferrer"
             >
                  Easy Coder ↗
             </a>
             
<br /><br />
             

             
            </h3>
            
            
            

            <p className="company-name">
              TechnoBrean
            </p>

            <p className="internship-role">
              Web Development Intern
            </p>

          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="internship-right">

          {/* Duration */}

          <div className="internship-date">
            <span>May 2026</span>

            <b>—</b>

            <span>October 2026</span>
          </div>


          {/* Description */}

          <p className="internship-description">
            Currently working as a Web Development Intern at
            Easy Coder. Developing practical skills through
            web development tasks, projects and real-world
            development practices.
          </p>


          {/* Technologies */}

          <div className="internship-tech">

            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Python</span>
            <span>SQL</span>
            <span>API</span>

          </div>


          {/* What I Learned */}

          <h4>What I’m Learning</h4>

          <div className="internship-learning">

            <div>
              <span>✓</span>
              <p>Responsive Web Design</p>
            </div>

            <div>
              <span>✓</span>
              <p>React Development</p>
            </div>

            <div>
              <span>✓</span>
              <p>Backend & API Basics</p>
            </div>

            <div>
              <span>✓</span>
              <p>Database & SQL</p>
            </div>

          </div>

        </div>

      </div>


      {/* ================= BOTTOM INFO ================= */}

      <div className="internship-footer">

        <p>
          <span>Currently learning</span> and building
          real-world web development projects.
        </p>

        <a href="#projects">
          View Projects →
        </a>

      </div>

    </section>
  );
}

export default Internship;