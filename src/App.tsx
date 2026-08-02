import React, { useState } from "react";
import HeaderForm from "./components/resume/forms/Header/HeaderForm";
import ProfessionalSummaryForm from "./components/resume/forms/ProfessionalSummary/ProfessionalSummaryForm";
import SkillsForm from "./components/resume/forms/Skills/SkillsForm";
import ExperienceForm from "./components/resume/forms/Experience/ExperienceForm";
import ProjectsForm from "./components/resume/forms/Proj/ProjectsForm";
import EducationForm from "./components/resume/forms/Education/EducationForm";
import CertificationForm from "./components/resume/forms/Certifications/CertificationForm";
import CertificationPreview from "./components/resume/forms/Certifications/CertificationPreview";
import Header from "./components/resume/forms/Header/Header";
import ProfessionalSummary from "./components/resume/forms/ProfessionalSummary/ProfessionalSummary";
import Skills from "./components/resume/forms/Skills/Skills";
import Experience from "./components/resume/forms/Experience/Experience";
import Projects from "./components/resume/forms/Proj/Projects";
import Education from "./components/resume/forms/Education/Education";
import { Certification } from "./components/resume/forms/Certifications/Certification";
import "./App.css";

type Step =
  | "header"
  | "summary"
  | "skills"
  | "experience"
  | "projects"
  | "education"
  | "certification"
  | "preview";

type ContactLink = {
  label: string;
  url: string;
  icon: React.ElementType;
};

type HeaderData = {
  fullName: string;
  designation: string;
  phoneNumber: string;
  email: string;
  contactLinks: ContactLink[];
};

type SummaryData = {
  summary: string;
};

type Project = {
  title: string;
  technologies: string;
  highlights: string[];
};

type ExperienceEntry = {
  title: string;
  date: string;
  company: string;
  location: string;
  responsibilities: string[];
};

type EducationEntry = {
  institution: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
};

const App: React.FC = () => {
  const [step, setStep] = useState<Step>("header");

  const [headerData, setHeaderData] = useState<HeaderData | null>(null);
  const [summaryData, setSummaryData] = useState<SummaryData | null>(null);
  const [skillsData, setSkillsData] = useState<{
    [category: string]: string[];
  }>({});
  const [experienceData, setExperienceData] = useState<ExperienceEntry[]>([]);
  const [projectsData, setProjectsData] = useState<Project[]>([]);
  const [educationData, setEducationData] = useState<EducationEntry[]>([]);
  const [certificationData, setCertificationData] = useState<Certification[]>(
    []
  );
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [fullData, setFullData] = useState<any>();

  if (step === "preview") {
    const collectedData = {
      headerData,
      summaryData,
      skillsData,
      experienceData,
      projectsData,
      educationData,
      certificationData,
    };
    setFullData(collectedData);
  }
  console.log("fullData", fullData);

  const handleSkip = () => {
    const steps: Step[] = [
      "header",
      "summary",
      "skills",
      "experience",
      "projects",
      "education",
      "certification",
      "preview",
    ];
    const currentIndex = steps.indexOf(step);
    setStep(steps[currentIndex + 1]);
  };

  return (
    <div className="container">
      <div>
        {step === "header" && (
          <>
            <HeaderForm
              onSubmit={(data) => {
                setHeaderData(data);
                setStep("summary");
              }}
            />
            <button onClick={handleSkip}>Skip</button>
          </>
        )}

        {step === "summary" && (
          <>
            <ProfessionalSummaryForm
              initialSummary={summaryData?.summary || ""}
              onSubmit={(data) => {
                setSummaryData(data);
                setStep("skills");
              }}
            />
            <button onClick={handleSkip}>Skip</button>
          </>
        )}

        {step === "skills" && (
          <>
            <SkillsForm
              onSubmit={(data) => {
                setSkillsData(data);
                setStep("experience");
              }}
            />
            <button onClick={handleSkip}>Skip</button>
          </>
        )}

        {step === "experience" && (
          <>
            <ExperienceForm
              onSubmit={(data: ExperienceEntry[]) => {
                setExperienceData(data);
                setStep("projects");
              }}
            />
            <button onClick={handleSkip}>Skip</button>
          </>
        )}

        {step === "projects" && (
          <>
            <ProjectsForm
              onSubmit={(data: Project[]) => {
                setProjectsData(data);
                setStep("education");
              }}
            />
            <button onClick={handleSkip}>Skip</button>
          </>
        )}

        {step === "education" && (
          <>
            <EducationForm
              onSubmit={(data: EducationEntry[]) => {
                setEducationData(data);
                setStep("certification");
              }}
            />
            <button onClick={handleSkip}>Skip</button>
          </>
        )}

        {step === "certification" && (
          <>
            <CertificationForm
              onSubmit={(data: Certification[]) => {
                setCertificationData(data);
                setStep("preview");
              }}
            />
            <button onClick={handleSkip}>Skip</button>
          </>
        )}
      </div>

      <div>
        {/* {step === "preview" && ( */}
        <>
          {headerData && <Header {...headerData} />}
          {summaryData && <ProfessionalSummary summary={summaryData.summary} />}
          {Object.keys(skillsData).length > 0 && (
            <Skills skillsData={skillsData} />
          )}
          {experienceData.length > 0 && (
            <Experience experiences={experienceData} />
          )}
          {projectsData.length > 0 && <Projects projects={projectsData} />}
          {educationData.length > 0 && (
            <Education educationList={educationData} />
          )}
          {certificationData.length > 0 && (
            <CertificationPreview certifications={certificationData} />
          )}
        </>
        {/* )} */}
      </div>
    </div>
  );
};

export default App;
