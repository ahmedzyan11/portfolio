import "./Hero.css";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-content">

        <p className="hero-small">
          Hello, I'm
        </p>

        <h1>
          Ahmed <span>Zyan</span>
        </h1>

        <h3>
          Frontend Developer
        </h3>

        <p className="hero-desc">
          I build responsive, modern and interactive web applications
          using React, JavaScript and modern frontend technologies.
        </p>

        <div className="hero-buttons">

          <a href="#contact" className="btn primary">
            Contact Me
          </a>

          <a
            href="/cv/Ahmed_Zyan_CV.pdf"
            className="btn outline"
            download
          >
            <FaDownload />
            Download CV
          </a>

        </div>

        <div className="hero-social">

          <a
            href="https://github.com/ahmedzyan11"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a href="https://www.linkedin.com/in/ahmed-zyan-1b3838379"
          target="_blank">
            <FaLinkedin />
          </a>

          

        </div>

      </div>

    </section>
  );
}