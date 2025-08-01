package com.carbonfootprint.service;

import com.carbonfootprint.dto.CarbonCalculationDto;
import com.carbonfootprint.dto.RankingDto;
import com.carbonfootprint.entity.CarbonFootprint;
import com.carbonfootprint.entity.User;
import com.carbonfootprint.repository.CarbonFootprintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.IntStream;

@Service
public class CarbonFootprintService {
    
    @Autowired
    private CarbonFootprintRepository carbonFootprintRepository;
    
    @Autowired
    private UserService userService;
    
    public Map<String, Object> calculateCarbonFootprint(CarbonCalculationDto calculationDto) {
        // Find user
        User user = userService.findByUserId(calculationDto.getUserId())
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Calculate emissions
        double transportEmissions = calculateTransportEmissions(calculationDto);
        double energyEmissions = calculateEnergyEmissions(calculationDto);
        double lifestyleEmissions = calculateLifestyleEmissions(calculationDto);
        double totalEmissions = transportEmissions + energyEmissions + lifestyleEmissions;
        
        // Create carbon footprint record
        CarbonFootprint carbonFootprint = new CarbonFootprint();
        carbonFootprint.setUser(user);
        carbonFootprint.setCarMiles(calculationDto.getCarMiles());
        carbonFootprint.setCarType(calculationDto.getCarType());
        carbonFootprint.setPublicTransportHours(calculationDto.getPublicTransportHours());
        carbonFootprint.setFlightsPerYear(calculationDto.getFlightsPerYear());
        carbonFootprint.setElectricityBill(calculationDto.getElectricityBill());
        carbonFootprint.setHeatingType(calculationDto.getHeatingType());
        carbonFootprint.setHomeSize(calculationDto.getHomeSize());
        carbonFootprint.setDietType(calculationDto.getDietType());
        carbonFootprint.setShoppingFrequency(calculationDto.getShoppingFrequency());
        carbonFootprint.setRecyclingFrequency(calculationDto.getRecyclingFrequency());
        carbonFootprint.setTransportEmissions(transportEmissions);
        carbonFootprint.setEnergyEmissions(energyEmissions);
        carbonFootprint.setLifestyleEmissions(lifestyleEmissions);
        carbonFootprint.setTotalEmissions(totalEmissions);
        
        carbonFootprintRepository.save(carbonFootprint);
        
        // Prepare response
        Map<String, Object> result = new HashMap<>();
        result.put("totalEmissions", Math.round(totalEmissions * 100.0) / 100.0);
        result.put("transportEmissions", Math.round(transportEmissions * 100.0) / 100.0);
        result.put("energyEmissions", Math.round(energyEmissions * 100.0) / 100.0);
        result.put("lifestyleEmissions", Math.round(lifestyleEmissions * 100.0) / 100.0);
        result.put("impactLevel", getImpactLevel(totalEmissions));
        result.put("userId", calculationDto.getUserId());
        
        return result;
    }
    
    public List<RankingDto> getRankings() {
        List<CarbonFootprint> carbonFootprints = carbonFootprintRepository.findAllOrderByTotalEmissionsAsc();
        
        return IntStream.range(0, carbonFootprints.size())
            .mapToObj(i -> {
                CarbonFootprint cf = carbonFootprints.get(i);
                return new RankingDto(
                    i + 1, // rank (1-indexed)
                    cf.getUser().getUserId(),
                    cf.getUser().getName(),
                    cf.getUser().getInstitute(),
                    cf.getUser().getDepartment(),
                    cf.getUser().getYear(),
                    cf.getUser().getAge(),
                    cf.getTotalEmissions()
                );
            })
            .toList();
    }
    
    public Map<String, Object> getStatistics() {
        Map<String, Object> stats = new HashMap<>();
        
        Double averageEmissions = carbonFootprintRepository.findAverageEmissions();
        Double minimumEmissions = carbonFootprintRepository.findMinimumEmissions();
        Long totalUsers = carbonFootprintRepository.countDistinctUsers();
        
        stats.put("averageEmissions", averageEmissions != null ? Math.round(averageEmissions * 100.0) / 100.0 : 0.0);
        stats.put("bestPerformance", minimumEmissions != null ? Math.round(minimumEmissions * 100.0) / 100.0 : 0.0);
        stats.put("totalUsers", totalUsers != null ? totalUsers : 0L);
        
        return stats;
    }
    
