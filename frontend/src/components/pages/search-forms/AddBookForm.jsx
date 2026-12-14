import { useState } from "react";
import {
  getAllBooks,
  getBooksByUserId,
  addBook,
  addBookToLibrary,
} from "../../../services/api";
import FeedbackMessage from "../../shared-components/FeedbackMessage";
import "./search-forms.css";

const AddBookForm = ({ currentUser, onBookAdded }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    coverUrl: "",
  });

  const [feedback, setFeedback] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isSaving || !currentUser) {
      return;
    }

    setFeedback(null);

    const title = formData.title.trim();
    const author = formData.author.trim();
    const description = formData.description.trim();
    const coverUrl = formData.coverUrl.trim();

    if (!title || !author) {
      setFeedback({
        type: "error",
        message: "Please enter a book title and author.",
      });
      return;
    }

    setIsSaving(true);

    getAllBooks()
      .then((books) => {
        const existingBook = books.find(
          (book) =>
            book.title.trim().toLowerCase() === title.toLowerCase() &&
            book.author.trim().toLowerCase() === author.toLowerCase(),
        );

        if (existingBook) {
          return existingBook;
        }

        const newBook = {
          title,
          author,
          description: description || null,
          coverUrl: coverUrl || null,
          personality: null,
        };

        return addBook(newBook);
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
            book: { id: savedBook.id },
            user: { id: currentUser.id },
          };

          return addBookToLibrary(bookDetails).then((newBookDetails) => {
            onBookAdded(newBookDetails);

            setFormData({
              title: "",
              author: "",
              description: "",
              coverUrl: "",
            });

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
          message: "Unable to add your book. Please try again later.",
        });
      })
      .finally(() => {
        setIsSaving(false);
      });
  };

  return (
    <div className="add-book-container">
      <h2>Add a Book</h2>

      <FeedbackMessage feedback={feedback} setFeedback={setFeedback} />

      <form className="add-book-form" onSubmit={handleSubmit}>
        <label htmlFor="book-title">
          Book Title:
          <input
            id="book-title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            maxLength={255}
            required
            disabled={isSaving}
          />
        </label>

        <label>
          Author:
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            maxLength={255}
            required
            disabled={isSaving}
          />
        </label>

        <label>
          Description (optional):
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            disabled={isSaving}
          />
        </label>

        <label>
          Cover URL (optional):
          <input
            type="url"
            name="coverUrl"
            value={formData.coverUrl}
            onChange={handleChange}
            maxLength={500}
            disabled={isSaving}
          />
        </label>

        <button type="submit" disabled={isSaving}>
          {isSaving ? "Adding..." : "Add to My Library"}
        </button>
      </form>
    </div>
  );
};

export default AddBookForm;
