import React from "react";
import styles from "./Education.module.css";

interface EducationEntry {
  institution: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
}

interface EducationProps {
  educationList: EducationEntry[];
}
const formatDuration = (start: string, end: string): string => {
  if (!start || !end) return "";
  const startDate = new Date(start);
  const endDate = new Date(end);

  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
  };
  const startStr = startDate.toLocaleDateString("en-US", options);
  const endStr = endDate.toLocaleDateString("en-US", options);

  return `${startStr} – ${endStr}`;
};

const Education: React.FC<EducationProps> = ({ educationList }) => (
  <div>
    <div className={styles.sectionTitle}>Education</div>
    {educationList.map((edu, index) => (
      <div key={index} className={styles.educationItem}>
        <div className={styles.educationHeader}>
          <span>{edu.institution}</span>
          <span>{formatDuration(edu.startDate, edu.endDate)}</span>
        </div>
        <div className={styles.educationDegree}>
          {edu.degree}, {edu.location}
        </div>
      </div>
    ))}
  </div>
);

export default Education;
