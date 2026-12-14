const BookCover = ({
  title,
  coverUrl,
  imageClass = "book-cover",
  placeholderClass = "book-cover-placeholder",
  placeholderText = "No Cover Available",
}) => {
  if (!coverUrl) {
    return (
      <div className={placeholderClass}>
        {placeholderText}
      </div>
    );
  }

  return (
    <img
      className={imageClass}
      src={coverUrl}
      alt={`${title} cover`}
    />
  );
};

export default BookCover;