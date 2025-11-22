// server/pages/Signup.jsx
import { useState } from "react";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await fetch("http://localhost:3000/auth/signup", {

        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.error || "Signup failed");
        return;
      }

      setMsg("Account created! You can now sign in.");
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      setMsg("Network error");
    }
  };

  return (
    <div className="page-center">
      <div className="card">
        <h2>Sign Up</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="form-field">
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {msg && (
            <p className={msg.includes("created") ? "success-text" : "error-text"}>
              {msg}
            </p>
          )}

          <button type="submit" className="button-primary">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
