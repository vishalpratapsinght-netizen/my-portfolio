
function Certificates() {
  const certificates = [
    {
      id: 1,
      title: "Python Programming",
      issuer: "Python Certification",
      type: "Programming",
      icon: "🐍"
    },
    {
      id: 2,
      title: "Volunteer Internship",
      issuer: "WNS",
      type: "Internship",
      icon: "🤝"
    },
    {
      id: 3,
      title: "Web Development",
      issuer: "Simplilearn",
      type: "Web Development",
      icon: "🌐"
    },
    {
      id: 4,
      title: "Yuva AI",
      issuer: "NASSCOM FutureSkills",
      type: "Artificial Intelligence",
      icon: "🤖"
    },
    {
      id: 5,
      title: "Web Development Hackathon",
      issuer: "Hackathon Participation",
      type: "Project Experience",
      icon: "💻"
    }
  ];

  return (
    <section id="certificates" className="certificates-section">

      <p className="section-subtitle">MY ACHIEVEMENTS</p>

      <h2 className="section-title">
        My <span>Certificates</span>
      </h2>

      <p className="certificates-description">
        Courses, certifications and experiences that support
        my continuous learning journey.
      </p>

      <div className="certificates-grid">

        {certificates.map((certificate) => (
          <div className="certificate-card" key={certificate.id}>

            <div className="certificate-icon">
              {certificate.icon}
            </div>

            <span className="certificate-type">
              {certificate.type}
            </span>

            <h3>{certificate.title}</h3>

            <p>{certificate.issuer}</p>

            <button
              className="certificate-btn"
              disabled
              title="Add your certificate link later"
            >
              Certificate link coming soon
            </button>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Certificates;
