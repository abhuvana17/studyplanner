package com.example.studyplanner.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.studyplanner.model.User;
import com.example.studyplanner.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private JwtService jwtService;

    // ✅ REGISTER
    public String register(User user) {

        if (repo.findByEmail(user.getEmail()) != null) {
            return "User already exists!";
        }

        repo.save(user);
        return "Registration successful!";
    }

    // ✅ LOGIN (RETURNS JWT TOKEN)
    public String login(String email, String password) {

        User user = repo.findByEmail(email);

        if (user == null) return "User not found!";
        if (!user.getPassword().equals(password)) return "Invalid password!";

        // 🔐 Generate JWT Token
        return jwtService.generateToken(email);
    }
}