import React, { useState } from "react";
import styles from "./ProfessionalSummaryForm.module.css";

type ProfessionalSummaryData = {
  summary: string;
};

type ProfessionalSummaryFormProps = {
  onSubmit: (data: ProfessionalSummaryData) => void;
  initialSummary?: string;
};

const ProfessionalSummaryForm: React.FC<ProfessionalSummaryFormProps> = ({
  onSubmit,
  initialSummary = "",
}) => {
  const [summary, setSummary] = useState(initialSummary);
  const [charCount, setCharCount] = useState(initialSummary.length);

  const handleSummaryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setSummary(value);
    setCharCount(value.length);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit({ summary });
  };

  return (
    <div className={styles.summaryFormContainer}>
      <h2 className={styles.formTitle}>Professional Summary</h2>
      <form onSubmit={handleSubmit} className={styles.summaryForm}>
        <div className={styles.formSection}>
          <div className={styles.formGroup}>
            <label htmlFor="professional-summary">
              Write a compelling summary of your professional background,
              skills, and career objectives
            </label>
            <div className={styles.textareaWrapper}>
              <textarea
                id="professional-summary"
                value={summary}
                onChange={handleSummaryChange}
                className={styles.summaryTextarea}
                placeholder="Experienced software engineer with 5+ years of expertise in developing web applications using React and TypeScript. Passionate about creating user-friendly interfaces and solving complex problems with elegant solutions."
                rows={6}
                maxLength={500}
                required
              />
              <div className={styles.charCounter}>
                {charCount}/500 characters
              </div>
            </div>
            <div className={styles.helpText}>
              <p>Tips for a great professional summary:</p>
              <ul>
                <li>Keep it concise (2-4 sentences recommended)</li>
                <li>Highlight your most relevant skills and experiences</li>
                <li>Include your years of experience and key achievements</li>
                <li>Tailor it to the job you're applying for</li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.submitBtn}>
            Save Summary
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfessionalSummaryForm;
