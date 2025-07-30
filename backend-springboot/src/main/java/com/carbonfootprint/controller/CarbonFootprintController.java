package com.carbonfootprint.controller;

import com.carbonfootprint.dto.CarbonCalculationDto;
import com.carbonfootprint.dto.RankingDto;
import com.carbonfootprint.service.CarbonFootprintService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/carbon")
@CrossOrigin(origins = "*")
public class CarbonFootprintController {
    
    @Autowired
    private CarbonFootprintService carbonFootprintService;
    
    @PostMapping("/calculate")
    public ResponseEntity<Map<String, Object>> calculateCarbonFootprint(@Valid @RequestBody CarbonCalculationDto calculationDto) {
        try {
            Map<String, Object> result = carbonFootprintService.calculateCarbonFootprint(calculationDto);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", result);
            
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @GetMapping("/rankings")
    public ResponseEntity<Map<String, Object>> getRankings() {
        List<RankingDto> rankings = carbonFootprintService.getRankings();
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", rankings);
        
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> getStatistics() {
        Map<String, Object> stats = carbonFootprintService.getStatistics();
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", stats);
        
        return ResponseEntity.ok(response);
    }
}