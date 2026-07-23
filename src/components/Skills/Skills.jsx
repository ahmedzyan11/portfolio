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

// كل skill بيكون له level: expert | proficient | familiar
const frontendSkills = [
  { name: "HTML5", icon: <FaHtml5 />, level: "expert" },
  { name: "CSS3", icon: <FaCss3Alt />, level: "expert" },
  { name: "JavaScript", icon: <FaJs />, level: "expert" },
  { name: "React.js", icon: <FaReact />, level: "expert" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, level: "expert" },
  { name: "Bootstrap", icon: <FaBootstrap />, level: "proficient" },
  { name: "TypeScript", icon: <SiTypescript />, level: "proficient" },
  { name: "Next.js", icon: <SiNextdotjs />, level: "proficient" },
  { name: "Sass", icon: <SiSass />, level: "proficient" },
  { name: "Context API", icon: <FaReact />, level: "proficient" },
];

const tools = [
  { name: "Git", icon: <FaGitAlt />, level: "proficient" },
  { name: "GitHub", icon: <FaGithub />, level: "proficient" },
  { name: "VS Code", icon: <VscVscode />, level: "expert" },
  { name: "npm", icon: <FaNpm />, level: "proficient" },
  { name: "Vercel", icon: <SiVercel />, level: "proficient" },
  { name: "Netlify", icon: <SiNetlify />, level: "familiar" },
];

const levelLabels = {
  expert: "Expert",
  proficient: "Proficient",
  familiar: "Familiar",
};

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <span className="section-title">My Skills</span>
        <h2>Technologies I Work With</h2>

        {/* Legend */}
        <div className="skills-legend">
          <div className="legend-item">
            <span className="legend-dot expert"></span>
            <span>Expert</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot proficient"></span>
            <span>Proficient</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot familiar"></span>
            <span>Familiar</span>
          </div>
        </div>

        <div className="skills-grid">
          <div className="skills-box">
            <div className="box-header">
              <h3>Frontend Development</h3>
              <span className="box-subtitle">Core Technologies & Frameworks</span>
            </div>

            <div className="skills-list">
              {frontendSkills.map((skill, index) => (
                <div className="skill" key={index}>
                  <div className="skill-info">
                    <span className="icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                  <span className={`level-badge level-${skill.level}`}>
                    {levelLabels[skill.level]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-box tools-box">
            <div className="box-header">
              <h3>Tools & Platforms</h3>
              <span className="box-subtitle">Development Workflow</span>
            </div>

            <div className="tools-grid">
              {tools.map((tool, index) => (
                <div className="tool-card" key={index}>
                  <div className="tool-icon-wrapper">
                    {tool.icon}
                  </div>
                  <span className="tool-name">{tool.name}</span>
                  <span className={`tool-level level-${tool.level}`}>
                    {levelLabels[tool.level]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}