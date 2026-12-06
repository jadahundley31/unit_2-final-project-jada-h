package com.beyondthechapters.backend.repositories;

import com.beyondthechapters.backend.models.BookDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookDetailsRepository extends JpaRepository<BookDetails, Long> {
    List<BookDetails> findByUserId(Long userId);
}
