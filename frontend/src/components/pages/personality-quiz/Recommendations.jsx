import { useState, useEffect } from "react";
import "./results-recommendations.css";

const Recommendations = ({ personality, currentUser, isLoggedIn }) => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}mock-data/recommendedBooks.json`)//helps send data to /unit_1-final-project-jada-h/ for deployed app
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load file");
        }
        return response.json();
      })
      .then((jsonData) => {
        setBooks(jsonData);
      })
      .catch((error) => {
        console.log("Error loading data:", error);
      });
  }, []);

  const matchingBooks = books.filter((book) => {
    if (book.category === personality) {
      return true;
    }
  });

  const handleSaveBook = (book) => {
    const storedBooks = localStorage.getItem("savedBooks");
    let usersBookList = [];

    if (storedBooks !== null) {
        usersBookList = JSON.parse(storedBooks); //turning storedBooks back into an array.
    }

    const bookAlreadySaved = usersBookList.some((savedBook) => {
        return savedBook.id === book.id;
    });

    if (bookAlreadySaved === false) {
        usersBookList.push(book);
        localStorage.setItem("savedBooks", JSON.stringify(usersBookList));
    }
  };

  return (
    <div className="recommendations-section">
      <h2>Recommended Books</h2>
      
      <div className="book-container">
        {matchingBooks.map((book) => {
          return (
            <div key={book.id} className="book-card">
              <img className="book-cover" src={book.cover} alt={book.title} />

              <h3>{book.title}</h3>
              <h4>{book.author}</h4>
              <p>{book.summary}</p>

              <button onClick={() => handleSaveBook(book)}>
                Add to My List
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Recommendations;
