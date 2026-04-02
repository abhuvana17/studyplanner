package com.example.studyplanner.model;

import jakarta.persistence.*;

@Entity
public class StudyPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;
    private String subjects;

    @Column(length = 2000)
    private String plan;

    public StudyPlan() {}

    public StudyPlan(String email, String subjects, String plan) {
        this.email = email;
        this.subjects = subjects;
        this.plan = plan;
    }

    // getters + setters
}