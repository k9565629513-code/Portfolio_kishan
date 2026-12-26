function Resume() {
  return (
    <section className="resume" id="resume">

      {/* Resume heading */}
      <h2>
        My <span>Resume</span>
      </h2>

      {/* Resume description */}
      <p>
        Download my resume to know more about my skills,
        education, projects and internship experience.
      </p>

      {/* CV button */}
      <a
        href="/Kishan_Kumar_Gupta_cv.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="resume-btn"
      >
        📄 Download CV
      </a>

    </section>
  );
}

export default Resume;