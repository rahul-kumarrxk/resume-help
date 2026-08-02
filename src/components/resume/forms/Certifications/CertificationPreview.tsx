import React from "react";
import styles from "./Certification.module.css";
import { Certification } from "./Certification";

interface Props {
  certifications: Certification[];
}

const CertificationPreview: React.FC<Props> = ({ certifications }) => {
  if (certifications.length === 0) return null;

  return (
    <div>
      <div className={styles.sectionTitle}>Certifications</div>

      {certifications.map((cert, index) => (
        <div key={index} style={{ marginBottom: "0.5rem" }}>
          <strong>{cert.title}</strong> – {cert.issuer} ({cert.issueDate})
          {cert.credentialLink && (
            <>
              {" "}
              |{" "}
              <a
                href={cert.credentialLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Certificate
              </a>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default CertificationPreview;
