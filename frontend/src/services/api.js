export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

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