package com.healthapp.server.controller;

import com.healthapp.server.model.HealthData;
import com.healthapp.server.service.HealthDataService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/health-data")
public class HealthDataController {
    
    @Autowired
    private HealthDataService healthDataService;
    
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<HealthData>> getAllHealthData() {
        List<HealthData> healthDataList = healthDataService.getAllHealthData();
        return ResponseEntity.ok(healthDataList);
    }
    
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<?> getHealthDataById(@PathVariable Long id) {
        return healthDataService.getHealthDataById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<List<HealthData>> getHealthDataByUser(@PathVariable Long userId) {
        List<HealthData> healthDataList = healthDataService.getHealthDataByUser(userId);
        return ResponseEntity.ok(healthDataList);
    }
    
    @GetMapping("/user/{userId}/latest")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<HealthData> getLatestHealthDataByUser(@PathVariable Long userId) {
        HealthData healthData = healthDataService.getLatestHealthDataByUser(userId);
        return ResponseEntity.ok(healthData);
    }
    
    @GetMapping("/user/{userId}/date-range")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<List<HealthData>> getHealthDataByUserAndDateRange(
            @PathVariable Long userId,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date startDate,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date endDate) {
        List<HealthData> healthDataList = healthDataService.getHealthDataByUserAndDateRange(userId, startDate, endDate);
        return ResponseEntity.ok(healthDataList);
    }
    
    @PostMapping("/user/{userId}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<HealthData> createHealthData(@PathVariable Long userId, @RequestBody HealthData healthData) {
        HealthData createdHealthData = healthDataService.createHealthData(userId, healthData);
        return ResponseEntity.ok(createdHealthData);
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public ResponseEntity<HealthData> updateHealthData(@PathVariable Long id, @RequestBody HealthData healthDataDetails) {
        HealthData updatedHealthData = healthDataService.updateHealthData(id, healthDataDetails);
        return ResponseEntity.ok(updatedHealthData);
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteHealthData(@PathVariable Long id) {
        healthDataService.deleteHealthData(id);
        return ResponseEntity.ok(new AuthController.MessageResponse("健康数据已成功删除"));
    }
}