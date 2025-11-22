// server/pages/AddEducation.jsx
import React, { useState } from "react";

function AddEducation() {
  const [school, setSchool] = useState("");
  const [degree, setDegree] = useState("");
  const [year, setYear] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    const token = localStorage.getItem("token");

    try {
      const res = await fetch("/api/education", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ school, degree, year }),
      });

      if (!res.ok) {
        setMsg("Failed to add education.");
        return;
      }

      setMsg("Education added successfully.");
      setSchool("");
      setDegree("");
      setYear("");
    } catch (err) {
      console.error(err);
      setMsg("Network error.");
    }
  };

  return (
    <div className="page-center">
      <div className="card">
        <h2>Add Education</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label>School</label>
            <input
              value={school}
              onChange={(e) => setSchool(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label>Degree</label>
            <input
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label>Year</label>
            <input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              required
            />
          </div>

          {msg && (
            <p className={msg.includes("success") ? "success-text" : "error-text"}>
              {msg}
            </p>
          )}

          <button type="submit" className="button-primary">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddEducation;
