export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

//Get Requests: Read in CRUD
export function getAllUsers() {
    return fetch(`${API_BASE_URL}/users`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }
            return response.json();
        });   
}

export function getBooksByUserId(userId) {
    return fetch(`${API_BASE_URL}/book-details/user/${userId}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to fetch books for user");
            }
            return response.json();
        });
}

export function getAllBooks() { 
    return fetch(`${API_BASE_URL}/books`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to fetch books");
            }
            return response.json();
        });
}

export function getAllPersonalities() { 
    return fetch(`${API_BASE_URL}/personalities`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to fetch personalities");
            }
            return response.json();
        });
}

//Post Requests: Create in CRUD
export function addBook(book) {
    return fetch(`${API_BASE_URL}/books`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(book),
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error("Failed to add book");
        }
        return response.json();
    });
}

export function addBookToLibrary(bookDetails) {
    return fetch(`${API_BASE_URL}/book-details`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(bookDetails),
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error("Failed to add book to library");
        }
        return response.json();
    });
}

//Put Requests: Update in CRUD
export function updateUserPersonality(userId, personalityId) {
    return fetch(`${API_BASE_URL}/users/${userId}/personality`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: personalityId }),
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error("Failed to update user personality");
        }
        return response.json();
    });
}

export function updateReadingProgress(bookDetailsId, currentPage) {
    return fetch(`${API_BASE_URL}/book-details/${bookDetailsId}/progress`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ currentPage }),
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error("Failed to update reading progress");
        }
        return response.json();
    });
}

export function updateReadingStatus(bookDetailsId, readingStatus) {
    return fetch(`${API_BASE_URL}/book-details/${bookDetailsId}/status`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ readingStatus }),
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error("Failed to update reading status");
        }
        return response.json();
    });
}

//Delete Requests: Delete in CRUD
export function deleteBookFromLibrary(bookDetailsId) {
    return fetch(`${API_BASE_URL}/book-details/${bookDetailsId}`, {
        method: "DELETE",
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error("Failed to delete book from library");
        }
    });
}