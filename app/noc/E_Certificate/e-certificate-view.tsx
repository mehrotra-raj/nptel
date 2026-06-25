"use client";

import { CERTIFICATE_URL } from "@/lib/domains";

export { CERTIFICATE_URL };

export default function ECertificateView() {
  return (
    <center
      style={{
        position: "absolute",
        top: "40%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "100%",
      }}
    >
      <a
        href="https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs107/Course/NPTEL25CS107S145870109510343109.pdf"
        onClick={(e) => {
          e.preventDefault();
          // Open the local dummy PDF route instead of the real URL
          window.location.href = "/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs107/Course/NPTEL25CS107S145870109510343109.pdf";
        }}
        style={{
          color: "white",
          backgroundColor: "#3070bf",
          padding: "10px 20px",
          borderRadius: "8px",
          textDecoration: "none",
          display: "inline-block",
          width: "156px",
          fontFamily: '"Times New Roman", Times, serif',
          fontSize: "16px",
        }}
      >
        Course Certificate
      </a>
    </center>
  );
}
