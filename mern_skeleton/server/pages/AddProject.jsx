import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProject() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [year, setYear] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:3000/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ title, description, year: Number(year) }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to add project");
        return;
      }

      setSuccess("Project added!");
      setTimeout(() => navigate("/projects"), 1200);
    } catch (err) {
      setError("Network error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Project</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>

        <div>
          <label>Description: </label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div>

        <div>
          <label>Year: </label>
          <input type="number" value={year} onChange={(e) => setYear(e.target.value)} required />
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddProject;