    private double calculateTransportEmissions(CarbonCalculationDto dto) {
        double emissions = 0.0;
        
        // Car emissions
        if (dto.getCarMiles() != null && dto.getCarMiles() > 0) {
            double factor = getCarEmissionFactor(dto.getCarType());
            emissions += dto.getCarMiles() * factor * 52; // weekly to annual
        }
        
        // Public transport emissions
        if (dto.getPublicTransportHours() != null && dto.getPublicTransportHours() > 0) {
            emissions += dto.getPublicTransportHours() * 0.1 * 52; // 0.1 kg CO2 per hour
        }
        
        // Flight emissions
        if (dto.getFlightsPerYear() != null && dto.getFlightsPerYear() > 0) {
            emissions += dto.getFlightsPerYear() * 1100; // avg 1100 kg CO2 per flight
        }
        
        return emissions;
    }
    
    private double calculateEnergyEmissions(CarbonCalculationDto dto) {
        double emissions = 0.0;
        
        // Electricity emissions
        if (dto.getElectricityBill() != null && dto.getElectricityBill() > 0) {
            emissions += dto.getElectricityBill() * 0.5 * 12; // 0.5 kg CO2 per dollar, monthly to annual
        }
        
        // Heating emissions
        double heatingFactor = getHeatingEmissionFactor(dto.getHeatingType());
        double sizeFactor = getHomeSizeFactor(dto.getHomeSize());
        emissions += heatingFactor * sizeFactor;
        
        return emissions;
    }
    
    private double calculateLifestyleEmissions(CarbonCalculationDto dto) {
        double emissions = 0.0;
        
        // Diet emissions
        emissions += getDietEmissionFactor(dto.getDietType());
        
        // Shopping emissions
        emissions += getShoppingEmissionFactor(dto.getShoppingFrequency());
        
        // Recycling benefit (negative emissions)
        emissions -= getRecyclingBenefit(dto.getRecyclingFrequency());
        
        return Math.max(emissions, 0); // Ensure non-negative
    }
    
    private double getCarEmissionFactor(String carType) {
        if (carType == null) return 5.0; // default
        return switch (carType.toLowerCase()) {
            case "electric" -> 0.0;
            case "hybrid" -> 2.5;
            case "compact" -> 4.0;
            case "sedan" -> 5.0;
            case "suv" -> 7.0;
            default -> 5.0;
        };
    }
    
    private double getHeatingEmissionFactor(String heatingType) {
        if (heatingType == null) return 2000.0; // default
        return switch (heatingType.toLowerCase()) {
            case "electric" -> 1500.0;
            case "gas" -> 2000.0;
            case "oil" -> 2500.0;
            case "solar" -> 500.0;
            default -> 2000.0;
        };
    }
    
    private double getHomeSizeFactor(String homeSize) {
        if (homeSize == null) return 1.0; // default
        return switch (homeSize.toLowerCase()) {
            case "small" -> 0.7;
            case "medium" -> 1.0;
            case "large" -> 1.5;
            default -> 1.0;
        };
    }
    
    private double getDietEmissionFactor(String dietType) {
        if (dietType == null) return 2000.0; // default
        return switch (dietType.toLowerCase()) {
            case "vegetarian" -> 1500.0;
            case "vegan" -> 1200.0;
            case "pescatarian" -> 1700.0;
            case "omnivore" -> 2000.0;
            default -> 2000.0;
        };
    }
    
    private double getShoppingEmissionFactor(String shoppingFrequency) {
        if (shoppingFrequency == null) return 500.0; // default
        return switch (shoppingFrequency.toLowerCase()) {
            case "rarely" -> 200.0;
            case "monthly" -> 500.0;
            case "weekly" -> 800.0;
            case "daily" -> 1200.0;
            default -> 500.0;
        };
    }
    
    private double getRecyclingBenefit(String recyclingFrequency) {
        if (recyclingFrequency == null) return 0.0; // default
        return switch (recyclingFrequency.toLowerCase()) {
            case "never" -> 0.0;
            case "sometimes" -> 100.0;
            case "often" -> 200.0;
            case "always" -> 300.0;
            default -> 0.0;
        };
    }
    
    private String getImpactLevel(double totalEmissions) {
        if (totalEmissions < 5000) return "Low";
        else if (totalEmissions < 10000) return "Medium";
        else return "High";
    }
}