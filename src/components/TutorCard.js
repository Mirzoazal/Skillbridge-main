
import { useNavigate } from "react-router-dom";

export default function TutorCard({ tutor }) {
  const navigate = useNavigate();

  const handleBookSession = () => {

    const sessionId = `sess-${tutor.id}-${Date.now()}`;
    navigate(`/session/${sessionId}`);
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "16px",
        margin: "12px",
        width: "300px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <img
        src={tutor.avatar}
        alt={tutor.name}
        style={{ width: "80px", height: "80px", borderRadius: "50%" }}
      />
      <h3 style={{ margin: "12px 0 8px" }}>{tutor.name}</h3>
      <p style={{ color: "#555", fontSize: "0.95rem" }}>{tutor.skill}</p>
      <p style={{ margin: "10px 0" }}>
        Rating: {tutor.rating} stars | <strong>${tutor.price}/15min</strong>
      </p>
      <button
        onClick={handleBookSession}
        style={{
          padding: "10px 20px",
          background: "#7c3aed",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "1rem",
          cursor: "pointer",
          width: "100%",
        }}
      >
        Book 15 min Session
      </button>
    </div>
  );
}