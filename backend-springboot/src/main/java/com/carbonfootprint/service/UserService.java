package com.carbonfootprint.service;

import com.carbonfootprint.dto.UserRegistrationDto;
import com.carbonfootprint.entity.User;
import com.carbonfootprint.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.Random;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    public String registerUser(UserRegistrationDto userDto) {
        // Check if email already exists
        if (userRepository.existsByEmail(userDto.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        
        // Generate unique user ID
        String userId = generateUniqueUserId();
        
        // Create new user
        User user = new User(
            userId,
            userDto.getName(),
            userDto.getEmail(),
            userDto.getAge(),
            userDto.getInstitute(),
            userDto.getDepartment(),
            userDto.getYear()
        );
        
        userRepository.save(user);
        return userId;
    }
    
    public Optional<User> findByUserId(String userId) {
        return userRepository.findByUserId(userId);
    }
    
    public boolean userExists(String userId) {
        return userRepository.existsByUserId(userId);
    }
    
    private String generateUniqueUserId() {
        String userId;
        do {
            userId = generateRandomUserId();
        } while (userRepository.existsByUserId(userId));
        
        return userId;
    }
    
    private String generateRandomUserId() {
        Random random = new Random();
        int number = random.nextInt(900) + 100; // 3-digit number (100-999)
        char letter = (char) ('a' + random.nextInt(26)); // random lowercase letter
        return number + String.valueOf(letter);
    }
}