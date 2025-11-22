// server/pages/Contact.jsx
import React from "react";

function Contact() {
  return (
    // 外層：讓內容在畫面中間
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 內層：文字置中 */}
      <div style={{ textAlign: "center", maxWidth: "600px" }}>
        <h1>Contact Us</h1>
        <p>
          If you have any questions about your profile, education, or projects,
          you can send us a message here.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("This is a demo contact form.");
          }}
          style={{ marginTop: "20px" }}
        >
          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "block", marginBottom: "4px" }}>
              Name:
            </label>
            <input
              type="text"
              required
              style={{ width: "100%", padding: "6px" }}
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "block", marginBottom: "4px" }}>
              Email:
            </label>
            <input
              type="email"
              required
              style={{ width: "100%", padding: "6px" }}
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "block", marginBottom: "4px" }}>
              Message:
            </label>
            <textarea
              rows="4"
              required
              style={{ width: "100%", padding: "6px" }}
            ></textarea>
          </div>

          <button type="submit" style={{ padding: "6px 16px" }}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
