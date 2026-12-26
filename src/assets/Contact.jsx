function Contact() {
  return (
    <section className="contact" id="contact">

      {/* Section heading */}
      <div className="section-title">
        <p>GET IN TOUCH</p>
        <h2>
          Contact <span>Me</span>
        </h2>
        <p className="contact-subtitle">
          Have a project or opportunity? Feel free to contact me.
        </p>
      </div>

      {/* Contact information */}
      <div className="contact-container">

        {/* Name */}
        <div className="contact-card">
          <div className="contact-icon">👤</div>
          <div>
            <h3>Name</h3>
            <p>Kishan Gupta</p>
          </div>
        </div>

        {/* Mobile */}
        <div className="contact-card">
          <div className="contact-icon">📱</div>
          <div>
            <h3>Mobile</h3>
            <a href="tel:+916393243982">
              +91 6393243982
            </a>
          </div>
        </div>

        {/* Email */}
        <div className="contact-card">
          <div className="contact-icon">✉️</div>
          <div>
            <h3>Email</h3>
            <a href="mailto:kg9565629513@gmail.com">
              kg9565629513@gmail.com
            </a>
          </div>
        </div>

        {/* Location */}
        <div className="contact-card">
          <div className="contact-icon">📍</div>
          <div>
            <h3>Location</h3>
            <p>Uttar Pradesh, Jaunpur</p>
          </div>
        </div>

      </div>

      {/* Contact button */}
      <a
        href="mailto:kg9565629513@gmail.com"
        className="contact-btn"
      >
        Send Me an Email →
      </a>

    </section>
  );
}

export default Contact;