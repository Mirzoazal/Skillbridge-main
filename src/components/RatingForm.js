import { useState } from "react";

export default function RatingForm() {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      alert(`Thank you! Rating: ${rating} stars\nReview: ${review}`);
      setIsSubmitting(false);
      setRating(5);
      setReview("");
    }, 1000);
  };

  return (
    <div className="rating-form-container">
     <style jsx>{`
  /* Rating Form CSS - Extraordinary Design */
  .rating-form-container {
    background: white; /* Changed to white background for better contrast */
    backdrop-filter: none;
    border-radius: 24px;
    padding: 32px;
    max-width: 600px;
    margin: 20px auto;
    border: 1px solid #e5e7eb;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    position: relative;
    overflow: hidden;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #111827; /* Dark text for readability */
  }

  /* Remove the animated background for clean white look */
  /* .rating-form-container::before { ... } */ /* Commented out */

  /* Title - Now BLACK */
  .rating-form-title {
    font-size: 24px;
    font-weight: 700;
    margin: 0 0 24px;
    text-align: center;
    color: #000000; /* Pure black */
    letter-spacing: -0.02em;
  }

  /* Star Rating - Updated colors for white background */
  .star {
    font-size: 36px;
    cursor: pointer;
    transition: all 0.3s ease;
    color: #d1d5db; /* Light gray when empty */
  }

  .star.filled,
  .star.hovered {
    color: #FFD700; /* Gold when filled */
    text-shadow: 0 0 10px rgba(255, 215, 0, 0.4);
  }

  .star:hover {
    transform: scale(1.3);
    color: #FFEA00;
  }

  /* Feedback Message */
  .feedback-message {
    text-align: center;
    font-size: 16px;
    color: #4b5563;
    margin-bottom: 20px;
  }

  /* Textarea */
  .review-textarea {
    width: 100%;
    min-height: 120px;
    background: #f9fafb;
    border: 1px solid #d1d5db;
    border-radius: 12px;
    padding: 16px;
    font-size: 16px;
    color: #111827;
    resize: vertical;
    transition: all 0.3s ease;
  }

  .review-textarea::placeholder {
    color: #9ca3af;
  }

  .review-textarea:focus {
    outline: none;
    border-color: #3B82F6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    background: white;
  }

  /* Submit Button */
  .submit-button {
    background: linear-gradient(135deg, #3B82F6, #1D4ED8);
    border: none;
    padding: 14px 32px;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 600;
    color: white;
    cursor: pointer;
    width: 100%;
    margin-top: 20px;
    transition: all 0.3s ease;
    box-shadow: 0 4px 14px rgba(59, 130, 246, 0.3);
  }

  .submit-button:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
  }

  .submit-button:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    box-shadow: none;
  }

  .submit-button.loading::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 20px;
    height: 20px;
    border: 2px solid white;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    transform: translate(-50%, -50%);
  }

  @keyframes spin {
    to { transform: translate(-50%, -50%) rotate(360deg); }
  }

  @media (max-width: 480px) {
    .rating-form-container {
      padding: 24px;
      margin: 16px;
    }

    .rating-form-title {
      font-size: 20px;
    }

    .star {
      font-size: 28px;
    }
  }
`}</style>

      <h3 className="rating-form-title">Rate Your Tutor</h3>

      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`star ${star <= (hoverRating || rating) ? 'filled' : ''}`}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
            role="button"
          >
            ★
          </span>
        ))}
      </div>

      <div className="feedback-message">
        {rating === 5 && "Wow, a perfect session! 🌟"}
        {rating === 4 && "Great experience! 😊"}
        {rating === 3 && "Pretty good, right? 🤔"}
        {rating === 2 && "Let's make it better next time! 😅"}
        {rating === 1 && "Oh no, what happened? 😢"}
      </div>

      <textarea
        className="review-textarea"
        placeholder="Share your thoughts about the session..."
        value={review}
        onChange={(e) => setReview(e.target.value)}
        aria-label="Write a review"
      />

      <button
        className={`submit-button ${isSubmitting ? 'loading' : ''}`}
        onClick={submit}
        disabled={isSubmitting}
        aria-label="Submit review"
      >
        {isSubmitting ? '' : 'Submit Review'}
      </button>
    </div>
  );
}