import { useParams, useNavigate } from "react-router-dom";
import RatingForm from "../components/RatingForm";
import { tutors } from "../data/mockTutors";
import { useState, useEffect } from "react";
import "./Session.css"; 

export default function Session() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tutor, setTutor] = useState(null);
  const [sessionActive, setSessionActive] = useState(true);
  const [timeElapsed, setTimeElapsed] = useState(0);

  
  useEffect(() => {
    const foundTutor = tutors.find(t => t.name );
    setTutor(foundTutor);
    
  
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [id]);

  if (!tutor) {
    return (
      <div className="session-not-found">
        <div className="not-found-content">
          <div className="not-found-emoji">👨‍🏫</div>
          <h2>Tutor Not Found</h2>
          <p>This tutor seems to have vanished into the digital ether...</p>
          <button onClick={() => navigate("/search")} className="back-btn">
            Back to Tutors
          </button>
        </div>
      </div>
    );
  }

  const handleEndSession = () => {
    setSessionActive(false);
  
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="session-container">
     
      <div className="session-background">
        <div className="bg-gradient"></div>
        <div className="floating-particles">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="particle" style={{ 
              animationDelay: `${i * 0.1}s`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}></div>
          ))}
        </div>
      </div>

  
      <div className="session-header">
        <div className="header-content">
          <button 
            onClick={() => navigate(-1)} 
            className="back-button"
            aria-label="Go back"
          >
            ←
          </button>
          
          <div className="tutor-avatar" style={{ 
            background: `linear-gradient(135deg, #${Math.floor(Math.random()*16777215).toString(16)}, #${Math.floor(Math.random()*16777215).toString(16)})`,
            boxShadow: `0 0 30px rgba(0,0,0,0.2)`
          }}>
            <span className="avatar-text">{tutor.name.charAt(0)}</span>
          </div>

          <div className="tutor-info">
            <h1 className="tutor-name">{tutor.name}</h1>
            <div className="tutor-details">
              <span className="skill-badge">{tutor.skill}</span>
              <div className="rating-container">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <span className="rating-text">({tutor.rating})</span>
              </div>
            </div>
          </div>

          <div className="session-status">
            <div className="status-indicator active"></div>
            <span className="status-text">Live Session</span>
          </div>
        </div>
      </div>


      <div className="session-main">
     
        <div className="video-controls">
          <div className="control-item">
            <button className="control-btn mic" aria-label="Toggle microphone">
              🎤
            </button>
            <span>Mic</span>
          </div>
          <div className="control-item">
            <button className="control-btn camera" aria-label="Toggle camera">
              📹
            </button>
            <span>Camera</span>
          </div>
          <div className="control-item">
            <button className="control-btn screen" aria-label="Share screen">
              🖥️
            </button>
            <span>Share</span>
          </div>
          <div className="control-item time-display">
            <span className="timer">{formatTime(timeElapsed)}</span>
          </div>
          <div className="control-item">
            <button className="control-btn leave" onClick={handleEndSession}>
              ✕
            </button>
            <span>Leave</span>
          </div>
        </div>

        <div className="video-container">
          <div className="video-placeholder" id="main-video">
            <div className="video-overlay">
              <div className="video-status">
                <div className="status-dot"></div>
                <span>Connected</span>
              </div>
              
              <div className="video-content">
                <div className="tutor-video">
                  <div className="video-frame">
                    <div className="video-placeholder-content">
                      <div className="video-icon">📹</div>
                      <h3>{tutor.name} is ready to teach!</h3>
                      <p>Your video call will appear here</p>
                      <div className="connection-status">
                        <div className="signal-bars">
                          <div className="bar active"></div>
                          <div className="bar active"></div>
                          <div className="bar active"></div>
                          <div className="bar"></div>
                        </div>
                        <span>Excellent connection</span>
                      </div>
                    </div>
                  </div>
                </div>
                
              
                <div className="preview-window">
                  <div className="preview-placeholder">
                    <div className="preview-icon">👤</div>
                    <span>You</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

   
      <div className="session-sidebar">
        <div className="sidebar-header">
          <h3>Session Notes</h3>
          <button className="minimize-btn">−</button>
        </div>
        
        <div className="notes-content">
          <div className="note-item">
            <div className="note-time">12:05</div>
            <div className="note-text">Started lesson on {tutor.skill}</div>
          </div>
          <div className="note-item">
            <div className="note-time">12:07</div>
            <div className="note-text">Tutor shared screen for diagram</div>
          </div>
          <div className="add-note">
            <input type="text" placeholder="Add learning moment..." />
            <button className="add-btn">+</button>
          </div>
        </div>
      </div>

    
      <div className="session-footer">
        <div className="footer-content">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${Math.min((timeElapsed / 3600) * 100, 100)}%` }}
            ></div>
            <span className="progress-text">
              {timeElapsed < 3600 ? `${Math.ceil((3600 - timeElapsed) / 60)} min left` : 'Session Complete'}
            </span>
          </div>
          
          {!sessionActive && (
            <div className="goodbye-message">
              <div className="wave-emoji">👋</div>
              <span>Wrapping up your session...</span>
            </div>
          )}
        </div>
      </div>

  
      {!sessionActive && (
        <div className="rating-modal-overlay">
          <div className="rating-modal">
            <div className="modal-header">
              <h3>How was your session?</h3>
              <button className="close-modal" onClick={handleEndSession}>×</button>
            </div>
            <RatingForm />
            <div className="modal-footer">
              <button className="submit-rating" onClick={handleEndSession}>
                Submit & Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}