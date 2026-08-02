import React, { useState } from "react";
import styles from "./ProjectForm.module.css";

interface Project {
  title: string;
  technologies: string;
  highlights: string[];
}

interface ProjectsFormProps {
  onSubmit: (projects: Project[]) => void;
}

const ProjectsForm: React.FC<ProjectsFormProps> = ({ onSubmit }) => {
  const [projects, setProjects] = useState<Project[]>([
    { title: "", technologies: "", highlights: [""] },
  ]);

  // Validation state
  const [errors, setErrors] = useState<{
    [key: string]: string;
  }>({});

  const handleProjectChange = (
    index: number,
    field: keyof Project,
    value: string
  ) => {
    const updatedProjects = [...projects];
    if (field === "highlights") return; // Skip highlights here
    updatedProjects[index][field] = value;
    setProjects(updatedProjects);

    // Clear error when typing
    if (errors[`${index}-${field}`]) {
      const newErrors = { ...errors };
      delete newErrors[`${index}-${field}`];
      setErrors(newErrors);
    }
  };

  const handleHighlightChange = (
    projectIndex: number,
    highlightIndex: number,
    value: string
  ) => {
    const updatedProjects = [...projects];
    updatedProjects[projectIndex].highlights[highlightIndex] = value;
    setProjects(updatedProjects);

    // Clear error when typing
    if (errors[`${projectIndex}-highlight-${highlightIndex}`]) {
      const newErrors = { ...errors };
      delete newErrors[`${projectIndex}-highlight-${highlightIndex}`];
      setErrors(newErrors);
    }
  };

  const addProject = () => {
    setProjects([
      ...projects,
      { title: "", technologies: "", highlights: [""] },
    ]);
  };

  const removeProject = (index: number) => {
    const updatedProjects = [...projects];
    updatedProjects.splice(index, 1);
    setProjects(updatedProjects);

    // Clear errors for this project
    const newErrors = { ...errors };
    Object.keys(newErrors).forEach((key) => {
      if (key.startsWith(`${index}-`)) {
        delete newErrors[key];
      }
    });
    setErrors(newErrors);
  };

  const addHighlight = (projectIndex: number) => {
    const updatedProjects = [...projects];
    updatedProjects[projectIndex].highlights.push("");
    setProjects(updatedProjects);
  };

  const removeHighlight = (projectIndex: number, highlightIndex: number) => {
    const updatedProjects = [...projects];
    updatedProjects[projectIndex].highlights.splice(highlightIndex, 1);
    setProjects(updatedProjects);

    // Clear error for this highlight
    if (errors[`${projectIndex}-highlight-${highlightIndex}`]) {
      const newErrors = { ...errors };
      delete newErrors[`${projectIndex}-highlight-${highlightIndex}`];
      setErrors(newErrors);
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    let isValid = true;

    // Validate all projects and highlights
    projects.forEach((project, projectIndex) => {
      if (!project.title.trim()) {
        newErrors[`${projectIndex}-title`] = "Project title is required";
        isValid = false;
      }

      project.highlights.forEach((highlight, highlightIndex) => {
        if (!highlight.trim()) {
          newErrors[`${projectIndex}-highlight-${highlightIndex}`] =
            "Highlight cannot be empty";
          isValid = false;
        }
      });
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // Clean up data (trim strings)
      const cleanedProjects = projects.map((project) => ({
        title: project.title.trim(),
        technologies: project.technologies.trim(),
        highlights: project.highlights.map((h) => h.trim()),
      }));

      onSubmit(cleanedProjects);
    }
  };

  return (
    <form className={styles.projectsForm} onSubmit={handleSubmit}>
      {projects.map((project, projectIndex) => (
        <div key={projectIndex} className={styles.projectContainer}>
          <div className={styles.projectHeader}>
            <span>Project {projectIndex + 1}</span>
            {projects.length > 1 && (
              <button
                type="button"
                className={`${styles.button} ${styles.removeButton}`}
                onClick={() => removeProject(projectIndex)}
              >
                Remove Project
              </button>
            )}
          </div>

          <input
            type="text"
            className={`${styles.inputField} ${
              errors[`${projectIndex}-title`] ? styles.error : ""
            }`}
            placeholder="Project Title (e.g., E-commerce Website, Mobile App)"
            value={project.title}
            onChange={(e) =>
              handleProjectChange(projectIndex, "title", e.target.value)
            }
          />
          {errors[`${projectIndex}-title`] && (
            <div className={styles.errorMessage}>
              {errors[`${projectIndex}-title`]}
            </div>
          )}

          <input
            type="text"
            className={styles.inputField}
            placeholder="Technologies Used (e.g., React, Node.js, MongoDB)"
            value={project.technologies}
            onChange={(e) =>
              handleProjectChange(projectIndex, "technologies", e.target.value)
            }
          />

          <div className={styles.highlightsSection}>
            <div className={styles.highlightTitle}>Highlights:</div>
            {project.highlights.map((highlight, highlightIndex) => (
              <div key={highlightIndex} className={styles.highlightRow}>
                <div className={styles.highlightInput}>
                  <input
                    type="text"
                    className={`${styles.inputField} ${
                      errors[`${projectIndex}-highlight-${highlightIndex}`]
                        ? styles.error
                        : ""
                    }`}
                    placeholder={`Describe a key accomplishment or responsibility`}
                    value={highlight}
                    onChange={(e) =>
                      handleHighlightChange(
                        projectIndex,
                        highlightIndex,
                        e.target.value
                      )
                    }
                  />
                  {errors[`${projectIndex}-highlight-${highlightIndex}`] && (
                    <div className={styles.errorMessage}>
                      {errors[`${projectIndex}-highlight-${highlightIndex}`]}
                    </div>
                  )}
                </div>
                {project.highlights.length > 1 && (
                  <button
                    type="button"
                    className={`${styles.button} ${styles.removeButton}`}
                    onClick={() =>
                      removeHighlight(projectIndex, highlightIndex)
                    }
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className={`${styles.button} ${styles.addButton}`}
              onClick={() => addHighlight(projectIndex)}
            >
              Add Highlight
            </button>
          </div>
        </div>
      ))}

      <div className={styles.formActions}>
        <button
          type="button"
          className={`${styles.button} ${styles.addButton}`}
          onClick={addProject}
        >
          Add Project
        </button>
        <button type="submit" className={styles.submitButton}>
          Submit Projects
        </button>
      </div>
    </form>
  );
};

export default ProjectsForm;
