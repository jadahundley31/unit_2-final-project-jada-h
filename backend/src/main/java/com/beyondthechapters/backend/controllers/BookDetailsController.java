package com.beyondthechapters.backend.controllers;

import com.beyondthechapters.backend.repositories.BookDetailsRepository;
import com.beyondthechapters.backend.repositories.BookRepository;
import com.beyondthechapters.backend.repositories.UserRepository;
import com.beyondthechapters.backend.models.BookDetails;
import com.beyondthechapters.backend.models.Book;
import com.beyondthechapters.backend.models.User;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/book-details")
public class BookDetailsController {
    private final BookDetailsRepository bookDetailsRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;

    public BookDetailsController(BookDetailsRepository bookDetailsRepository, UserRepository userRepository, BookRepository bookRepository) {
        this.bookDetailsRepository = bookDetailsRepository;
        this.userRepository = userRepository;
        this.bookRepository = bookRepository;
    }

    @GetMapping("/user/{userId}")
    public List<BookDetails> getBooksByUserId(@PathVariable Long userId) {
        return bookDetailsRepository.findByUserId(userId);
    }

    @GetMapping("/{id}")
    public BookDetails getBookDetailsById(@PathVariable Long id) {
        return bookDetailsRepository.findById(id).orElse(null);
    }

    @PostMapping
    public BookDetails addBookToLibrary(@RequestBody BookDetails bookDetails) {
        if (bookDetails.getBook() == null || bookDetails.getUser() == null) {
            return null;
        }

        Long userId = bookDetails.getUser().getId();
        Long bookId = bookDetails.getBook().getId();

        if (bookId == null || userId == null) {
            return null;
        }

        User user = userRepository.findById(userId).orElse(null);
        Book book = bookRepository.findById(bookId).orElse(null);

        if (user == null || book == null) {
            return null;
        }

        BookDetails newBookDetails = new BookDetails(book, user, 0, "NOT_STARTED");

        return bookDetailsRepository.save(newBookDetails);
    }

    @PutMapping("/{id}/progress")
    public BookDetails updateReadingProgress(@PathVariable Long id, @RequestBody BookDetails bookDetails) {
        BookDetails existingBookDetails = bookDetailsRepository.findById(id).orElse(null);
        if (existingBookDetails == null) {
            return null;
        }

        if (bookDetails.getCurrentPage() < 0) {
            return null;
        }
        existingBookDetails.setCurrentPage(bookDetails.getCurrentPage());
        return bookDetailsRepository.save(existingBookDetails);
    }

    @PutMapping("/{id}/status")
    public BookDetails updateReadingStatus(@PathVariable Long id, @RequestBody BookDetails bookDetails) {
        BookDetails existingBookDetails = bookDetailsRepository.findById(id).orElse(null);
        if (existingBookDetails == null) {
            return null;
        }

        String newReadingStatus = bookDetails.getReadingStatus();
        if (newReadingStatus == null) {
            return null;
        }

        if (!newReadingStatus.equals("NOT_STARTED") && !newReadingStatus.equals("READING") && !newReadingStatus.equals("FINISHED")) {
            return null;
        }

        existingBookDetails.setReadingStatus(newReadingStatus);
        return bookDetailsRepository.save(existingBookDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteBookFromLibrary(@PathVariable Long id) {
        BookDetails existingBookDetails = bookDetailsRepository.findById(id).orElse(null);
        if (existingBookDetails != null) {
            bookDetailsRepository.delete(existingBookDetails);
        }
    }
}
