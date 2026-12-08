package com.beyondthechapters.backend.controllers;

import com.beyondthechapters.backend.models.Book;
import com.beyondthechapters.backend.models.Personality;
import com.beyondthechapters.backend.repositories.BookRepository;
import com.beyondthechapters.backend.repositories.PersonalityRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {
    private final BookRepository bookRepository;
    private final PersonalityRepository personalityRepository;

    public BookController(BookRepository bookRepository, PersonalityRepository personalityRepository) {
        this.bookRepository = bookRepository;
        this.personalityRepository = personalityRepository;
    }

    @GetMapping
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    @PostMapping
    public Book addBook(@RequestBody Book book) {
        if (book.getPersonality() != null) { //If the user MANUALLY enters a book without a personality, everything inside gets skipped.
            Long id = book.getPersonality().getId();
            if (id == null){
                return null;
            } //Prevents a null ID from passing into findById().
            Personality personality = personalityRepository.findById(id).orElse(null);
            if (personality == null) {
                return null;
            } //If the submitted ID doesn't exist, it exits the method without saving the book.
            book.setPersonality(personality); //Sets The book with the existing personality from MySQL.
        }
        return bookRepository.save(book);
        //Because the return statement is outside the main if statement
        //the endpoints support all three planned ways of adding a book.
        //Personality quiz recommendations, manually entered books, and books retrieved from Open Library.
    }
}
