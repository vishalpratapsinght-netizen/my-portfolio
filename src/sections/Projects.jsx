
function Projects() {
  const projects = [
    {
      id: 1,
      name: "STAYNEST",
      category: "Room Rental Platform",
      icon: "🏠",
      description:
        "A student housing platform designed to help students explore rooms and find suitable rental accommodation.",
      technologies: ["React", "CSS", "JavaScript", "Node.js", "MongoDB"],
      status: "In Development"
    },
    {
      id: 2,
      name: "HealthTrack",
      category: "Health Tracking Application",
      icon: "❤️",
      description:
        "A health tracking application to manage medicines, water intake, daily activity, exercise and health goals.",
      technologies: ["Ionic", "Angular", "TypeScript", "CSS"],
      status: "In Development"
    },
    {
      id: 3,
      name: "InternHub",
      category: "Internship Platform",
      icon: "💼",
      description:
        "An internship platform project focused on helping users explore internship opportunities.",
      technologies: ["Web Development", "Frontend"],
      status: "Project"
    }
  ];

  return (
    <section id="projects" className="projects-section">

      <p className="section-subtitle">MY RECENT WORK</p>

      <h2 className="section-title">
        My <span>Projects</span>
      </h2>

      <p className="projects-description">
        Some projects I have worked on while learning and
        improving my development skills.
      </p>

      <div className="projects-grid">

        {projects.map((project) => (
          <div className="project-card" key={project.id}>

            <div className="project-top">
              <span className="project-icon">{project.icon}</span>
              <span className="project-status">{project.status}</span>
            </div>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.name}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-links">
              <span>GitHub link coming soon</span>
              <span>Live demo coming soon</span>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;
