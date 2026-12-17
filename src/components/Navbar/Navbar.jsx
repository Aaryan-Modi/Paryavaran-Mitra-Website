import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contributeOpen, setContributeOpen] = useState(false);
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

  useEffect(() => {
    // Clear browser-stuck :hover states after navigation
    const links = document.querySelectorAll(".navbar__link, .navbar__donate");
    const raf = requestAnimationFrame(() => {
      setMobileOpen(false);
      setContributeOpen(false);
      links.forEach((el) => { el.style.pointerEvents = "none"; });
      requestAnimationFrame(() => {
        links.forEach((el) => { el.style.pointerEvents = ""; });
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      links.forEach((el) => { el.style.pointerEvents = ""; });
    };
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Keyboard support for the mobile drawer: Escape closes it and returns focus
  // to the menu button; Tab stays inside the button + drawer while open.
  const hamburgerRef = useRef(null);
  const drawerRef = useRef(null);
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        hamburgerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !drawerRef.current) return;
      const items = [
        hamburgerRef.current,
        ...drawerRef.current.querySelectorAll("a[href], button"),
      ].filter(Boolean);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const closeMobile = (path) => {
    setMobileOpen(false);
    resetRouteScroll(path);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`} aria-label="Main">
        {/* Hamburger — mobile only */}
        <button
          ref={hamburgerRef}
          className="navbar__hamburger"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link
          to="/"
          className="navbar__brand"
          onClick={() => resetRouteScroll("/")}
        >
          <img src="/logo.png" alt="" className="navbar__logo" />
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

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="navbar__mobile-overlay" onClick={() => setMobileOpen(false)} />
      )}
      <div
        id="mobile-menu"
        ref={drawerRef}
        className={`navbar__mobile-drawer ${mobileOpen ? "navbar__mobile-drawer--open" : ""}`}
        aria-label="Site menu"
        inert={!mobileOpen}
      >
        <nav className="navbar__mobile-nav">
          <NavLink to="/" className={({ isActive }) => isActive ? "mobile-nav__link active" : "mobile-nav__link"} onClick={() => closeMobile("/")}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "mobile-nav__link active" : "mobile-nav__link"} onClick={() => closeMobile("/about")}>About Us</NavLink>

          <div className="mobile-nav__group">
            <button
              className="mobile-nav__link mobile-nav__accordion"
              onClick={() => setContributeOpen((o) => !o)}
              aria-expanded={contributeOpen}
            >
              <span>Contribute</span>
              <ChevronDown size={16} className={contributeOpen ? "mobile-nav__chevron--open" : ""} />
            </button>
            {contributeOpen && (
              <div className="mobile-nav__sub">
                <Link to="/contribute" className="mobile-nav__sublink" onClick={() => closeMobile("/contribute")}>Overview</Link>
                <Link to="/contribute/full-time" className="mobile-nav__sublink" onClick={() => closeMobile("/contribute/full-time")}>Full-Time Roles</Link>
                <Link to="/contribute/part-time" className="mobile-nav__sublink" onClick={() => closeMobile("/contribute/part-time")}>Part-Time Roles</Link>
                <Link to="/contribute/internships" className="mobile-nav__sublink" onClick={() => closeMobile("/contribute/internships")}>Internships</Link>
              </div>
            )}
          </div>

          <NavLink to="/publications" className={({ isActive }) => isActive ? "mobile-nav__link active" : "mobile-nav__link"} onClick={() => closeMobile("/publications")}>Publications</NavLink>
          <NavLink to="/media" className={({ isActive }) => isActive ? "mobile-nav__link active" : "mobile-nav__link"} onClick={() => closeMobile("/media")}>Media</NavLink>
          <NavLink to="/projects" className={({ isActive }) => isActive ? "mobile-nav__link active" : "mobile-nav__link"} onClick={() => closeMobile("/projects")}>Projects</NavLink>

          <Link to="/donate" className="mobile-nav__donate" onClick={() => closeMobile("/donate")}>Donate</Link>
        </nav>
      </div>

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
