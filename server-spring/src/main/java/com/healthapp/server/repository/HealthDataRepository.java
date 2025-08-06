package com.healthapp.server.repository;

import com.healthapp.server.model.HealthData;
import com.healthapp.server.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

@Repository
public interface HealthDataRepository extends JpaRepository<HealthData, Long> {
    
    List<HealthData> findByUser(User user);
    
    List<HealthData> findByUserOrderByRecordTimeDesc(User user);
    
    List<HealthData> findByUserAndRecordTimeBetween(User user, Date startDate, Date endDate);
    
    HealthData findTopByUserOrderByRecordTimeDesc(User user);
}