import React from "react";

const Contact = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Contact Us</h2>
      <p>Have questions? Fill out our form below or reach out directly.</p>
      <form
        onSubmit={(e) => e.preventDefault()}
        style={{
          display: "flex",
          flexDirection: "column",
          maxWidth: "300px",
          gap: "10px",
        }}
      >
        <input type="text" placeholder="Your Name" />
        <textarea placeholder="Your Message" rows="4" />
        <button type="submit" style={{ padding: "8px", cursor: "pointer" }}>
          Send
        </button>
      </form>
    </div>
  );
};

export default Contact;
