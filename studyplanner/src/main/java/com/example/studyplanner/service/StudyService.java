package com.example.studyplanner.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.studyplanner.dto.PlanRequest;
import com.example.studyplanner.model.StudyPlan;
import com.example.studyplanner.repository.StudyPlanRepository;

@Service
public class StudyService {

    @Autowired
    private StudyPlanRepository repo;

    // 🎯 GENERATE AI PLAN
    public String generateAIPlan(PlanRequest request) {

        String prompt = "Create a structured daily study plan for subjects: "
                + request.getSubjects()
                + " with " + request.getHours()
                + " hours per day. Give timetable format.";

        return callOpenAI(prompt);
    }

    // 💾 SAVE PLAN
    public StudyPlan savePlan(String email, String subjects, String plan) {
        StudyPlan sp = new StudyPlan(email, subjects, plan);
        return repo.save(sp);
    }

    // 📊 GET PLANS
    public List<StudyPlan> getPlans(String email) {
        return repo.findByEmail(email);
    }

    // 🤖 MOCK AI
    private String callOpenAI(String prompt) {

        System.out.println("AI Prompt: " + prompt);

        return "AI Study Plan:\n"
                + "1. Morning: Study core topics\n"
                + "2. Afternoon: Practice\n"
                + "3. Evening: Revision";
    }
}