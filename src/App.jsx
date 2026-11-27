
import { useState, useEffect } from "react";
import About from "./sections/About";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Certificates from "./sections/Certificates";
import Resume from "./sections/Resume";
import Contact from "./sections/Contact";

import Footer from "./components/Footer";
import "./App.css";

function App() {

  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);


useEffect(() => {
  const handleScroll = () => {
    const sections = [
      "home",
      "about",
      "skills",
      "projects",
      "certificates",
      "resume",
      "contact"
    ];

    let currentSection = "home";

    sections.forEach((id) => {
      const section = document.getElementById(id);

      if (section && window.scrollY >= section.offsetTop - 200) {
        currentSection = id;
      }
    });

    const activeLink = {
      home: "Home",
      about: "About Me",
      skills: "Skills",
      projects: "Projects",
      certificates: "Certificates",
      resume: "Resume",
      contact: "Contact"
    };

    setActive(activeLink[currentSection]);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);





  return (
    <div className="portfolio">

      {/* Mobile Navbar */}
      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      {/* Sidebar */}
      <Sidebar
        active={active}
        setActive={setActive}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      {/* Main Content */}
      <main className="main-content">

        {/* Home Section */}
        <section id="home" className="home-section">

          <div className="availability">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="eyebrow">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>Vishal Pratap Singh</span>
          </h1>

          <h2>
            BCA Student & <span>Frontend Developer</span>
          </h2>

          <p className="hero-description">
            I create responsive and user-friendly web applications
            using modern web technologies. I enjoy solving problems,
            learning new technologies and building practical projects.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => {
                document.getElementById("projects")?.scrollIntoView({
                  behavior: "smooth"
                });
                setActive("Projects");
              }}
            >
              Explore My Work
            </button>

            <button
              className="secondary-btn"
              onClick={() => {
                document.getElementById("contact")?.scrollIntoView({
                  behavior: "smooth"
                });
                setActive("Contact");
              }}
            >
              Contact Me
            </button>

          </div>

          <div className="hero-tech">
            <span>HTML5</span>
            <span>CSS3</span>
            <span>JavaScript</span>
            <span>React</span>
          </div>

        </section>
<About /> 
<Skills />
<Projects /> 
<Certificates />  
<Resume />  
<Contact /> 
             <Footer />  
      </main>

    </div>
  );
}

export default App;
