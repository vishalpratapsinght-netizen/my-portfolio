
import { Menu, X } from "lucide-react";

function Navbar({ menuOpen, setMenuOpen }) {

  return (
    <header className="mobile-header">

      <div className="mobile-logo">
        VISHAL<span>.</span>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

    </header>
  );
}

export default Navbar;
