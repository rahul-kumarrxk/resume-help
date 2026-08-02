import React, { useState } from "react";
import styles from "./SkillsForm.module.css";

type SkillsFormProps = {
  onSubmit: (skillsData: { [category: string]: string[] }) => void;
};

const SkillsForm: React.FC<SkillsFormProps> = ({ onSubmit }) => {
  const [skillsData, setSkillsData] = useState<
    { category: string; skills: string }[]
  >([{ category: "", skills: "" }]);

  const handleChange = (
    index: number,
    field: "category" | "skills",
    value: string
  ) => {
    const updated = [...skillsData];
    updated[index][field] = value;
    setSkillsData(updated);
  };

  const addSkillCategory = () => {
    setSkillsData([...skillsData, { category: "", skills: "" }]);
  };

  const removeSkillCategory = (index: number) => {
    const updated = [...skillsData];
    updated.splice(index, 1);
    setSkillsData(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedData: { [category: string]: string[] } = {};

    skillsData.forEach(({ category, skills }) => {
      if (category && skills) {
        formattedData[category] = skills
          .split(",")
          .map((skill) => skill.trim());
      }
    });

    onSubmit(formattedData);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2>Skills</h2>
      {skillsData.map((item, index) => (
        <div key={index} className={styles.formGroup}>
          <input
            type="text"
            placeholder="Skill Category (e.g., Frontend)"
            value={item.category}
            onChange={(e) => handleChange(index, "category", e.target.value)}
            className={styles.input}
          />
          <input
            type="text"
            placeholder="Skills (comma separated)"
            value={item.skills}
            onChange={(e) => handleChange(index, "skills", e.target.value)}
            className={styles.input}
          />
          {skillsData.length > 1 && (
            <button
              type="button"
              onClick={() => removeSkillCategory(index)}
              className={styles.removeButton}
            >
              Remove
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={addSkillCategory}
        className={styles.addButton}
      >
        Add Another Category
      </button>
      <button type="submit" className={styles.submitButton}>
        Submit Skills
      </button>
    </form>
  );
};

export default SkillsForm;
