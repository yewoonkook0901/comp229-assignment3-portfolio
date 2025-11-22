import React, { useEffect, useState } from "react";

function ProjectList() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:3000/api/projects", {
          headers: {
            Authorization: "Bearer " + token,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Failed to load projects");
          return;
        }

        setItems(data);
      } catch (err) {
        setError("Network error");
      }
    }

    load();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Projects</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {items.length === 0 && <p>No project records yet.</p>}

      <ul>
        {items.map((p) => (
          <li key={p._id}>
            <strong>{p.title}</strong> ({p.year})  
            <br />
            {p.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectList;
