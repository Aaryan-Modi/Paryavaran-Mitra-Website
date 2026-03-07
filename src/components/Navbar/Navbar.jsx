import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react"; // Added for the dropdown icon
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isDeepAbout =
    location.pathname.startsWith("/about/") && location.pathname !== "/about";
  const isDeepContribute =
    location.pathname.startsWith("/contribute/") &&
    location.pathname !== "/contribute";

  const getSubpageTitle = () => {
    // About Logic
    if (location.pathname.startsWith("/about/")) {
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
    }
    // Contribute Logic
    if (location.pathname.startsWith("/contribute/")) {
      switch (location.pathname) {
        case "/contribute/full-time":
          return "Full-Time";
        case "/contribute/part-time":
          return "Part-Time";
        case "/contribute/internships":
          return "Internships";
        default:
          return "";
      }
    }
    return "";
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <Link to="/" className="navbar__brand">
        <img src="/logo.png" alt="Logo" className="navbar__logo" />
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

        {/* BREADCRUMB LOGIC FOR ABOUT OR CONTRIBUTE */}
        {isDeepAbout || isDeepContribute ? (
          <div className="navbar__breadcrumb">
            <Link
              to="/"
              className="navbar__link"
              style={{ marginRight: "0.5rem" }}
            >
              Home
            </Link>{" "}
            / {isDeepAbout ? "About Us" : "Contribute"} /{" "}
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

            {/* CONTRIBUTE DROPDOWN */}
            <div className="navbar__item-with-dropdown">
              <NavLink
                to="/contribute"
                className={({ isActive }) =>
                  isActive ? "navbar__link active" : "navbar__link"
                }
              >
                {/* Wrap them to keep them together */}
                <span className="navbar__link-content">
                  Contribute <ChevronDown size={14} className="dropdown-icon" />
                </span>
              </NavLink>
              <div className="navbar__dropdown">
                <Link to="/contribute/full-time">Full-Time Roles</Link>
                <Link to="/contribute/part-time">Part-Time Roles</Link>
                <Link to="/contribute/internships">Internships</Link>
              </div>
            </div>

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
