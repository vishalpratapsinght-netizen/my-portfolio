
function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section">

      <p className="section-subtitle">LET'S CONNECT</p>

      <h2 className="section-title">
        Contact <span>Me</span>
      </h2>

      <p className="contact-description">
        Have a project idea or an opportunity? Feel free to
        get in touch. I'd be happy to connect with you.
      </p>

      <div className="contact-content">

        <div className="contact-info">

          <div className="contact-card">
            <span>✉️</span>
            <div>
              <h3>Email</h3>
              <p>YOUR_EMAIL@gmail.com</p>
            </div>
          </div>

          <div className="contact-card">
            <span>💻</span>
            <div>
              <h3>GitHub</h3>
              <a
                href="https://github.com/vishalpratapsinght-netizen"
                target="_blank"
                rel="noreferrer"
              >
                View My GitHub Profile
              </a>
            </div>
          </div>

          <div className="contact-card">
            <span>📍</span>
            <div>
              <h3>Location Preference</h3>
              <p>Delhi NCR</p>
            </div>
          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <h3>Send Me a Message</h3>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            placeholder="Write your message..."
            rows="5"
            required
          ></textarea>

          <button type="submit" className="primary-btn">
            Send Message →
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;
