package com.carbonfootprint.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "carbon_footprints")
public class CarbonFootprint {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", referencedColumnName = "user_id")
    private User user;
    
    // Transportation data
    @Column(name = "car_miles")
    private Double carMiles;
    
    @Column(name = "car_type")
    private String carType;
    
    @Column(name = "public_transport_hours")
    private Double publicTransportHours;
    
    @Column(name = "flights_per_year")
    private Integer flightsPerYear;
    
    // Energy data
    @Column(name = "electricity_bill")
    private Double electricityBill;
    
    @Column(name = "heating_type")
    private String heatingType;
    
    @Column(name = "home_size")
    private String homeSize;
    
    // Lifestyle data
    @Column(name = "diet_type")
    private String dietType;
    
    @Column(name = "shopping_frequency")
    private String shoppingFrequency;
    
    @Column(name = "recycling_frequency")
    private String recyclingFrequency;
    
    // Calculated result
    @Column(name = "total_emissions")
    private Double totalEmissions;
    
    @Column(name = "transport_emissions")
    private Double transportEmissions;
    
    @Column(name = "energy_emissions")
    private Double energyEmissions;
    
    @Column(name = "lifestyle_emissions")
    private Double lifestyleEmissions;
    
    @Column(name = "calculated_at")
    private LocalDateTime calculatedAt;
    
    @PrePersist
    protected void onCreate() {
        calculatedAt = LocalDateTime.now();
    }
    
    // Constructors
    public CarbonFootprint() {}
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    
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
    
    public Double getTotalEmissions() { return totalEmissions; }
    public void setTotalEmissions(Double totalEmissions) { this.totalEmissions = totalEmissions; }
    
    public Double getTransportEmissions() { return transportEmissions; }
    public void setTransportEmissions(Double transportEmissions) { this.transportEmissions = transportEmissions; }
    
    public Double getEnergyEmissions() { return energyEmissions; }
    public void setEnergyEmissions(Double energyEmissions) { this.energyEmissions = energyEmissions; }
    
    public Double getLifestyleEmissions() { return lifestyleEmissions; }
    public void setLifestyleEmissions(Double lifestyleEmissions) { this.lifestyleEmissions = lifestyleEmissions; }
    
    public LocalDateTime getCalculatedAt() { return calculatedAt; }
    public void setCalculatedAt(LocalDateTime calculatedAt) { this.calculatedAt = calculatedAt; }
}