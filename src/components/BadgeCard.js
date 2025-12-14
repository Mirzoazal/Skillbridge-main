
function BadgeCard({ badge }) {
  return (
    <div className="badge-card">
      <h4>{badge.skill}</h4>
      <p>Completed on: {badge.date}</p>
    </div>
  );
}

export default BadgeCard;
