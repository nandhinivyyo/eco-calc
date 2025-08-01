package com.carbonfootprint.dto;

public class RankingDto {
    private Integer rank;
    private String userId;
    private String name;
    private String institute;
    private String department;
    private String year;
    private Integer age;
    private Double carbonFootprint;
    
    // Constructors
    public RankingDto() {}
    
    public RankingDto(Integer rank, String userId, String name, String institute, String department, String year, Integer age, Double carbonFootprint) {
        this.rank = rank;
        this.userId = userId;
        this.name = name;
        this.institute = institute;
        this.department = department;
        this.year = year;
        this.age = age;
        this.carbonFootprint = carbonFootprint;
    }
    
    // Getters and Setters
    public Integer getRank() { return rank; }
    public void setRank(Integer rank) { this.rank = rank; }
    
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getInstitute() { return institute; }
    public void setInstitute(String institute) { this.institute = institute; }
    
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    
    public String getYear() { return year; }
    public void setYear(String year) { this.year = year; }
    
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    
    public Double getCarbonFootprint() { return carbonFootprint; }
    public void setCarbonFootprint(Double carbonFootprint) { this.carbonFootprint = carbonFootprint; }
}