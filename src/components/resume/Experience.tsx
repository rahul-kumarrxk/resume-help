import React from "react";

interface ExperienceEntry {
  title: string;
  date: string;
  company: string;
  location: string;
  responsibilities: string[];
}

interface ExperienceProps {
  experiences: ExperienceEntry[];
}

const Experience: React.FC<ExperienceProps> = ({ experiences }) => (
  <div>
    <div className="section-title">Experience</div>
    {experiences.map((exp, index) => (
      <div className="experience-item" key={index}>
        <div className="job-header">
          <span>{exp.title}</span>
          <span>{exp.date}</span>
        </div>
        <div className="job-details">
          <i>{exp.company}</i>
          <i>{exp.location}</i>
        </div>
        <ul className="list">
          {exp.responsibilities.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export default Experience;
