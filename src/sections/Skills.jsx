function Skills() {
  const skills = [
    { name: "HTML5", level: "Advanced", symbol: "🌐" },
    { name: "CSS3", level: "Advanced", symbol: "🎨" },
    { name: "JavaScript", level: "Intermediate", symbol: "⚡" },
    { name: "React.js", level: "Learning", symbol: "⚛️" },
    { name: "C++", level: "Intermediate", symbol: "💻" },
    { name: "Python", level: "Beginner", symbol: "🐍" },
    { name: "Git & GitHub", level: "Intermediate", symbol: "🔗" },
    { name: "Bootstrap", level: "Intermediate", symbol: "🅱️" }
  ];

  return (
    <section id="skills" className="skills-section">

      <p className="section-subtitle">MY TECHNICAL EXPERTISE</p>

      <h2 className="section-title">
        My <span>Skills</span>
      </h2>

      <p className="skills-description">
        Technologies and tools I use while learning and building
        web applications.
      </p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon">{skill.symbol}</div>
            <h3>{skill.name}</h3>
            <span>{skill.level}</span>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;