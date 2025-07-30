package com.carbonfootprint.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class UserRegistrationDto {
    
    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
    private String name;
    
    @NotBlank(message = "Email is required")
    @Email(message = "Email should be valid")
    private String email;
    
    private Integer age;
    private String institute;
    private String department;
    private String year;
    
    // Constructors
    public UserRegistrationDto() {}
    
    public UserRegistrationDto(String name, String email, Integer age, String institute, String department, String year) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.institute = institute;
        this.department = department;
        this.year = year;
    }
    
    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    
    public String getInstitute() { return institute; }
    public void setInstitute(String institute) { this.institute = institute; }
    
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    
    public String getYear() { return year; }
    public void setYear(String year) { this.year = year; }
}