import React from "react";

interface EducationEntry {
  institution: string;
  degree: string;
  location: string;
  duration: string;
}

interface EducationProps {
  educationList: EducationEntry[];
}

const Education: React.FC<EducationProps> = ({ educationList }) => (
  <div>
    <div className="section-title">Education</div>
    {educationList.map((edu, index) => (
      <div key={index} className="education-item">
        <div className="education-header">
          <span>{edu.institution}</span>
          <span>{edu.duration}</span>
        </div>
        <div className="education-degree">
          {edu.degree}, {edu.location}
        </div>
      </div>
    ))}
  </div>
);

export default Education;
