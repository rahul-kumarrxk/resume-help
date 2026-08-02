import React from "react";
import styles from "./ProfessionalSummary.module.css";
interface ProfessionalSummaryProps {
  summary: string;
}

const ProfessionalSummary: React.FC<ProfessionalSummaryProps> = ({
  summary,
}) => (
  <div>
    <div className={styles.sectionTitle}>Professional Summary</div>
    <p className={styles.professionalSummary}>{summary}</p>
  </div>
);

export default ProfessionalSummary;
