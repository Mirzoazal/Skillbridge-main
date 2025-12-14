import Header from "../components/Header";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const upcomingSessions = [
    { id: 1, tutor: "Alice Johnson", skill: "Advanced Excel & VBA", time: "Dec 15, 10:00 AM" },
    { id: 2, tutor: "Bob Chen", skill: "Public Speaking Mastery", time: "Dec 16, 2:00 PM" },
  ];

  const learningTips = [
    "Prepare questions before each session for maximum value.",
    "Record key insights in your Skill Wallet after every lesson.",
    "Practice daily — even 10 minutes compounds fast.",
  ];

  const isLearner = user.role === "learner";

  const navigate = useNavigate();

useEffect(() => {
  if (!isLearner) {
    navigate("/TutorDashboard");
  }
}, [isLearner, navigate]);

  return (
    <>
      <Header />

      <div className="dashboard-container">
        <div className="welcome-section">
          <h1 className="welcome-title">
            Welcome back, <span className="user-name">{user.name || "Guest"}</span>!
          </h1>
          <p className="welcome-subtitle">
            {isLearner ? "Ready to level up your skills today?" : "Your students are waiting to learn from you."}
          </p>
        </div>

        <section className="quick-actions">
          <h2 className="section-title">Quick Actions</h2>
          <div className="actions-grid">
            {isLearner ? (
              <>
                <Link to="/search" className="action-card gradient-purple">
                  <div className="action-icon">Search</div>
                  <h3>Find a Tutor</h3>
                  <p>Browse experts and book instantly</p>
                  <span className="action-arrow">Go</span>
                </Link>

                <Link to="/wallet" className="action-card gradient-blue">
                  <div className="action-icon">Wallet</div>
                  <h3>Skill Wallet</h3>
                  <p>Track your learned & earned skills</p>
                  <span className="action-arrow">Go</span>
                </Link>

                <Link to="/profile" className="action-card gradient-green">
                  <div className="action-icon">Profile</div>
                  <h3>Your Profile</h3>
                  <p>Update info and showcase progress</p>
                  <span className="action-arrow">Go</span>
                </Link>
              </>
            ) : (
              <>
                <Link to="/TutorSession" className="action-card gradient-orange">
                  <div className="action-icon">Calendar</div>
                  <h3>Manage Sessions</h3>
                  <p>View and prepare for upcoming lessons</p>
                  <span className="action-arrow">Go</span>
                </Link>

                <Link to="/TutorEarnings" className="action-card gradient-pink">
                  <div className="action-icon">Earnings</div>
                  <h3>Earnings Dashboard</h3>
                  <p>Track income and session credits</p>
                  <span className="action-arrow">Go</span>
                </Link>

                <Link to="/profile" className="action-card gradient-indigo">
                  <div className="action-icon">Profile</div>
                  <h3>Tutor Profile</h3>
                  <p>Update availability and rates</p>
                  <span className="action-arrow">Go</span>
                </Link>
              </>
            )}
          </div>
        </section>

        <section className="upcoming-sessions">
          <h2 className="section-title">Upcoming Sessions</h2>
          <div className="sessions-card">
            {upcomingSessions.length > 0 ? (
              <div className="sessions-list">
                {upcomingSessions.map((session) => (
                  <div key={session.id} className="session-item">
                    <div className="session-dot"></div>
                    <div>
                      <strong>{session.skill}</strong> with {session.tutor}
                      <div className="session-time">{session.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty-text">No upcoming sessions — time to book one!</p>
            )}
          </div>
        </section>

        {isLearner && (
          <>
            <section className="learning-tips">
              <h2 className="section-title">Pro Learning Tips</h2>
              <div className="tips-grid">
                {learningTips.map((tip, i) => (
                  <div key={i} className="tip-card">
                    <div className="tip-number">{i + 1}</div>
                    <p>{tip}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="cta-section">
              <div className="cta-card">
                <h2>Ready to master a new skill?</h2>
                <p>Connect with an expert tutor and start learning today.</p>
                <Link to="/search" className="cta-button">
                  Browse All Tutors
                </Link>
              </div>
            </section>
          </>
        )}
      </div>
    </>
  );
}