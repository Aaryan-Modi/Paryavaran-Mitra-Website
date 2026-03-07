import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isDeepAbout =
    location.pathname.startsWith("/about/") && location.pathname !== "/about";

  const getSubpageTitle = () => {
    switch (location.pathname) {
      case "/about/vision":
        return "Vision & Values";
      case "/about/thrust-areas":
        return "Thrust Areas";
      case "/about/team":
        return "Team";
      default:
        return "";
    }
  };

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

        {isDeepAbout ? (
          <div className="navbar__breadcrumb">
            About Us /{" "}
            <span className="navbar__breadcrumb-title">
              {getSubpageTitle()}
            </span>
          </div>
        ) : (
          <>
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
              className={({ isActive }) => (isActive ? "active-link" : "")}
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
          </>
        )}
      </div>
      <div className="navbar__actions">
        <Link to="/donate" className="navbar__donate">
          Donate
        </Link>
      </div>
    </nav>
  );
}
