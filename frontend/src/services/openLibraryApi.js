const OPEN_LIBRARY_BASE_URL = "https://openlibrary.org";

export function searchBooks(searchType, searchTerm) {
  //Example: searchType = 'title' or 'author'. searchTerm = 'The Hunger Games' or 'Tia Williams'.
  const params = new URLSearchParams({
    //URLSearchParams automatically handles URL encoding, including spaces and special characters.
    [searchType]: searchTerm,
    fields: "key,title,author_name,cover_i",
    limit: "5",
  });
  return fetch(`${OPEN_LIBRARY_BASE_URL}/search.json?${params}`, {
    method: "GET",
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to search Open Library");
      }
      return response.json();
    })
    .then((data) => {
      return data.docs;
    });
}
