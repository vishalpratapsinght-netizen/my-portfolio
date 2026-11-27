
import {
  Home,
  User,
  Code,
  Briefcase,
  Award,
  FileText,
  Mail
} from "lucide-react";

function Sidebar({ active, setActive, menuOpen, setMenuOpen }) {

  const navLinks = [
    { name: "Home", id: "home", icon: Home },
    { name: "About Me", id: "about", icon: User },
    { name: "Skills", id: "skills", icon: Code },
    { name: "Projects", id: "projects", icon: Briefcase },
    { name: "Certificates", id: "certificates", icon: Award },
    { name: "Resume", id: "resume", icon: FileText },
    { name: "Contact", id: "contact", icon: Mail }
  ];

  const handleNavigation = (link) => {
    setActive(link.name);
    setMenuOpen(false);

    document.getElementById(link.id)?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <aside className={`sidebar ${menuOpen ? "show" : ""}`}>

      {/* Logo */}
      <div className="logo">
        VISHAL<span>.</span>
      </div>

      <p className="nav-label">MAIN MENU</p>

      {/* Navigation */}
      <nav className="sidebar-nav">

        {navLinks.map((link) => {
          const Icon = link.icon;

          return (
            <button
              key={link.id}
              className={
                active === link.name
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() => handleNavigation(link)}
            >
              <Icon size={19} strokeWidth={1.8} />

              <span>{link.name}</span>
            </button>
          );
        })}

      </nav>

      {/* Sidebar Bottom */}
      <div className="sidebar-bottom">

        <p>Let's build something together.</p>

        <div className="social-links">

          <a
            href="https://github.com/vishalpratapsinght-netizen"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

        </div>

        <small>© 2026 Vishal Pratap Singh</small>

      </div>

    </aside>
  );
}

export default Sidebar;

