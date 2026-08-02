import React, { useState } from "react";
import styles from "./HeaderForm.module.css";

type ContactLinkInput = {
  label: string;
  url: string;
  icon: string;
};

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

type HeaderFormProps = {
  onSubmit: (data: HeaderData) => void;
};

const HeaderForm: React.FC<HeaderFormProps> = ({ onSubmit }) => {
  const [fullName, setFullName] = useState("");
  const [designation, setDesignation] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [contactLinks, setContactLinks] = useState<ContactLinkInput[]>([
    { label: "", url: "", icon: "" },
  ]);

  // Import icons directly in the component to avoid import issues
  const iconOptions = [
    { name: "LinkedIn", value: "FaLinkedin" },
    { name: "GitHub", value: "FaGithub" },
    { name: "Website", value: "FaGlobe" },
  ];

  const handleContactLinkChange = (
    index: number,
    field: keyof ContactLinkInput,
    value: string
  ) => {
    const updatedLinks = [...contactLinks];
    updatedLinks[index][field] = value;
    setContactLinks(updatedLinks);
  };

  const addContactLink = () => {
    setContactLinks([...contactLinks, { label: "", url: "", icon: "" }]);
  };

  const removeContactLink = (index: number) => {
    if (contactLinks.length > 1) {
      const updatedLinks = [...contactLinks];
      updatedLinks.splice(index, 1);
      setContactLinks(updatedLinks);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // We'll handle the icon mapping in the parent component
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const formattedLinks: any = contactLinks
      .filter((link) => link.label && link.url && link.icon)
      .map((link) => ({
        label: link.label,
        url: link.url,
        icon: link.icon,
      }));

    onSubmit({
      fullName,
      designation,
      phoneNumber,
      email,
      contactLinks: formattedLinks,
    });
  };

  return (
    <div className={styles.headerFormContainer}>
      <h2 className={styles.formTitle}>Personal Profile Information</h2>
      <form onSubmit={handleSubmit} className={styles.headerForm}>
        <div className={styles.formSection}>
          <h3 className={styles.sectionTitle}>Basic Information</h3>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="designation">Designation</label>
              <input
                id="designation"
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="Software Engineer"
                required
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                id="phoneNumber"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+1 (555) 123-4567"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john.doe@example.com"
                required
              />
            </div>
          </div>
        </div>

        <div className={styles.formSection}>
          <h3 className={styles.sectionTitle}>Contact Links</h3>
          <div className={styles.contactLinksContainer}>
            {contactLinks.map((link, index) => (
              <div key={index} className={styles.contactLinkItem}>
                <div className={styles.contactLinkFields}>
                  <div className={styles.formGroup}>
                    <label htmlFor={`label-${index}`}>Label</label>
                    <input
                      id={`label-${index}`}
                      type="text"
                      value={link.label}
                      onChange={(e) =>
                        handleContactLinkChange(index, "label", e.target.value)
                      }
                      placeholder="LinkedIn"
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor={`url-${index}`}>URL</label>
                    <input
                      id={`url-${index}`}
                      type="url"
                      value={link.url}
                      onChange={(e) =>
                        handleContactLinkChange(index, "url", e.target.value)
                      }
                      placeholder="https://linkedin.com/in/johndoe"
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor={`icon-${index}`}>Icon</label>
                    <select
                      id={`icon-${index}`}
                      value={link.icon}
                      onChange={(e) =>
                        handleContactLinkChange(index, "icon", e.target.value)
                      }
                      required
                    >
                      <option value="">Select an icon</option>
                      {iconOptions.map((icon) => (
                        <option key={icon.value} value={icon.value}>
                          {icon.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.removeLinkBtn}
                  onClick={() => removeContactLink(index)}
                  disabled={contactLinks.length === 1}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            className={styles.addLinkBtn}
            onClick={addContactLink}
          >
            Add Another Contact Link
          </button>
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.submitBtn}>
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default HeaderForm;
