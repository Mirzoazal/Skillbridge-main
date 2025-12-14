import Header from "../components/Header";
import { tutors } from "../data/mockTutors";
import { useNavigate } from "react-router-dom";
import TutorCard from "../components/TutorCard";
import "./SearchTutors.css";

export default function SearchTutors() {
  const navigate = useNavigate();

  const handleBookSession = (tutorId) => {
    navigate(`/session/${tutorId}`);
  };

  return (
    <div className="search-tutors-page">
    
      <Header />
      <div className="header-placeholder"></div>

      <div className="main-content">
        <h1 className="page-title">Find Your Perfect Tutor</h1>
        <p className="page-subtitle">
          Browse available tutors and book a session instantly. Learn from experts in your chosen skill.
        </p>

        <div className="tutors-grid">
          {tutors.length === 0 ? (
            <div className="no-tutors">No tutors available at the moment.</div>
          ) : (
            tutors.map((tutor) => (
              <TutorCard
                key={tutor.id}
                tutor={tutor}
                onBookSession={() => handleBookSession(tutor.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}