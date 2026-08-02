import React from "react";
import styles from "./Skills.module.css";
interface SkillsProps {
  skillsData: {
    [category: string]: string[];
  };
}

const Skills: React.FC<SkillsProps> = ({ skillsData }) => (
  <div>
    <div className={styles.sectionTitle}>Skills</div>
    <div className={styles.skillsSection}>
      {Object.entries(skillsData).map(([category, skills]) => (
        <div key={category}>
          <span className={styles.skillsCategory}>{category}:</span>{" "}
          <span className={styles.skillsCategoryItem}>{skills.join(", ")}</span>
        </div>
      ))}
    </div>
  </div>
);

export default Skills;
