import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      setError("All fields are required");
      return;
    }
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch (err) {
      console.log(err);
      setError("Invalid email or password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        {error && <p className="message error">{error}</p>}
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
        <button className="btn btn-primary" onClick={handleLogin}>Login</button>
        <div className="auth-footer">
          Don't have an account? <a href="/register">Register</a>
        </div>
      </div>
    </div>
  );
}   