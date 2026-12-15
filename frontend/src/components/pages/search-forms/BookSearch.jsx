import { useState } from "react";
import { searchBooks } from "../../../services/openLibraryApi";
import {
  getAllBooks,
  getBooksByUserId,
  addBook,
  addBookToLibrary,
} from "../../../services/api";
import FeedbackMessage from "../../shared-components/FeedbackMessage";
import BookCover from "../../shared-components/BookCover";
import "./search-forms.css";

const BookSearch = ({ currentUser, onBookAdded }) => {
  const [searchType, setSearchType] = useState("title");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();

    if (isSearching || isSaving) {
      return;
    }

    setFeedback(null);
    setSearchResults([]);
    //Ensures previous books aren't displayed while a new search is processing.

    const trimmedTerm = searchTerm.trim();
    if (!trimmedTerm) {
      setFeedback({
        type: "error",
        message: "Please enter a search term.",
      });
      return;
    }

    setIsSearching(true);

    searchBooks(searchType, trimmedTerm)
      .then((books) => {
        setSearchResults(books);

        if (books.length === 0) {
          setFeedback({
            type: "info",
            message: "Sorry, no books were found.",
          });
        }
      })
      .catch(() => {
        setFeedback({
          type: "error",
          message: "Unable to find your book. Please try again later.",
        });
      })
      .finally(() => {
        setIsSearching(false);
      });
  };

  const formatAuthors = (authors) => {
    if (!authors || authors.length === 0) {
      return "Unknown Author";
    }

    return [...new Set(authors)].join(", ");
  };

  const getCoverUrl = (coverId) => {
    if (!coverId) {
      return null;
    }

    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  };

  const handleSaveBook = (book) => {
    if (isSaving || !currentUser) {
      return;
    }

    setFeedback(null);
    setIsSaving(true);

    const title = book.title.trim();
    const author = formatAuthors(book.author_name);
    const coverUrl = getCoverUrl(book.cover_i);

    getAllBooks()
      .then((books) => {
        const existingBook = books.find(
          (savedBook) =>
            savedBook.title.trim().toLowerCase() === title.toLowerCase() &&
            savedBook.author.trim().toLowerCase() === author.toLowerCase(),
        );

        if (existingBook) {
          return existingBook;
        }

        return addBook({
          title,
          author,
          description: null,
          coverUrl,
          personality: null,
        });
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

          return addBookToLibrary({
            book: { id: savedBook.id },
            user: { id: currentUser.id },
          }).then((newBookDetails) => {
            onBookAdded(newBookDetails);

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
    <div className="book-search-container">
      <h2>Find a Book</h2>

      <FeedbackMessage feedback={feedback} setFeedback={setFeedback} />

      <form className="book-search-form" onSubmit={handleSearch}>
        <label>
          Search By:
          <select
            value={searchType}
            onChange={(event) => setSearchType(event.target.value)}
            disabled={isSaving || isSearching}
          >
            <option value="title">Title</option>
            <option value="author">Author</option>
          </select>
        </label>

        <label>
          Search Term:
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder={`Enter book ${searchType}...`}
            required
            disabled={isSaving || isSearching}
          />
        </label>

        <button type="submit" disabled={isSaving || isSearching}>
          {isSearching ? "Searching..." : "Search"}
        </button>
      </form>

      <p className="search-attribution">Powered by Open Library</p>

      {searchResults.length > 0 && (
        <div className="book-search-results">
          <h3>Search Results</h3>

          {searchResults.map((book) => (
            <div className="search-result-card" key={book.key}>
              <BookCover
                title={book.title}
                coverUrl={getCoverUrl(book.cover_i)}
                imageClass="search-book-cover"
                placeholderClass="search-cover-placeholder"
                placeholderText="No Cover"
              />

              <div className="search-book-info">
                <h4>{book.title}</h4>
                <p>{formatAuthors(book.author_name)}</p>
                <button
                  type="button"
                  onClick={() => handleSaveBook(book)}
                  disabled={isSaving || isSearching}
                >
                  {isSaving ? "Saving..." : "Add to My Library"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookSearch;
