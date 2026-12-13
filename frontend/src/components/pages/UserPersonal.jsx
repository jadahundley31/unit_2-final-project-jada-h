import { useState, useEffect } from "react";
import { getBooksByUserId, deleteBookFromLibrary } from "../../services/api";
import "../pages/personality-quiz/personality-quiz.css";

const UserPersonal = ({ currentUser }) => {
  const [savedBooks, setSavedBooks] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [bookToDelete, setBookToDelete] = useState(null);

  useEffect(() => {
    if (!currentUser) {
      setSavedBooks([]);
      setError(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    getBooksByUserId(currentUser.id)
      .then((books) => {
        setSavedBooks(books);
      })
      .catch(() => {
        setSavedBooks([]);
        setError("Unable to load your saved books. Please try again later.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [currentUser]);

  const handleDeleteBook = (bookDetailsId) => {
    if (isDeleting) {
      return;
    }

    setFeedback(null);
    setIsDeleting(true);

    deleteBookFromLibrary(bookDetailsId)
      .then(() => {
        // Remove the deleted book from the savedBooks state
        setSavedBooks((prevBooks) =>
          prevBooks.filter((book) => book.id !== bookDetailsId),
        );
        setFeedback({
          type: "success",
          message: "Book successfully removed from your library.",
        });
      })
      .catch(() => {
        setFeedback({
          type: "error",
          message: "Unable to remove your book. Please try again later.",
        });
      })
      .finally(() => {
        setIsDeleting(false);
        setBookToDelete(null);
      });
  };

  return (
    <div className="user-personal-container">
      <h2 style={{ fontFamily: "Average Sans" }}>My Saved Books</h2>

      {feedback && (
        <p className={`feedback-message feedback-${feedback.type}`}>
          {feedback.message}
        </p>
      )}

      {isLoading && (
        <p className="library-message">Loading your saved books...</p>
      )}

      {error && <p className="library-error">{error}</p>}
      {!isLoading && !error && savedBooks.length === 0 && (
        <p className="library-message">
          Your library is empty. Start discovering books!
        </p>
      )}

      {!isLoading && !error && savedBooks.length > 0 && (
        <div className="book-container">
          {savedBooks.map((bookDetails) => {
            return (
              <div key={bookDetails.id} className="book-card">
                {bookDetails.book.coverUrl ? (
                  <img
                    className="book-cover"
                    src={bookDetails.book.coverUrl}
                    alt={bookDetails.book.title}
                  />
                ) : (
                  <div className="book-cover-placeholder">
                    No Cover Available
                  </div>
                )}

                <h3>{bookDetails.book.title}</h3>
                <h4>{bookDetails.book.author}</h4>
                <p>{bookDetails.book.description}</p>

                {bookToDelete === bookDetails.id ? (
                  <div className="delete-confirmation">
                    <p>Are you sure you want to remove this book?</p>

                    <button
                      onClick={() => handleDeleteBook(bookDetails.id)}
                      disabled={isDeleting}
                    >
                      {isDeleting ? "Removing..." : "Confirm"}
                    </button>

                    <button
                      onClick={() => setBookToDelete(null)}
                      disabled={isDeleting}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setBookToDelete(bookDetails.id)}
                    disabled={isDeleting}
                  >
                    Remove
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default UserPersonal;
