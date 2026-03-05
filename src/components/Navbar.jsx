import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ onDonateClick }) {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar__brand">
        <img src="/logo.png" alt="Paryavaran Mitra Logo" className="navbar__logo" />
        <span>Paryavaran Mitra</span>
      </Link>
      <div className="navbar__links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "navbar__link active" : "navbar__link")}
          end
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "navbar__link active" : "navbar__link")}
        >
          About Us
        </NavLink>
        <NavLink
          to="/contribute"
          className={({ isActive }) => (isActive ? "navbar__link active" : "navbar__link")}
        >
          Contribute
        </NavLink>
        <NavLink
          to="/publications"
          className={({ isActive }) => (isActive ? "navbar__link active" : "navbar__link")}
        >
          Publications
        </NavLink>
      </div>
      <div className="navbar__actions">
        <button className="navbar__donate" onClick={onDonateClick}>
          Donate
        </button>
      </div>
    </nav>
  );
}
