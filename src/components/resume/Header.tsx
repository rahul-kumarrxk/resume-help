import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { IconType } from "react-icons";

interface ContactLink {
  label: string;
  url: string;
  icon?: IconType;
}

interface HeaderProps {
  fullName: string;
  designation: string;
  phoneNumber: string;
  email: string;
  contactLinks?: ContactLink[];
}

const Header: React.FC<HeaderProps> = ({
  fullName,
  designation,
  phoneNumber,
  email,
  contactLinks = [],
}) => (
  <div className="header">
    <h1>{fullName}</h1>
    <div className="current-designation">{designation}</div>
    <div className="contact-info">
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
            {link.icon && (
              <link.icon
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
