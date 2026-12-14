import { useState, useEffect } from "react";
import {
  getAllBooks,
  getAllPersonalities,
  getBooksByUserId,
  addBook,
  addBookToLibrary,
} from "../../../services/api";
import FeedbackMessage from "../../shared-components/FeedbackMessage";
import BookCover from "../../shared-components/BookCover";
import BookCard from "../../shared-components/BookCard";
import "./results-recommendations.css";

const Recommendations = ({ personality, currentUser, isLoggedIn }) => {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}mock-data/recommendedBooks.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load file");
        }
        return response.json();
      })
      .then((jsonData) => {
        setBooks(jsonData);
      })
      .catch(() => {
        setError("Unable to load recommended books. Please try again later.");
      });
  }, []);

  const matchingBooks = books.filter((book) => {
    if (book.category === personality) {
      return true;
    }
  });

  const handleSaveBook = (book) => {
    if (isSaving) {
      return;
    }

    if (!isLoggedIn || !currentUser) {
      setFeedback({
        type: "info",
        message: "Please log in to save books.",
      });
      return;
    }

    setFeedback(null);
    setIsSaving(true);

    getAllBooks()
      .then((books) => {
        const existingBook = books.find(
          (b) => b.title === book.title && b.author === book.author,
        );

        if (existingBook) {
          return existingBook;
        } else {
          return getAllPersonalities().then((personalities) => {
            const matchingPersonality = personalities.find(
              (p) => p.personality === book.category,
            );

            if (!matchingPersonality) {
              throw new Error("Matching personality not found");
            }

            const newBook = {
              title: book.title,
              author: book.author,
              description: book.summary,
              coverUrl: book.cover,
              personality: {
                id: matchingPersonality.id,
              },
            };
            return addBook(newBook);
          });
        }
      })
      .then((savedBook) => {
        return getBooksByUserId(currentUser.id).then((savedBooks) => {
          const alreadySaved = savedBooks.some(
            (bookDetails) => bookDetails.book.id === savedBook.id,
          );

          if (alreadySaved) {
            setFeedback({
              type: "info",
              message: "This book is already in your library.",
            });
            return;
          }

          const bookDetails = {
            book: {
              id: savedBook.id,
            },
            user: {
              id: currentUser.id,
            },
          };
          return addBookToLibrary(bookDetails).then(() => {
            setFeedback({
              type: "success",
              message: "Book successfully added to your library!",
            });
          });
        });
      })
      .catch(() => {
        setFeedback({
          type: "error",
          message: "Unable to save your book. Please try again later.",
        });
      })
      .finally(() => {
        setIsSaving(false);
      });
  };

  return (
    <div className="recommendations-section">
      <h2>Recommended Books</h2>

      {error && <p className="library-error">{error}</p>}

      <FeedbackMessage feedback={feedback} setFeedback={setFeedback} />

      <div className="book-container">
        {matchingBooks.map((book) => {
          return (
            <div key={book.id} className="book-card">
              <BookCard
                key={book.id}
                title={book.title}
                author={book.author}
                description={book.summary}
                coverUrl={book.cover}
              ></BookCard>

              <button onClick={() => handleSaveBook(book)} disabled={isSaving}>
                {isSaving ? "Adding..." : "Add to My List"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Recommendations;
