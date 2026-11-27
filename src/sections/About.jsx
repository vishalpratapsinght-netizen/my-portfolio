
function About() {
  return (
    <section id="about" className="about-section">
      <p className="section-subtitle">GET TO KNOW ME</p>
      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      <div className="about-content">
        <div className="about-card">
          <div className="about-icon">👨‍💻</div>
          <h3>Who Am I?</h3>
          <p>
            Hi, I'm Vishal Pratap Singh, a BCA second-year student
            at Lovely Professional University. I am interested in
            frontend development and enjoy creating responsive,
            user-friendly web applications.
          </p>
          <p>
            I am continuously improving my skills through practical
            projects, coding practice and learning new technologies.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <span>Education</span>
            <h3>Bachelor of Computer Applications</h3>
            <p>Lovely Professional University</p>
          </div>

          <div className="detail-card">
            <span>Current Focus</span>
            <h3>Frontend Development</h3>
            <p>HTML, CSS, JavaScript and React</p>
          </div>

          <div className="detail-card">
            <span>My Approach</span>
            <h3>Learn by Building</h3>
            <p>Practical projects and continuous improvement</p>
          </div>

          <div className="detail-card">
            <span>Career Goal</span>
            <h3>Grow as a Developer</h3>
            <p>Build useful applications and gain industry experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
