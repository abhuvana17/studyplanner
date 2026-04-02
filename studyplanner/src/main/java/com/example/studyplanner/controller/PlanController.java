package com.example.studyplanner.controller;

import com.example.studyplanner.dto.PlanRequest;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class PlanController {

    @PostMapping("/generate")
    public String generatePlan(@RequestBody PlanRequest request) {

        System.out.println("🔥 REQUEST RECEIVED");

        String subjects = request.getSubjects();
        String hours = request.getHours();

        if (subjects == null || hours == null) {
            return "Invalid input";
        }

        return "📚 AI STUDY PLAN\n\n"
                + "Subjects: " + subjects + "\n"
                + "Hours: " + hours + "\n\n"
                + "1. Morning - Study concepts\n"
                + "2. Afternoon - Practice problems\n"
                + "3. Evening - Revision\n"
                + "4. Night - Mock test";
    }
}