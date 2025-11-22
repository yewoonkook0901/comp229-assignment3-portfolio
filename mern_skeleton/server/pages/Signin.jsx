// server/pages/Signin.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
     const res = await fetch("http://localhost:3000/auth/signup", {

        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("userRole", data.user.role || "user");
      localStorage.setItem("userName", data.user.name || "");

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Network error, please try again.");
    }
  };

  return (
    <div className="page-center">
      <div className="card">
        <h2>Sign In</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="button-primary">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signin;
