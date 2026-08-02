import React from "react";
import styles from "./Header.module.css";

type ContactLink = {
  label: string;
  url: string;
  icon: React.ElementType;
};

type HeaderProps = {
  fullName: string;
  designation: string;
  phoneNumber: string;
  email: string;
  contactLinks: ContactLink[];
};

import {
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaGlobe,
} from "react-icons/fa";

const Header: React.FC<HeaderProps> = ({
  fullName,
  designation,
  phoneNumber,
  email,
  contactLinks = [],
}) => (
  <div className={styles.header}>
    <h1>{fullName}</h1>
    <div className={styles.currentDesignation}>{designation}</div>
    <div className={styles.contactInfo}>
      <span>
        <FaPhoneAlt style={{ verticalAlign: "middle", marginRight: "4px" }} />
        {phoneNumber}
      </span>
      {" | "}
      <span>
        <FaEnvelope style={{ verticalAlign: "middle", marginRight: "4px" }} />
        <a href={`mailto:${email}`}>{email}</a>
      </span>
      {contactLinks.map((link, index) => (
        <span key={index}>
          {" | "}
          <a href={link.url} target="_blank" rel="noopener noreferrer">
            {/* {console.log(link.icon === "FaLinkedin")} */}
            {link.icon === "FaLinkedin" && (
              <FaLinkedin
                style={{ verticalAlign: "middle", marginRight: "4px" }}
              />
            )}
            {link.icon === "FaGithub" && (
              <FaGithub
                style={{ verticalAlign: "middle", marginRight: "4px" }}
              />
            )}
            {link.icon === "FaGlobe" && (
              <FaGlobe
                style={{ verticalAlign: "middle", marginRight: "4px" }}
              />
            )}
            {link.label}
          </a>
        </span>
      ))}
    </div>
  </div>
);

export default Header;
