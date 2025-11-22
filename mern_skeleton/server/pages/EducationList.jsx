// server/pages/EducationList.jsx
import React, { useEffect, useState } from "react";

function EducationList() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("/api/education", {
      headers: {
        Authorization: "Bearer " + token,
      },
    })
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => {
        console.error(err);
        setError("Failed to load education list.");
      });
  }, []);

  return (
    <div className="page-center">
      <div className="card-wide">
        <h2>Education List</h2>

        {error && <p className="error-text">{error}</p>}
        {items.length === 0 && !error && <p>No education found.</p>}

        {items.length > 0 && (
          <ul>
            {items.map((e) => (
              <li key={e._id}>
                {e.school} — {e.degree} ({e.year})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default EducationList;
