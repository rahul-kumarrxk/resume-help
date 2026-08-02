import React from "react";
import styles from "./Experience.module.css";

interface ExperienceEntry {
  title: string;
  date: string;
  company: string;
  location: string;
  responsibilities: string[];
}

interface ExperienceProps {
  experiences: ExperienceEntry[];
}

const Experience: React.FC<ExperienceProps> = ({ experiences }) => (
  <div>
    <div className={styles.sectionTitle}>Experience</div>
    {experiences.map((exp, index) => (
      <div className={styles.experienceItem} key={index}>
        <div className={styles.jobHeader}>
          <span>{exp.title}</span>
          <span>{exp.date}</span>
        </div>
        <div className={styles.jobDetails}>
          <i>{exp.company}</i>
          <i>{exp.location}</i>
        </div>
        <ul className={styles.list}>
          {exp.responsibilities.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export default Experience;
