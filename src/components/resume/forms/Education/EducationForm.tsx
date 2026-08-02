import React, { useState } from "react";
import styles from "./EducationForm.module.css";

interface EducationEntry {
  institution: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
}

const EducationForm: React.FC<{
  onSubmit: (data: EducationEntry[]) => void;
}> = ({ onSubmit }) => {
  const [educationList, setEducationList] = useState<EducationEntry[]>([
    {
      institution: "",
      degree: "",
      location: "",
      startDate: "",
      endDate: "",
    },
  ]);

  const handleChange = (
    index: number,
    field: keyof EducationEntry,
    value: string
  ) => {
    const updated = [...educationList];
    updated[index][field] = value;
    setEducationList(updated);
  };

  const addEducation = () => {
    setEducationList([
      ...educationList,
      {
        institution: "",
        degree: "",
        location: "",
        startDate: "",
        endDate: "",
      },
    ]);
  };

  const removeEducation = (index: number) => {
    const updated = [...educationList];
    updated.splice(index, 1);
    setEducationList(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(educationList);
  };

  const formatDuration = (startDate: string, endDate: string) => {
    if (!startDate) return "";

    const start = new Date(startDate);
    const startYear = start.getFullYear();
    const startMonth = start.toLocaleString("default", { month: "short" });

    if (!endDate) {
      return `${startMonth} ${startYear} - Present`;
    }

    const end = new Date(endDate);
    const endYear = end.getFullYear();
    const endMonth = end.toLocaleString("default", { month: "short" });

    return `${startMonth} ${startYear} - ${endMonth} ${endYear}`;
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <h2 className={styles.formTitle}>Education History</h2>

      {educationList.map((edu, index) => (
        <div key={index} className={styles.educationItem}>
          <div className={styles.educationHeader}>
            <span className={styles.educationNumber}>
              Education #{index + 1}
            </span>
            {educationList.length > 1 && (
              <button
                type="button"
                className={`${styles.button} ${styles.dangerButton}`}
                onClick={() => removeEducation(index)}
              >
                Remove
              </button>
            )}
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.inputLabel}>Institution</label>
            <input
              type="text"
              className={styles.inputField}
              placeholder="University or school name (e.g., Harvard University)"
              value={edu.institution}
              onChange={(e) =>
                handleChange(index, "institution", e.target.value)
              }
            />
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.inputLabel}>Degree/Certificate</label>
            <input
              type="text"
              className={styles.inputField}
              placeholder="Degree earned (e.g., Bachelor of Science in Computer Science)"
              value={edu.degree}
              onChange={(e) => handleChange(index, "degree", e.target.value)}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.inputLabel}>Location</label>
            <input
              type="text"
              className={styles.inputField}
              placeholder="City, State/Province, Country (e.g., Cambridge, MA, USA)"
              value={edu.location}
              onChange={(e) => handleChange(index, "location", e.target.value)}
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formColumn}>
              <label className={styles.inputLabel}>Start Date</label>
              <input
                type="date"
                className={styles.dateField}
                value={edu.startDate}
                onChange={(e) =>
                  handleChange(index, "startDate", e.target.value)
                }
              />
            </div>

            <div className={styles.formColumn}>
              <label className={styles.inputLabel}>End Date</label>
              <input
                type="date"
                className={styles.dateField}
                value={edu.endDate}
                onChange={(e) => handleChange(index, "endDate", e.target.value)}
              />
            </div>
          </div>

          <div className={styles.durationText}>
            {formatDuration(edu.startDate, edu.endDate)}
          </div>
        </div>
      ))}

      <div className={styles.formActions}>
        <button
          type="button"
          className={`${styles.button} ${styles.primaryButton}`}
          onClick={addEducation}
        >
          + Add Education
        </button>

        <button
          type="submit"
          className={`${styles.button} ${styles.submitButton}`}
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default EducationForm;
