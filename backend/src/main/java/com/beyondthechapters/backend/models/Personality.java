package com.beyondthechapters.backend.models;

import jakarta.persistence.*;

@Entity
@Table(name = "personality")
public class Personality {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50, unique = true)
    private String personality;

    public Personality() {
    }

    public Personality(String personality) {
        this.personality = personality;
    }

    public Long getId() {
        return id;
    }

    public String getPersonality() {
        return personality;
    }

    public void setPersonality(String personality) {
        this.personality = personality;
    }
}
