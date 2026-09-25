function Skill() {
  return (
    <section className="skills" id="skills">

      {/* =====================================
          SECTION HEADER
      ===================================== */}

      <div className="section-heading">

        <span className="section-tag">
          MY SKILLS
        </span>

        <h2>
          Technical
          <span> Expertise</span>
        </h2>

        <p>
          Technologies and tools I use to build modern,
          responsive and scalable web applications.
        </p>

      </div>


      {/* =====================================
          SKILLS GRID
      ===================================== */}

      <div className="skills-container">

        {/* HTML */}
        <div className="skill-card">
          <div className="skill-top">
            <div className="skill-icon">🌐</div>

            <span className="skill-level">
              90%
            </span>
          </div>

          <h3>HTML</h3>

          <p>
            Semantic and accessible web structure.
          </p>

          <div className="skill-bar">
            <span style={{ width: "90%" }}></span>
          </div>
        </div>


        {/* CSS */}
        <div className="skill-card">
          <div className="skill-top">
            <div className="skill-icon">🎨</div>

            <span className="skill-level">
              85%
            </span>
          </div>

          <h3>CSS</h3>

          <p>
            Responsive layouts and modern UI design.
          </p>

          <div className="skill-bar">
            <span style={{ width: "85%" }}></span>
          </div>
        </div>


        {/* JavaScript */}
        <div className="skill-card">
          <div className="skill-top">
            <div className="skill-icon">⚡</div>

            <span className="skill-level">
              80%
            </span>
          </div>

          <h3>JavaScript</h3>

          <p>
            Dynamic functionality and problem solving.
          </p>

          <div className="skill-bar">
            <span style={{ width: "80%" }}></span>
          </div>
        </div>


        {/* React */}
        <div className="skill-card">
          <div className="skill-top">
            <div className="skill-icon">⚛️</div>

            <span className="skill-level">
              80%
            </span>
          </div>

          <h3>React</h3>

          <p>
            Component-based modern frontend development.
          </p>

          <div className="skill-bar">
            <span style={{ width: "80%" }}></span>
          </div>
        </div>


        {/* Python */}
        <div className="skill-card">
          <div className="skill-top">
            <div className="skill-icon">🐍</div>

            <span className="skill-level">
              75%
            </span>
          </div>

          <h3>Python</h3>

          <p>
            Backend development and programming logic.
          </p>

          <div className="skill-bar">
            <span style={{ width: "75%" }}></span>
          </div>
        </div>


        {/* SQL */}
        <div className="skill-card">
          <div className="skill-top">
            <div className="skill-icon">🗄️</div>

            <span className="skill-level">
              75%
            </span>
          </div>

          <h3>SQL</h3>

          <p>
            Database queries and data management.
          </p>

          <div className="skill-bar">
            <span style={{ width: "75%" }}></span>
          </div>
        </div>


        {/* API */}
        <div className="skill-card">
          <div className="skill-top">
            <div className="skill-icon">🔗</div>

            <span className="skill-level">
              70%
            </span>
          </div>

          <h3>REST API</h3>

          <p>
            Frontend and backend communication.
          </p>

          <div className="skill-bar">
            <span style={{ width: "70%" }}></span>
          </div>
        </div>


        {/* Git */}
        <div className="skill-card">
          <div className="skill-top">
            <div className="skill-icon">🔧</div>

            <span className="skill-level">
              70%
            </span>
          </div>

          <h3>Git & GitHub</h3>

          <p>
            Version control and project collaboration.
          </p>

          <div className="skill-bar">
            <span style={{ width: "70%" }}></span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skill;