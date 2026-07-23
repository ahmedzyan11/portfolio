import "./Footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-container">

        <h2 className="footer-logo">
          Ahmed <span>Zyan</span>
        </h2>

        <p>
          Frontend Developer passionate about building
          modern and responsive web applications.
        </p>

        <div className="footer-social">

          <a
            href="https://github.com/ahmedzyan11"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/your-linkedin"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Ahmed Zyan.
            Made with <FaHeart className="heart" /> using React.
          </p>

          <a href="#home" className="back-top">
            <FaArrowUp />
          </a>

        </div>

      </div>

    </footer>
  );
}