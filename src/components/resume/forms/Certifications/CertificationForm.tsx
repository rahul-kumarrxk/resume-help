import React, { useState } from "react";
import { Certification } from "./Certification";
import styles from "./CertificationForm.module.css";

interface Props {
  onSubmit: (data: Certification[]) => void;
}

const CertificationForm: React.FC<Props> = ({ onSubmit }) => {
  const [certs, setCerts] = useState<Certification[]>([
    { title: "", issuer: "", issueDate: "", credentialLink: "" },
  ]);

  const handleChange = (
    index: number,
    field: keyof Certification,
    value: string
  ) => {
    const updated = [...certs];
    updated[index][field] = value;
    setCerts(updated);
  };

  const addCertificate = () => {
    setCerts([
      ...certs,
      { title: "", issuer: "", issueDate: "", credentialLink: "" },
    ]);
  };

  const removeCertificate = (index: number) => {
    const updated = [...certs];
    updated.splice(index, 1);
    setCerts(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(certs);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      <h3 className={styles.formTitle}>Certifications</h3>

      {certs.map((cert, index) => (
        <div key={index} className={styles.certificationItem}>
          <div className={styles.inputRow}>
            <input
              type="text"
              placeholder="Certificate Title"
              value={cert.title}
              onChange={(e) => handleChange(index, "title", e.target.value)}
              className={styles.input}
              required
            />
            <input
              type="text"
              placeholder="Issued By"
              value={cert.issuer}
              onChange={(e) => handleChange(index, "issuer", e.target.value)}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.inputRow}>
            <input
              type="date"
              placeholder="Issue Date"
              value={cert.issueDate}
              onChange={(e) => handleChange(index, "issueDate", e.target.value)}
              className={styles.dateInput}
              required
            />
            <input
              type="url"
              placeholder="Credential Link (optional)"
              value={cert.credentialLink}
              onChange={(e) =>
                handleChange(index, "credentialLink", e.target.value)
              }
              className={styles.input}
            />
          </div>

          {certs.length > 1 && (
            <div className={styles.buttonRow}>
              <button
                type="button"
                onClick={() => removeCertificate(index)}
                className={styles.danger}
              >
                Remove Certification
              </button>
            </div>
          )}
        </div>
      ))}

      <div className={styles.buttonRow}>
        <button
          type="button"
          onClick={addCertificate}
          className={styles.addButton}
        >
          <span className={styles.addIcon}>+</span> Add Another Certification
        </button>
        <button type="submit" className={styles.submitButton}>
          Submit Certifications
        </button>
      </div>
    </form>
  );
};

export default CertificationForm;
