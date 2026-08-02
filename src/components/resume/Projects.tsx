import React from "react";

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
    <div className="section-title">Projects</div>
    {projects.map((project, index) => (
      <div className="project-item" key={index}>
        <div>
          <span className="project-title">{project.title}</span> {" | "}
          <i className="project-technologies">{project.technologies}</i>
        </div>
        <ul className="list">
          {project.highlights.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export default Projects;
