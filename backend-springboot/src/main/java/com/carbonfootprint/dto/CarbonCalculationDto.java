package com.carbonfootprint.dto;

import jakarta.validation.constraints.NotBlank;

public class CarbonCalculationDto {
    
    @NotBlank(message = "User ID is required")
    private String userId;
    
    // Transportation
    private Double carMiles;
    private String carType;
    private Double publicTransportHours;
    private Integer flightsPerYear;
    
    // Energy
    private Double electricityBill;
    private String heatingType;
    private String homeSize;
    
    // Lifestyle
    private String dietType;
    private String shoppingFrequency;
    private String recyclingFrequency;
    
    // Constructors
    public CarbonCalculationDto() {}
    
    // Getters and Setters
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    
    public Double getCarMiles() { return carMiles; }
    public void setCarMiles(Double carMiles) { this.carMiles = carMiles; }
    
    public String getCarType() { return carType; }
    public void setCarType(String carType) { this.carType = carType; }
    
    public Double getPublicTransportHours() { return publicTransportHours; }
    public void setPublicTransportHours(Double publicTransportHours) { this.publicTransportHours = publicTransportHours; }
    
    public Integer getFlightsPerYear() { return flightsPerYear; }
    public void setFlightsPerYear(Integer flightsPerYear) { this.flightsPerYear = flightsPerYear; }
    
    public Double getElectricityBill() { return electricityBill; }
    public void setElectricityBill(Double electricityBill) { this.electricityBill = electricityBill; }
    
    public String getHeatingType() { return heatingType; }
    public void setHeatingType(String heatingType) { this.heatingType = heatingType; }
    
    public String getHomeSize() { return homeSize; }
    public void setHomeSize(String homeSize) { this.homeSize = homeSize; }
    
    public String getDietType() { return dietType; }
    public void setDietType(String dietType) { this.dietType = dietType; }
    
    public String getShoppingFrequency() { return shoppingFrequency; }
    public void setShoppingFrequency(String shoppingFrequency) { this.shoppingFrequency = shoppingFrequency; }
    
    public String getRecyclingFrequency() { return recyclingFrequency; }
    public void setRecyclingFrequency(String recyclingFrequency) { this.recyclingFrequency = recyclingFrequency; }
}