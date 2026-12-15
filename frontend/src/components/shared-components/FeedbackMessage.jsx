import { useEffect } from "react";

const FeedbackMessage = ({ feedback, setFeedback }) => {
  useEffect(() => {
    if (!feedback) {
      return;
    }

    const timer = setTimeout(() => {
      setFeedback(null);
    }, 5000);

    return () => clearTimeout(timer);
  }, [feedback, setFeedback]);

  if (!feedback) {
    return null;
  }

  return (
    <p className={`feedback-message feedback-${feedback.type}`}>
      {feedback.message}
    </p>
  );
};

export default FeedbackMessage;