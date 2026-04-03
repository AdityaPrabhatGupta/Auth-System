import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      setError("");
      setSuccess("Registered successfully! Redirecting...");
      setTimeout(() => (window.location.href = "/"), 1500);
    } catch (err) {
      console.log(err);
      setError("Registration failed. Email may already be in use.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        {error && <p className="message error">{error}</p>}
        {success && <p className="message success">{success}</p>}
        <div className="form-group">
          <label>Name</label>
          <input type="text" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type={showPassword ? "text" : "password"} placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <span style={{ fontSize: "0.8rem", cursor: "pointer", color: "#4f46e5" }} onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide password" : "Show password"}
          </span>
        </div>
        <button className="btn btn-primary" onClick={handleRegister}>Register</button>
        <div className="auth-footer">
          Already have an account? <a href="/">Login</a>
        </div>
      </div>
    </div>
  );
}