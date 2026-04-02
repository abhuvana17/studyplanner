package com.example.studyplanner.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.studyplanner.model.StudyPlan;

public interface StudyPlanRepository extends JpaRepository<StudyPlan, Long> {
    List<StudyPlan> findByEmail(String email);
}