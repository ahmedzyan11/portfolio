import "./About.css";
import profile from "../../assets/profile.jpeg";
import {
  FaReact,
  FaLaptopCode,
  FaGraduationCap,
} from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="about">

      <div className="container about-container">

        <div className="about-image">

          <div className="image-border">
            <img src={profile} alt="Ahmed Zyan" />
          </div>

        </div>

        <div className="about-content">

          <span className="section-title">
            About Me
          </span>

          <h2>
            Frontend Developer
          </h2>

          <p>
            I'm Ahmed Zyan, a Frontend Developer passionate about
            creating responsive, modern, and interactive web
            applications using React and JavaScript.
          </p>

          <p>
            I enjoy transforming UI designs into clean,
            reusable code while focusing on performance,
            accessibility, and user experience.
          </p>

          <div className="about-cards">

            <div className="card">

              <FaLaptopCode />

              <h3>Projects</h3>

              <span>10+</span>

            </div>

            <div className="card">

              <FaReact />

              <h3>React</h3>

              <span>Frontend</span>

            </div>

            <div className="card">

              <FaGraduationCap />

              <h3>Education</h3>

              <span>EELU Student</span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}