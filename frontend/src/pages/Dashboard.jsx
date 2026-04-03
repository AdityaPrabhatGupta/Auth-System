import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { window.location.href = "/"; return; }
    axios.get("http://localhost:5000/api/auth/profile", {
      headers: { Authorization: token },
    })
    .then((res) => setUser(res.data))
    .catch(() => {
      localStorage.removeItem("token");
      window.location.href = "/";
    });
  }, []);

  const logout = () => { localStorage.removeItem("token"); window.location.href = "/"; };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">

        
        <h2>Welcome, {user ? user.name : "..."}! 👋</h2>
        <p>You are successfully logged in.</p>

        
        <button
          className="btn btn-primary"
          style={{ width: "auto", marginBottom: "16px" }}
          onClick={() => setShowProfile(!showProfile)}
        >
          {showProfile ? "Hide Profile" : "View Profile"}
        </button>

        
        {showProfile && user && (
          <div className="profile-info">
            <p>Name: <span>{user.name}</span></p>
            <p style={{ marginTop: "8px" }}>Email: <span>{user.email}</span></p>
          </div>
        )}

        <br />
        <button className="btn btn-danger" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}