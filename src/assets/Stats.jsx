function Stats() {
  return (
    <section className="stats" id="stats">

      {/* =====================================
          STATS CONTAINER
      ===================================== */}

      <div className="stats-container">

        {/* Experience */}
        <div className="stat-card">
          <div className="stat-number">01+</div>
          <div className="stat-title">Internship</div>
          <p>Web Development Experience</p>
        </div>

        {/* Projects */}
        <div className="stat-card">
          <div className="stat-number">05+</div>
          <div className="stat-title">Projects</div>
          <p>Web & Full Stack Projects</p>
        </div>

        {/* Technologies */}
        <div className="stat-card">
          <div className="stat-number">08+</div>
          <div className="stat-title">Technologies</div>
          <p>Modern Development Tools</p>
        </div>

        {/* Learning */}
        <div className="stat-card">
          <div className="stat-number">100%</div>
          <div className="stat-title">Passion</div>
          <p>Continuous Learning</p>
        </div>

      </div>

    </section>
  );
}

export default Stats;