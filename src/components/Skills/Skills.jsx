import "./Skills.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaNpm,
} from "react-icons/fa";

import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiSass,
  SiVercel,
  SiNetlify,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

const frontendSkills = [
  { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26" },
  { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
  { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E" },
  { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
  { name: "React.js", icon: <FaReact />, color: "#61DAFB" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "#FFFFFF" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38BDF8" },
  { name: "Bootstrap", icon: <FaBootstrap />, color: "#7952B3" },
  { name: "Sass", icon: <SiSass />, color: "#CF649A" },
];

const tools = [
  { name: "Git", icon: <FaGitAlt />, color: "#F05032" },
  { name: "GitHub", icon: <FaGithub />, color: "#FFFFFF" },
  { name: "VS Code", icon: <VscVscode />, color: "#0098FF" },
  { name: "npm", icon: <FaNpm />, color: "#CB3837" },
  { name: "Vercel", icon: <SiVercel />, color: "#FFFFFF" },
  { name: "Netlify", icon: <SiNetlify />, color: "#00C7B7" },
];

function SkillTile({ item }) {
  return (
    <div className="skill-tile" style={{ "--brand": item.color }}>
      <span className="tile-icon">{item.icon}</span>
      <span className="tile-name">{item.name}</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <span className="section-title">My Skills</span>
        <h2>Technologies I Work With</h2>
        <p className="skills-desc">
          The tools and technologies I use every day to build fast, clean and
          responsive web interfaces.
        </p>

        <div className="skills-groups">
          <div className="skills-group">
            <div className="group-head">
              <h3>Frontend Development</h3>
              <span className="group-line" />
              <span className="group-count">{frontendSkills.length}</span>
            </div>

            <div className="skill-tiles">
              {frontendSkills.map((skill) => (
                <SkillTile item={skill} key={skill.name} />
              ))}
            </div>
          </div>

          <div className="skills-group">
            <div className="group-head">
              <h3>Tools &amp; Platforms</h3>
              <span className="group-line" />
              <span className="group-count">{tools.length}</span>
            </div>

            <div className="skill-tiles">
              {tools.map((tool) => (
                <SkillTile item={tool} key={tool.name} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
