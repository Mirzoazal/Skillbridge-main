import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("learner");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }
    localStorage.setItem("user", JSON.stringify({ name: name.trim(), role }));
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1 className="logo">SkillBridge</h1>
        <p className="subtitle">Learn or teach — your journey starts here</p>

      
        <p className="intro-text">
          SkillBridge is a peer-to-peer learning platform where you can <strong>learn new skills</strong> from experienced tutors 
          or <strong>share your expertise</strong> to help others grow. No complicated sign-up — just enter your name and choose your role to get started!
        </p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
          />

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="learner">I'm a Learner</option>
            <option value="tutor">I'm a Tutor</option>
          </select>

          <button type="submit">Continue</button>
        </form>

        <p className="footer-note">
          No account needed — just tell us who you are
        </p>
      </div>
    </div>
  );
}