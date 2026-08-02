import React from "react";

interface SkillsProps {
  skillsData: {
    [category: string]: string[];
  };
}

const Skills: React.FC<SkillsProps> = ({ skillsData }) => (
  <div>
    <div className="section-title">Skills</div>
    <div className="skills-section">
      {Object.entries(skillsData).map(([category, skills]) => (
        <div key={category}>
          <span className="skills-category">{category}:</span>{" "}
          <span className="skills-category-item">{skills.join(", ")}</span>
        </div>
      ))}
    </div>
  </div>
);

export default Skills;
