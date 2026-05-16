import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isDeepAbout =
    location.pathname.startsWith("/about/") && location.pathname !== "/about";
  const isDeepContribute =
    location.pathname.startsWith("/contribute/") &&
    location.pathname !== "/contribute";

  const resetRouteScroll = (path) => {
    if (location.hash) return;

    const behavior = location.pathname === path ? "smooth" : "auto";
    window.scrollTo({ top: 0, left: 0, behavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const getSubpageTitle = () => {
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
    <>
      <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <Link
          to="/"
          className="navbar__brand"
          onClick={() => resetRouteScroll("/")}
        >
          <img src="/logo.png" alt="Logo" className="navbar__logo" />
          <span>Paryavaran Mitra</span>
        </Link>

        <div className="navbar__links">
          <NavLink
            to="/"
            onClick={() => resetRouteScroll("/")}
            className={({ isActive }) =>
              isActive ? "navbar__link active" : "navbar__link"
            }
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => resetRouteScroll("/about")}
            className={({ isActive }) =>
              isActive ? "navbar__link active" : "navbar__link"
            }
          >
            About Us
          </NavLink>

          <div className="navbar__item-with-dropdown">
            <NavLink
              to="/contribute"
              onClick={() => resetRouteScroll("/contribute")}
              className={({ isActive }) =>
                isActive ? "navbar__link active" : "navbar__link"
              }
            >
              <span className="navbar__link-content">
                Contribute <ChevronDown size={14} className="dropdown-icon" />
              </span>
            </NavLink>
            <div className="navbar__dropdown">
              <Link
                to="/contribute/full-time"
                onClick={() => resetRouteScroll("/contribute/full-time")}
              >
                Full-Time Roles
              </Link>
              <Link
                to="/contribute/part-time"
                onClick={() => resetRouteScroll("/contribute/part-time")}
              >
                Part-Time Roles
              </Link>
              <Link
                to="/contribute/internships"
                onClick={() => resetRouteScroll("/contribute/internships")}
              >
                Internships
              </Link>
            </div>
          </div>

          <NavLink
            to="/publications"
            onClick={() => resetRouteScroll("/publications")}
            className={({ isActive }) =>
              isActive ? "navbar__link active" : "navbar__link"
            }
          >
            Publications
          </NavLink>
          <NavLink
            to="/media"
            onClick={() => resetRouteScroll("/media")}
            className={({ isActive }) =>
              isActive ? "navbar__link active" : "navbar__link"
            }
          >
            Media
          </NavLink>
          <NavLink
            to="/projects"
            onClick={() => resetRouteScroll("/projects")}
            className={({ isActive }) =>
              isActive ? "navbar__link active" : "navbar__link"
            }
          >
            Projects
          </NavLink>
        </div>

        <div className="navbar__actions">
          <Link
            to="/donate"
            className="navbar__donate"
            onClick={() => resetRouteScroll("/donate")}
          >
            Donate
          </Link>
        </div>
      </nav>

      {/* Breadcrumb outside navbar flow */}
      {(isDeepAbout || isDeepContribute) && (
        <div className={`navbar-breadcrumb-bar ${scrolled ? "scrolled" : ""}`}>
          <div className="navbar-breadcrumb-container">
            <Link
              to="/"
              className="breadcrumb-link"
              onClick={() => resetRouteScroll("/")}
            >
              Home
            </Link>
            <span className="breadcrumb-separator">/</span>
            <Link
              to={isDeepAbout ? "/about" : "/contribute"}
              className="breadcrumb-link"
              onClick={() =>
                resetRouteScroll(isDeepAbout ? "/about" : "/contribute")
              }
            >
              {isDeepAbout ? "About Us" : "Contribute"}
            </Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{getSubpageTitle()}</span>
          </div>
        </div>
      )}
    </>
  );
}
