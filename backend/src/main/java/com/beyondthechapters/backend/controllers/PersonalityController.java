package com.beyondthechapters.backend.controllers;

import com.beyondthechapters.backend.models.Personality;
import com.beyondthechapters.backend.repositories.PersonalityRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/personalities")
public class PersonalityController {
    private final PersonalityRepository personalityRepository;

    public PersonalityController(PersonalityRepository personalityRepository) {
        this.personalityRepository = personalityRepository;
    }

    @GetMapping
    public List<Personality> getAllPersonalities() {
        return personalityRepository.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Personality addPersonality(@RequestBody Personality personality) {
        return personalityRepository.save(personality);
    }
}
