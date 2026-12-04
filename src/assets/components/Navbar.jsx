import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
<nav
  className="navbar"
  style={{
    height: "55px",
    minHeight: "55px",
    paddingTop: 0,
    paddingBottom: 0,
    boxSizing: "border-box"
  }}
>
      {/* LOGO */}
     <Link to="/" className="logo" onClick={closeMenu}>
  <img
    src="/mainlogo.png"
    alt="The Penguin Logo"
    className="logo-img"
    style={{
      height: "55px",
      width: "auto",
      objectFit: "contain",
      display: "block"
    }}
  />
</Link>
      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* NAVIGATION LINKS */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/about" onClick={closeMenu}>About Us</Link>
        <Link to="/services" onClick={closeMenu}>Services</Link>
        <Link to="/careers" onClick={closeMenu}>Careers</Link>
        <Link to="/blog" onClick={closeMenu}>Blog</Link>
        <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
        <Link to="/gallery" onClick={closeMenu}>Gallery</Link>


      </div>

    </nav>
  );
}

export default Navbar;