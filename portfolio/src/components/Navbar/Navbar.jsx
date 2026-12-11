
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FiGithub, FiMenu, FiX } from "react-icons/fi";

import "./Navbar.css";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Skills", path: "/skills" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="navbar__container">
        <NavLink
          to="/"
          className="navbar__logo"
          onClick={closeMenu}
          aria-label="MickeyWeb home"
        >
          <span className="navbar__logo-mark">MW</span>
          <span className="navbar__logo-name">MickeyWeb</span>
        </NavLink>

        <nav className="navbar__links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              className="navbar__link"
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <a
            href="https://github.com/mickeyweb1"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__github"
            aria-label="GitHub profile"
          >
            <FiGithub />
          </a>

          <NavLink
            to="/contact"
            className="navbar__hire"
            onClick={closeMenu}
          >
            Hire Me
          </NavLink>

          <button
            type="button"
            className="navbar__menu-btn"
            onClick={() => setOpen((previous) => !previous)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`navbar__mobile ${open ? "active" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === "/"}
            className="navbar__mobile-link"
            onClick={closeMenu}
          >
            {link.name}
          </NavLink>
        ))}

        <a
          href="https://github.com/mickeyweb1"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar__mobile-link"
          onClick={closeMenu}
        >
          <FiGithub />
          GitHub
        </a>

        <NavLink
          to="/contact"
          className="navbar__mobile-link navbar__hire--mobile"
          onClick={closeMenu}
        >
          Hire Me
        </NavLink>
      </nav>
    </header>
  );
}
