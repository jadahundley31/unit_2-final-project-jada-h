import BookCover from "./BookCover";

const BookCard = ({
  title,
  author,
  description,
  coverUrl,
  children,
}) => {
  return (
    <div className="book-card">
      <BookCover title={title} coverUrl={coverUrl} />

      <h3>{title}</h3>
      <h4>{author}</h4>
      <p>{description}</p>

      {children}
    </div>
  );
};

export default BookCard;