package com.example.studyplanner.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class StudyController {

    @PostMapping("/save-plan")
    public String savePlan() {
        return "Plan saved successfully ✔";
    }

    @GetMapping("/plans")
    public String getPlans() {
        return "List of saved plans";
    }
}