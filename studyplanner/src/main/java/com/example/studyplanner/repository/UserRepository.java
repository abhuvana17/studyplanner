package com.example.studyplanner.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.studyplanner.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
}
