import React, { useState } from "react";
import styles from "./ExperienceForm.module.css";

interface ExperienceEntry {
  title: string;
  date: string;
  company: string;
  location: string;
  responsibilities: string[];
  startDate: string;
  endDate: string;
}

interface ExperienceFormProps {
  onSubmit: (data: ExperienceEntry[]) => void;
}

const ExperienceForm: React.FC<ExperienceFormProps> = ({ onSubmit }) => {
  const [experiences, setExperiences] = useState<ExperienceEntry[]>([
    {
      title: "",
      date: "",
      company: "",
      location: "",
      responsibilities: [""],
      startDate: "",
      endDate: "",
    },
  ]);

  const handleChange = (
    index: number,
    field: keyof ExperienceEntry,
    value: string
  ) => {
    const updated = [...experiences];

    if (field === "startDate" || field === "endDate") {
      updated[index][field] = value;

      // Automatically combine start and end date into the date field
      const { startDate, endDate } = updated[index];
      if (startDate && endDate) {
        updated[index].date = `${startDate} - ${endDate}`;
      }
    } else {
      updated[index][field] = value;
    }

    setExperiences(updated);
  };

  const handleResponsibilityChange = (
    expIndex: number,
    resIndex: number,
    value: string
  ) => {
    const updated = [...experiences];
    updated[expIndex].responsibilities[resIndex] = value;
    setExperiences(updated);
  };

  const addResponsibility = (index: number) => {
    const updated = [...experiences];
    updated[index].responsibilities.push("");
    setExperiences(updated);
  };

  // New function to remove a specific responsibility
  const removeResponsibility = (expIndex: number, resIndex: number) => {
    const updated = [...experiences];
    // Only remove if there's more than one responsibility
    if (updated[expIndex].responsibilities.length > 1) {
      updated[expIndex].responsibilities.splice(resIndex, 1);
      setExperiences(updated);
    }
  };

  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        title: "",
        date: "",
        company: "",
        location: "",
        responsibilities: [""],
        startDate: "",
        endDate: "",
      },
    ]);
  };

  const removeExperience = (index: number) => {
    const updated = [...experiences];
    updated.splice(index, 1);
    setExperiences(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(experiences);
  };

  return (
    <div className={styles.formContainer}>
      <form onSubmit={handleSubmit}>
        {experiences.map((exp, index) => (
          <div key={index} className={styles.experienceBlock}>
            <div className={styles.experienceHeader}>
              <h3 className={styles.experienceNumber}>
                Experience {index + 1}
              </h3>
              {experiences.length > 1 && (
                <button
                  type="button"
                  className={styles.removeExperienceBtn}
                  onClick={() => removeExperience(index)}
                >
                  Remove Experience
                </button>
              )}
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Job Title</label>
                <input
                  type="text"
                  className={styles.inputField}
                  placeholder="e.g. Software Engineer"
                  value={exp.title}
                  onChange={(e) => handleChange(index, "title", e.target.value)}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Company</label>
                <input
                  type="text"
                  className={styles.inputField}
                  placeholder="e.g. Tech Company Inc."
                  value={exp.company}
                  onChange={(e) =>
                    handleChange(index, "company", e.target.value)
                  }
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Location</label>
                <input
                  type="text"
                  className={styles.inputField}
                  placeholder="e.g. New York, NY"
                  value={exp.location}
                  onChange={(e) =>
                    handleChange(index, "location", e.target.value)
                  }
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.dateGroup}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Start Date</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    placeholder="e.g. Jan 2020"
                    value={exp.startDate}
                    onChange={(e) =>
                      handleChange(index, "startDate", e.target.value)
                    }
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>End Date</label>
                  <input
                    type="text"
                    className={styles.inputField}
                    placeholder="e.g. Present"
                    value={exp.endDate}
                    onChange={(e) =>
                      handleChange(index, "endDate", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>

            <div className={styles.responsibilitiesList}>
              <div className={styles.responsibilityHeader}>
                <h4 className={styles.responsibilityTitle}>Responsibilities</h4>
              </div>

              {exp.responsibilities.map((res, resIndex) => (
                <div key={resIndex} className={styles.responsibilityItem}>
                  <input
                    type="text"
                    className={styles.responsibilityInput}
                    placeholder="e.g. Developed web applications using React"
                    value={res}
                    onChange={(e) =>
                      handleResponsibilityChange(
                        index,
                        resIndex,
                        e.target.value
                      )
                    }
                  />
                  {exp.responsibilities.length > 1 && (
                    <button
                      type="button"
                      className={styles.removeBtn}
                      onClick={() => removeResponsibility(index, resIndex)}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                className={styles.addBtn}
                onClick={() => addResponsibility(index)}
              >
                + Add Responsibility
              </button>
            </div>
          </div>
        ))}

        <div className={styles.actionButtons}>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={addExperience}
          >
            + Add Another Experience
          </button>
          <button type="submit" className={styles.btnPrimary}>
            Save Experience
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExperienceForm;
