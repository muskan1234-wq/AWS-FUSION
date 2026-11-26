import React from "react";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";

function SocialIcons() {
  return (
    <div style={styles.container}>
      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/company/awsfusion/home/?viewAsMember=true"
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...styles.icon, backgroundColor: "#0A66C2" }}
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <FaLinkedin />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/917030043927"
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...styles.icon, backgroundColor: "#25D366" }}
        aria-label="WhatsApp"
        title="WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}

const styles = {
  container: {
    position: "fixed",
    right: "20px",
    bottom: "35px",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "12px",
    zIndex: 9999,
  },

  icon: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#ffffff",
    fontSize: "23px",
    textDecoration: "none",
    boxShadow: "0 3px 10px rgba(0,0,0,0.25)",
    transition: "all 0.3s ease",
  },
};

export default SocialIcons;