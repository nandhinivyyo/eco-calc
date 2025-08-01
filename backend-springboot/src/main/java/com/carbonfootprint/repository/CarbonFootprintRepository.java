package com.carbonfootprint.repository;

import com.carbonfootprint.entity.CarbonFootprint;
import com.carbonfootprint.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CarbonFootprintRepository extends JpaRepository<CarbonFootprint, Long> {
    
    List<CarbonFootprint> findByUserOrderByCalculatedAtDesc(User user);
    
    Optional<CarbonFootprint> findTopByUserOrderByCalculatedAtDesc(User user);
    
    @Query("SELECT cf FROM CarbonFootprint cf WHERE cf.id IN " +
           "(SELECT MIN(cf2.id) FROM CarbonFootprint cf2 GROUP BY cf2.user.userId) " +
           "ORDER BY cf.totalEmissions ASC")
    List<CarbonFootprint> findAllOrderByTotalEmissionsAsc();
    
    @Query("SELECT AVG(cf.totalEmissions) FROM CarbonFootprint cf")
    Double findAverageEmissions();
    
    @Query("SELECT MIN(cf.totalEmissions) FROM CarbonFootprint cf")
    Double findMinimumEmissions();
    
    @Query("SELECT COUNT(DISTINCT cf.user) FROM CarbonFootprint cf")
    Long countDistinctUsers();
}