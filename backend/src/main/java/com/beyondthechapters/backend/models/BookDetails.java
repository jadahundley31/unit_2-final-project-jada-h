package com.beyondthechapters.backend.models;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonCreator;

@Entity
@Table(name = "books_details",
        uniqueConstraints = @UniqueConstraint(
                columnNames = {"user_id", "book_id"}
        )
)//Defines unique constraints at the table level
public class BookDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "current_page", nullable = false)
    private int currentPage = 0;

    @Column(name = "reading_status", nullable = false, length = 30)
    private String readingStatus = "NOT_STARTED";

    @JsonCreator //Identifies a constructor or factory method to use when converting JSON into a Java object.
    public BookDetails() {
    }

    public BookDetails(Book book, User user, int currentPage, String readingStatus) {
        this.book = book;
        this.user = user;
        this.currentPage = currentPage;
        this.readingStatus = readingStatus;
    }

    public Long getId() {
        return id;
    }

    public Book getBook() {
        return book;
    }

    public void setBook(Book book) {
        this.book = book;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public int getCurrentPage() {
        return currentPage;
    }

    public void setCurrentPage(int currentPage) {
        this.currentPage = currentPage;
    }

    public String getReadingStatus() {
        return readingStatus;
    }

    public void setReadingStatus(String readingStatus) {
        this.readingStatus = readingStatus;
    }
}
