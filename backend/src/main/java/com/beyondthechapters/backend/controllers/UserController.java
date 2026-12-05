package com.beyondthechapters.backend.controllers;

import com.beyondthechapters.backend.models.Personality;
import com.beyondthechapters.backend.models.User;
import com.beyondthechapters.backend.repositories.PersonalityRepository;
import com.beyondthechapters.backend.repositories.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserRepository userRepository;
    private final PersonalityRepository personalityRepository;

    public UserController(UserRepository userRepository, PersonalityRepository personalityRepository) {
        this.userRepository = userRepository;
        this.personalityRepository = personalityRepository;
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userRepository.findById(id).orElse(null);
    }

    @PostMapping
    public User addUser(@RequestBody User user) {
        if (user.getPersonality() != null) {
            Long id = user.getPersonality().getId();
            if (id == null) {
                return null;
            }
            Personality personality = personalityRepository.findById(id).orElse(null);
            if (personality == null) {
                return null;
            }
            user.setPersonality(personality);
        }
        return userRepository.save(user);
    }

    @PutMapping("/{id}/personality")
    public User updateUserPersonality(@PathVariable Long id, @RequestBody Personality personality) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            return null;
        }
        Long personalityId = personality.getId();
        if (personalityId == null) {
            return null;
        }
        Personality updatedPersonality = personalityRepository.findById(personalityId).orElse(null);
        if (updatedPersonality == null) {
            return null;
        }
        user.setPersonality(updatedPersonality);
        return userRepository.save(user);
    }
}
