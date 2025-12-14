
import Header from "../components/TutorHeader";
import "./TutorEarnings.css";

export default function TutorEarnings() {
  const totalCredits = 48;
  const thisMonth = 12;
  const pendingPayout = 8;

  const recentActivity = [
    { date: "Dec 12", learner: "Emma Wilson", skill: "Advanced Excel", credits: 4 },
    { date: "Dec 10", learner: "Liam Chen", skill: "Public Speaking", credits: 4 },
    { date: "Dec 08", learner: "Noah Kim", skill: "Python Programming", credits: 4 },
  ];

  return (
    <>
      <Header />

      <div className="earnings-container">
        <div className="earnings-header">
          <h1 className="earnings-title">Earnings Dashboard</h1>
          <p className="earnings-subtitle">
            Track credits earned from teaching. Credits represent skills you've shared with learners.
          </p>
        </div>

        <div className="stats-overview">
          <div className="stat-card">
            <h3>Total Credits Earned</h3>
            <div className="stat-big">{totalCredits}</div>
          </div>
          <div className="stat-card">
            <h3>This Month</h3>
            <div className="stat-big">{thisMonth}</div>
          </div>
          <div className="stat-card highlight">
            <h3>Pending Payout</h3>
            <div className="stat-big">{pendingPayout}</div>
            <p className="stat-note">Available after session confirmation</p>
          </div>
        </div>

        <section className="activity-section">
          <h2 className="section-heading">Recent Activity</h2>
          <div className="activity-table">
            {recentActivity.map((item, idx) => (
              <div key={idx} className="activity-row">
                <div className="activity-date">{item.date}</div>
                <div className="activity-details">
                  <strong>{item.learner}</strong> — {item.skill}
                </div>
                <div className="activity-credits">+{item.credits} credits</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}