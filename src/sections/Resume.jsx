
function Resume() {
  const highlights = [
    "BCA Student at Lovely Professional University",
    "Frontend Development: HTML, CSS, JavaScript and React",
    "Practical projects: STAYNEST and HealthTrack",
    "Problem solving and C++ programming practice",
    "Git and GitHub for version control"
  ];

  return (
    <section id="resume" className="resume-section">

      <p className="section-subtitle">MY EXPERIENCE & EDUCATION</p>

      <h2 className="section-title">
        My <span>Resume</span>
      </h2>

      <div className="resume-content">

        <div className="resume-card">
          <div className="resume-icon">📄</div>

          <h3>Vishal Pratap Singh</h3>

          <p className="resume-role">
            BCA Student | Frontend Developer
          </p>

          <p className="resume-description">
            I am a passionate learner interested in frontend
            development, building responsive websites and
            improving my programming skills through practical projects.
          </p>

          <button className="resume-btn" disabled>
            <span>↓</span> Resume PDF Coming Soon
          </button>
        </div>

        <div className="resume-highlights">
          <h3>Resume Highlights</h3>

          {highlights.map((item, index) => (
            <div className="highlight-item" key={index}>
              <span>✓</span>
              <p>{item}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Resume;
