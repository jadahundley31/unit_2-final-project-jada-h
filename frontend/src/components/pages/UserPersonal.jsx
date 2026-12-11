import { useState, useEffect } from "react";
import { getBooksByUserId } from "../../services/api";
import "../pages/personality-quiz/personality-quiz.css";

const UserPersonal = ({ currentUser }) => {
    const [savedBooks, setSavedBooks] = useState([]);

    useEffect(() => {
        if (!currentUser) {
            setSavedBooks([]);
            return;
        }

        getBooksByUserId(currentUser.id)
            .then((books) => {
                setSavedBooks(books);
            })
            .catch((error) => {
                console.error("Error fetching saved books:", error);
            });
    }, [currentUser]);
    
    return (
        <div className="user-personal-container">
            <h2 style={{fontFamily:'Average Sans'}}>My Saved Books</h2>
            <div className="book-container">
                {savedBooks.map((bookDetails) => {
                    return (
                        <div key={bookDetails.id} className="book-card">
                            {bookDetails.book.coverUrl ? (
                                <img className="book-cover" src={bookDetails.book.coverUrl} alt={bookDetails.book.title}/>
                            ) : (
                                <div className="book-cover-placeholder">No Cover Available</div>
                            )}

                            <h3>{bookDetails.book.title}</h3>
                            <h4>{bookDetails.book.author}</h4>
                            <p>{bookDetails.book.description}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
export default UserPersonal;