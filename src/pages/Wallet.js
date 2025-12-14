// src/pages/Wallet.js
import Header from "../components/Header";
import "./Wallet.css";

export default function Wallet() {
  const skills = [
    { name: "Excel Basics", date: "Dec 12, 2025" },
    { name: "Public Speaking", date: "Dec 10, 2025" },
    { name: "Guitar Chords", date: "Dec 11, 2025" },
    { name: "Python Programming", date: "Dec 08, 2025" },
    { name: "Digital Marketing", date: "Dec 05, 2025" },
  ];

  return (
    <>
      <Header />

      <div className="wallet-container">
        <div className="wallet-header">
          <h1 className="wallet-title">My Skill Wallet</h1>
          <p className="wallet-subtitle">
            A collection of skills you've mastered through tutoring sessions. Each card represents knowledge you've earned and a step in your learning journey.
          </p>
        </div>

        {skills.length > 0 ? (
          <div className="skills-grid">
            {skills.map((skill, idx) => (
              <div key={idx} className="skill-card">
                <div className="skill-icon">🏆</div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-date">Earned on {skill.date}</p>
                <div className="badge-ribbon">Certified Skill</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="empty-text">Your Skill Wallet is empty.</p>
            <p className="empty-hint">Book a session with a tutor to start building your collection!</p>
          </div>
        )}
      </div>
    </>
  );
}