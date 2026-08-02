import "./styles.css";
import Header from "../components/resume/Header";
import ProfessionalSummary from "../components/resume/ProfessionalSummary";
import Skills from "../components/resume/Skills";
import Experience from "../components/resume/Experience";
import Projects from "../components/resume/Projects";
import Education from "../components/resume/Education";

import { FaLinkedin, FaGithub, FaGlobe } from "react-icons/fa";

const summaryData =
  "Full-stack developer with 3 years of experience in JavaScript, React.js, TypeScript, and CSS. Skilled in building scalable apps, RESTful APIs, TDD, and accessibility standards. Familiar with Docker, quick to learn, and a proactive team player focused on delivering high-quality software and achieving project success.";

const skillsData = {
  Frontend: [
    "React.js",
    "TypeScript",
    "Redux",
    "React Query",
    "HTML/CSS",
    "Tailwind CSS",
    "Bootstrap",
    "JavaScript",
    "Webpack",
  ],
  Backend: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT"],
  Tools: ["Git", "VS Code", "Postman"],
  "Other Skills": ["RESTful APIs", "CI/CD Pipelines", "Agile Development"],
};

const experienceData = [
  {
    title: "Senior System Engineer",
    date: "Jan 2024 - Present",
    company: "Infosys pvt. ltd.",
    location: "Pune, India",
    responsibilities: [
      "Designed and implemented dynamic user interfaces for a UK-based healthcare client project using React JS.",
      "Ensured compliance with WCAG 2.2, improving usability for all users.",
      "Utilized Azure DevOps and Agile methodologies for team collaboration and development.",
      "Improved performance by writing reusable code and implementing Webpack.",
    ],
  },
  {
    title: "System Engineer",
    date: "Nov 2021 - Dec 2023",
    company: "Infosys pvt. ltd.",
    location: "Pune, India",
    responsibilities: [
      "Completed intensive training in SQL, Node.js, and React.js.",
      "Developed APIs for the Organization Calendar project using Node.js and Express.",
      "Optimized PWAs for performance and offline accessibility.",
    ],
  },
];

const projectData = [
  {
    title: "Vehicle Tracking",
    technologies: "Node, Express.js, REST API, MongoDB",
    highlights: [
      "Developed a REST API for tracking vehicle ownership details and visit purposes.",
      "Leveraged MongoDB for seamless database integration.",
    ],
  },
  {
    title: "Food Ordering Application",
    technologies: "React.js, Node, Express.js, REST API, MongoDB",
    highlights: [
      "Used the MERN stack to develop a feature-rich Food Ordering Application.",
      "Implemented secure payment functionality using Stripe.",
    ],
  },
];

const educationData = [
  {
    institution: "GLA University, Mathura",
    degree: "Bachelor of Technology in Computer Science",
    location: "Mathura, UP, India",
    duration: "Aug 2018 - May 2022",
  },
  // Add more entries as needed
];

const App = () => (
  <div className="container">
    <Header
      fullName="RAHUL KUMAR"
      designation="Frontend Developer at Infosys"
      phoneNumber="+91 7004627184"
      email="rahul319sinha@gmail.com"
      contactLinks={[
        {
          label: "rahul-kumar",
          url: "https://www.linkedin.com/in/rahul-kumar-5aa834171/",
          icon: FaLinkedin,
        },
        {
          label: "rahul-kumar",
          url: "https://github.com/RaHuL342319",
          icon: FaGithub,
        },
        // { label: "Portfolio", url: "https://flutterpath.com", icon: FaGlobe },
      ]}
    />
    <ProfessionalSummary summary={summaryData} />
    <Skills skillsData={skillsData} />
    <Experience experiences={experienceData} />
    <Projects projects={projectData} />
    <Education educationList={educationData} />
  </div>
);

export default App;
