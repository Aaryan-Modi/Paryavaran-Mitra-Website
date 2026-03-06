import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <Link to="/" className="navbar__brand">
        <img
          src="/logo.png"
          alt="Paryavaran Mitra Logo"
          className="navbar__logo"
        />
        <span>Paryavaran Mitra</span>
      </Link>
      <div className="navbar__links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "navbar__link active" : "navbar__link"
          }
          end
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "navbar__link active" : "navbar__link"
          }
        >
          About Us
        </NavLink>
        <NavLink 
          to="/contribute" 
          className={({ isActive }) => isActive ? "active-link" : ""}
        >
          Contribute
        </NavLink>
        <NavLink
          to="/publications"
          className={({ isActive }) =>
            isActive ? "navbar__link active" : "navbar__link"
          }
        >
          Publications
        </NavLink>
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? "navbar__link active" : "navbar__link"
          }
        >
          Projects
        </NavLink>
      </div>
      <div className="navbar__actions">
        <Link to="/donate" className="navbar__donate">
          Donate
        </Link>
      </div>
    </nav>
  );
}
