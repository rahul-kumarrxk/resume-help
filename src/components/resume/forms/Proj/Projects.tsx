import React from "react";
import styles from "./Projects.module.css";
interface Project {
  title: string;
  technologies: string;
  highlights: string[];
}

interface ProjectsProps {
  projects: Project[];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => (
  <div>
    <div className={styles.sectionTitle}>Projects</div>
    {projects.map((project, index) => (
      <div className={styles.projectItem} key={index}>
        <div>
          <span className={styles.projectTitle}>{project.title}</span> {" | "}
          <i className={styles.projectTechnologies}>{project.technologies}</i>
        </div>
        <ul className={styles.list}>
          {project.highlights.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export default Projects;
