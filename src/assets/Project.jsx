function Projects() {
  return (
    <section className="projects" id="projects">

      {/* =====================================
          SECTION HEADER
      ===================================== */}

      <div className="section-heading">

        <span className="section-tag">
          MY PROJECTS
        </span>

        <h2>
          Projects I'm
          <span> Building</span>
        </h2>

        <p>
          Real-world projects are currently under development.
          More projects will be added soon.
        </p>

      </div>


      {/* =====================================
          PROJECTS GRID
      ===================================== */}

      <div className="projects-container">

        {/* =====================================
            PROJECT 1
        ===================================== */}

        <div className="project-card coming-soon-card">

          <div className="project-image coming-image">

            <div className="coming-icon">
              &lt;/&gt;
            </div>

            <span className="coming-badge">
              COMING SOON
            </span>

          </div>


          <div className="project-content">

            <span className="project-category">
              FULL STACK
            </span>

            <h3>
              E-Commerce Store
            </h3>

            <p>
              A modern full-stack e-commerce application
              with products, cart, authentication, orders
              and admin management.
            </p>


            <div className="project-tech">
              <span>React</span>
              <span>FastAPI</span>
              <span>Python</span>
              <span>SQL</span>
            </div>


            <div className="project-buttons">

              <button className="disabled-btn">
                Coming Soon
              </button>

            </div>

          </div>

        </div>


        {/* =====================================
            PROJECT 2
        ===================================== */}

        <div className="project-card coming-soon-card">

          <div className="project-image coming-image">

            <div className="coming-icon">
              🔐
            </div>

            <span className="coming-badge">
              COMING SOON
            </span>

          </div>


          <div className="project-content">

            <span className="project-category">
              WEB APPLICATION
            </span>

            <h3>
              Authentication System
            </h3>

            <p>
              A secure authentication project with
              login, signup, validation, API integration
              and user profile management.
            </p>


            <div className="project-tech">
              <span>React</span>
              <span>JavaScript</span>
              <span>API</span>
              <span>Python</span>
            </div>


            <div className="project-buttons">

              <button className="disabled-btn">
                Coming Soon
              </button>

            </div>

          </div>

        </div>


        {/* =====================================
            PROJECT 3
        ===================================== */}

        <div className="project-card coming-soon-card">

          <div className="project-image coming-image">

            <div className="coming-icon">
              🛒
            </div>

            <span className="coming-badge">
              COMING SOON
            </span>

          </div>


          <div className="project-content">

            <span className="project-category">
              REAL WORLD PROJECT
            </span>

            <h3>
              Kishan General Store
            </h3>

            <p>
              A complete online store concept with
              product management, customer orders,
              delivery details and admin panel.
            </p>


            <div className="project-tech">
              <span>React</span>
              <span>FastAPI</span>
              <span>SQL</span>
              <span>REST API</span>
            </div>


            <div className="project-buttons">

              <button className="disabled-btn">
                Coming Soon
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;