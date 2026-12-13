import { useState, useEffect } from "react";
import {
  getBooksByUserId,
  deleteBookFromLibrary,
  updateReadingProgress,
  updateReadingStatus,
} from "../../services/api";
import AddBookForm from "./search-forms/AddBookForm";
import BookSearch from "./search-forms/BookSearch";
import "../pages/personality-quiz/personality-quiz.css";

const UserPersonal = ({ currentUser }) => {
  const [savedBooks, setSavedBooks] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [bookToDelete, setBookToDelete] = useState(null);
  const [pageInputs, setPageInputs] = useState({});
  const [isUpdatingProgress, setIsUpdatingProgress] = useState(false);
  const [statusInputs, setStatusInputs] = useState({});
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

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
    if (isDeleting || isUpdatingProgress || isUpdatingStatus) {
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

  const handlePageChange = (bookDetailsId, value) => {
    setPageInputs((prevInputs) => ({
      ...prevInputs,
      [bookDetailsId]: value,
    }));
  };

  const handleUpdateProgress = (bookDetailsId, currentPage) => {
    if (isDeleting || isUpdatingProgress || isUpdatingStatus) {
      return;
    }

    setFeedback(null);

    const inputValue = pageInputs[bookDetailsId] ?? currentPage;
    const newPage = Number(inputValue);

    if (
      String(inputValue).trim() === "" ||
      !Number.isInteger(newPage) ||
      newPage < 0 ||
      newPage > 2147483647
    ) {
      setFeedback({
        type: "error",
        message: "Please enter a valid non-negative whole page number.",
      });
      return;
    }

    setIsUpdatingProgress(true);

    updateReadingProgress(bookDetailsId, newPage)
      .then((updatedBookDetails) => {
        setSavedBooks((prevBooks) =>
          prevBooks.map((book) =>
            book.id === bookDetailsId ? updatedBookDetails : book,
          ),
        );
        setFeedback({
          type: "success",
          message: "Reading progress updated successfully.",
        });
      })
      .catch(() => {
        setFeedback({
          type: "error",
          message:
            "Unable to update your reading progress. Please try again later.",
        });
      })
      .finally(() => {
        setIsUpdatingProgress(false);
      });
  };

  const handleStatusChange = (bookDetailsId, value) => {
    setStatusInputs((prevInputs) => ({
      ...prevInputs,
      [bookDetailsId]: value,
    }));
  };

  const handleUpdateStatus = (bookDetailsId, currentStatus) => {
    if (isUpdatingStatus || isUpdatingProgress || isDeleting) {
      return;
    }

    setFeedback(null);

    const newStatus = statusInputs[bookDetailsId] ?? currentStatus;

    const validStatuses = ["NOT_STARTED", "READING", "FINISHED"];

    if (!validStatuses.includes(newStatus)) {
      setFeedback({
        type: "error",
        message: "Please select a valid reading status.",
      });
      return;
    }

    setIsUpdatingStatus(true);

    updateReadingStatus(bookDetailsId, newStatus)
      .then((updatedBookDetails) => {
        setSavedBooks((prevBooks) =>
          prevBooks.map((book) =>
            book.id === bookDetailsId ? updatedBookDetails : book,
          ),
        );
        setFeedback({
          type: "success",
          message: "Reading status updated successfully.",
        });
      })
      .catch(() => {
        setFeedback({
          type: "error",
          message:
            "Unable to update your reading status. Please try again later.",
        });
      })
      .finally(() => {
        setIsUpdatingStatus(false);
      });
  };

  const handleBookAdded = (newBookDetails) => {
    setSavedBooks((prevBooks) => [...prevBooks, newBookDetails]);
  };

  const statusLabels = {
    NOT_STARTED: "Not Started",
    READING: "Reading",
    FINISHED: "Finished",
  };

  return (
    <div className="user-personal-container">
      <div className="personal-library-layout">
        <section className="saved-books-section">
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

                    <div className="reading-progress">
                      <p>Current Page: {bookDetails.currentPage}</p>

                      <label htmlFor={`page-${bookDetails.id}`}>
                        Update Current Page:
                      </label>

                      <input
                        id={`page-${bookDetails.id}`}
                        type="number"
                        min="0"
                        step="1"
                        value={
                          pageInputs[bookDetails.id] ?? bookDetails.currentPage
                        }
                        onChange={(event) =>
                          handlePageChange(bookDetails.id, event.target.value)
                        }
                        disabled={
                          isUpdatingProgress || isDeleting || isUpdatingStatus
                        }
                      />

                      <button
                        onClick={() =>
                          handleUpdateProgress(
                            bookDetails.id,
                            bookDetails.currentPage,
                          )
                        }
                        disabled={
                          isDeleting || isUpdatingProgress || isUpdatingStatus
                        }
                      >
                        {isUpdatingProgress ? "Saving..." : "Save Progress"}
                      </button>
                    </div>

                    <div className="reading-status">
                      <p>
                        Current Status:{" "}
                        {statusLabels[bookDetails.readingStatus]}
                      </p>

                      <label htmlFor={`status-${bookDetails.id}`}>
                        Update Reading Status:
                      </label>

                      <select
                        id={`status-${bookDetails.id}`}
                        value={
                          statusInputs[bookDetails.id] ??
                          bookDetails.readingStatus
                        }
                        onChange={(event) =>
                          handleStatusChange(bookDetails.id, event.target.value)
                        }
                        disabled={
                          isUpdatingStatus || isUpdatingProgress || isDeleting
                        }
                      >
                        <option value="NOT_STARTED">Not Started</option>
                        <option value="READING">Reading</option>
                        <option value="FINISHED">Finished</option>
                      </select>

                      <button
                        onClick={() =>
                          handleUpdateStatus(
                            bookDetails.id,
                            bookDetails.readingStatus,
                          )
                        }
                        disabled={
                          isUpdatingStatus || isUpdatingProgress || isDeleting
                        }
                      >
                        {isUpdatingStatus ? "Saving..." : "Save Status"}
                      </button>
                    </div>

                    {bookToDelete === bookDetails.id ? (
                      <div className="delete-confirmation">
                        <p>Are you sure you want to remove this book?</p>

                        <button
                          onClick={() => handleDeleteBook(bookDetails.id)}
                          disabled={
                            isDeleting || isUpdatingProgress || isUpdatingStatus
                          }
                        >
                          {isDeleting ? "Removing..." : "Confirm"}
                        </button>

                        <button
                          onClick={() => setBookToDelete(null)}
                          disabled={
                            isDeleting || isUpdatingProgress || isUpdatingStatus
                          }
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setBookToDelete(bookDetails.id)}
                        disabled={
                          isDeleting || isUpdatingProgress || isUpdatingStatus
                        }
                      >
                        Remove
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <aside className="add-book-sidebar">
          {currentUser && !isLoading && !error && (
            <>
              <BookSearch
                currentUser={currentUser}
                onBookAdded={handleBookAdded}
              />

              <AddBookForm
                currentUser={currentUser}
                onBookAdded={handleBookAdded}
              />
            </>
          )}
        </aside>
      </div>
    </div>
  );
};

export default UserPersonal;
