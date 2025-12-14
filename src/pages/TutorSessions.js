
import Header from "../components/TutorHeader";
import "./TutorSessions.css";

export default function TutorSessions() {
  const upcomingSessions = [
    { id: 1, learner: "Emma Wilson", skill: "Advanced Excel & VBA", time: "Dec 15, 10:00 AM", duration: "15 min" },
    { id: 2, learner: "Liam Chen", skill: "Public Speaking Mastery", time: "Dec 16, 2:00 PM", duration: "15 min" },
    { id: 3, learner: "Sophia Martinez", skill: "Guitar Chords", time: "Dec 17, 11:30 AM", duration: "15 min" },
  ];

  const pastSessions = [
    { learner: "Noah Kim", skill: "Python Programming", time: "Dec 12, 3:00 PM", rating: 5 },
    { learner: "Ava Patel", skill: "Digital Marketing", time: "Dec 10, 9:00 AM", rating: 4.8 },
  ];

  return (
    <>
      <Header />

      <div className="tutor-sessions-container">
        <div className="tutor-header">
          <h1 className="tutor-title">Manage Sessions</h1>
          <p className="tutor-subtitle">
            View and prepare for your upcoming tutoring sessions. Past sessions help you track your impact.
          </p>
        </div>

        <section className="sessions-section">
          <h2 className="section-heading">Upcoming Sessions</h2>
          {upcomingSessions.length > 0 ? (
            <div className="sessions-grid">
              {upcomingSessions.map((session) => (
                <div key={session.id} className="session-card upcoming">
                  <div className="session-info">
                    <h3 className="learner-name">{session.learner}</h3>
                    <p className="skill">{session.skill}</p>
                    <p className="time">{session.time} • {session.duration}</p>
                  </div>
                  <button className="prepare-btn">Prepare Materials</button>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-text">No upcoming sessions — your calendar is open!</p>
          )}
        </section>

        <section className="sessions-section">
          <h2 className="section-heading">Past Sessions</h2>
          {pastSessions.length > 0 ? (
            <div className="sessions-grid">
              {pastSessions.map((session, idx) => (
                <div key={idx} className="session-card past">
                  <div className="session-info">
                    <h3 className="learner-name">{session.learner}</h3>
                    <p className="skill">{session.skill}</p>
                    <p className="time">{session.time}</p>
                  </div>
                  <div className="rating-display">
                    <span className="stars">{'★'.repeat(Math.floor(session.rating))}{'☆'.repeat(5 - Math.floor(session.rating))}</span>
                    <span className="rating-value">{session.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-text">No past sessions yet.</p>
          )}
        </section>
      </div>
    </>
  );
}