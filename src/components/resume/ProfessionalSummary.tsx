import React from "react";

interface ProfessionalSummaryProps {
  summary: string;
}

const ProfessionalSummary: React.FC<ProfessionalSummaryProps> = ({
  summary,
}) => (
  <div>
    <div className="section-title">Professional Summary</div>
    <p className="professional-summary">{summary}</p>
  </div>
);

export default ProfessionalSummary;
