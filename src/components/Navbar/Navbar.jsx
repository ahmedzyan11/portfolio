import "./Navbar.css";
import { useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <nav className="navbar container">

        <h2 className="logo">
          Ahmed <span>Zyan</span>
        </h2>

        <ul className={menuOpen ? "nav-menu active" : "nav-menu"}>

          <li>
            <Link
              to="home"
              smooth={true}
              duration={500}
              spy={true}
              offset={-70}
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="about"
              smooth={true}
              duration={500}
              spy={true}
              offset={-70}
              onClick={closeMenu}
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="skills"
              smooth={true}
              duration={500}
              spy={true}
              offset={-70}
              onClick={closeMenu}
            >
              Skills
            </Link>
          </li>

          <li>
            <Link
              to="projects"
              smooth={true}
              duration={500}
              spy={true}
              offset={-70}
              onClick={closeMenu}
            >
              Projects
            </Link>
          </li>

          <li>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              spy={true}
              offset={-70}
              onClick={closeMenu}
            >
              Contact
            </Link>
          </li>

        </ul>

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </nav>
    </header>
  );
}