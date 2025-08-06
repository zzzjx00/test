package com.healthapp.server.service;

import com.healthapp.server.model.HealthData;
import com.healthapp.server.model.User;
import com.healthapp.server.repository.HealthDataRepository;
import com.healthapp.server.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class HealthDataService {

    @Autowired
    private HealthDataRepository healthDataRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public List<HealthData> getAllHealthData() {
        return healthDataRepository.findAll();
    }
    
    public Optional<HealthData> getHealthDataById(Long id) {
        return healthDataRepository.findById(id);
    }
    
    public List<HealthData> getHealthDataByUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("未找到用户ID: " + userId));
        return healthDataRepository.findByUserOrderByRecordTimeDesc(user);
    }
    
    public List<HealthData> getHealthDataByUserAndDateRange(Long userId, Date startDate, Date endDate) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("未找到用户ID: " + userId));
        return healthDataRepository.findByUserAndRecordTimeBetween(user, startDate, endDate);
    }
    
    public HealthData getLatestHealthDataByUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("未找到用户ID: " + userId));
        return healthDataRepository.findTopByUserOrderByRecordTimeDesc(user);
    }
    
    public HealthData createHealthData(Long userId, HealthData healthData) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("未找到用户ID: " + userId));
        
        healthData.setUser(user);
        
        // 计算BMI
        if (healthData.getHeight() != null && healthData.getWeight() != null) {
            double heightInMeters = healthData.getHeight() / 100.0;
            double bmi = healthData.getWeight() / (heightInMeters * heightInMeters);
            healthData.setBmi(Math.round(bmi * 10.0) / 10.0); // 保留一位小数
        }
        
        // 评估健康状态
        assessHealthStatus(healthData);
        
        return healthDataRepository.save(healthData);
    }
    
    public HealthData updateHealthData(Long id, HealthData healthDataDetails) {
        HealthData healthData = healthDataRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("未找到健康数据ID: " + id));
        
        healthData.setHeight(healthDataDetails.getHeight());
        healthData.setWeight(healthDataDetails.getWeight());
        healthData.setHeartRate(healthDataDetails.getHeartRate());
        healthData.setSystolicPressure(healthDataDetails.getSystolicPressure());
        healthData.setDiastolicPressure(healthDataDetails.getDiastolicPressure());
        healthData.setBloodSugar(healthDataDetails.getBloodSugar());
        healthData.setBloodOxygen(healthDataDetails.getBloodOxygen());
        healthData.setSleepDuration(healthDataDetails.getSleepDuration());
        healthData.setStepCount(healthDataDetails.getStepCount());
        
        // 重新计算BMI
        if (healthData.getHeight() != null && healthData.getWeight() != null) {
            double heightInMeters = healthData.getHeight() / 100.0;
            double bmi = healthData.getWeight() / (heightInMeters * heightInMeters);
            healthData.setBmi(Math.round(bmi * 10.0) / 10.0); // 保留一位小数
        }
        
        // 重新评估健康状态
        assessHealthStatus(healthData);
        
        return healthDataRepository.save(healthData);
    }
    
    public void deleteHealthData(Long id) {
        healthDataRepository.deleteById(id);
    }
    
    // 评估健康状态和风险等级
    private void assessHealthStatus(HealthData healthData) {
        StringBuilder status = new StringBuilder();
        String riskLevel = "低风险";
        int riskScore = 0;
        
        // 评估BMI
        if (healthData.getBmi() != null) {
            if (healthData.getBmi() < 18.5) {
                status.append("体重过轻; ");
                riskScore += 1;
            } else if (healthData.getBmi() >= 18.5 && healthData.getBmi() < 24) {
                status.append("体重正常; ");
            } else if (healthData.getBmi() >= 24 && healthData.getBmi() < 28) {
                status.append("超重; ");
                riskScore += 2;
            } else {
                status.append("肥胖; ");
                riskScore += 3;
            }
        }
        
        // 评估血压
        if (healthData.getSystolicPressure() != null && healthData.getDiastolicPressure() != null) {
            if (healthData.getSystolicPressure() >= 140 || healthData.getDiastolicPressure() >= 90) {
                status.append("高血压; ");
                riskScore += 3;
            } else if (healthData.getSystolicPressure() >= 130 || healthData.getDiastolicPressure() >= 85) {
                status.append("血压偏高; ");
                riskScore += 2;
            } else if (healthData.getSystolicPressure() < 90 || healthData.getDiastolicPressure() < 60) {
                status.append("低血压; ");
                riskScore += 1;
            } else {
                status.append("血压正常; ");
            }
        }
        
        // 评估心率
        if (healthData.getHeartRate() != null) {
            if (healthData.getHeartRate() > 100) {
                status.append("心率过快; ");
                riskScore += 2;
            } else if (healthData.getHeartRate() < 60) {
                status.append("心率过慢; ");
                riskScore += 1;
            } else {
                status.append("心率正常; ");
            }
        }
        
        // 评估血糖
        if (healthData.getBloodSugar() != null) {
            if (healthData.getBloodSugar() > 7.0) {
                status.append("血糖偏高; ");
                riskScore += 3;
            } else if (healthData.getBloodSugar() < 3.9) {
                status.append("血糖偏低; ");
                riskScore += 2;
            } else {
                status.append("血糖正常; ");
            }
        }
        
        // 评估血氧
        if (healthData.getBloodOxygen() != null) {
            if (healthData.getBloodOxygen() < 95) {
                status.append("血氧偏低; ");
                riskScore += 3;
            } else {
                status.append("血氧正常; ");
            }
        }
        
        // 评估睡眠
        if (healthData.getSleepDuration() != null) {
            int sleepHours = healthData.getSleepDuration() / 60;
            if (sleepHours < 6) {
                status.append("睡眠不足; ");
                riskScore += 1;
            } else if (sleepHours > 9) {
                status.append("睡眠过多; ");
                riskScore += 1;
            } else {
                status.append("睡眠充足; ");
            }
        }
        
        // 设置风险等级
        if (riskScore >= 6) {
            riskLevel = "高风险";
        } else if (riskScore >= 3) {
            riskLevel = "中风险";
        }
        
        healthData.setHealthStatus(status.toString());
        healthData.setRiskLevel(riskLevel);
    }
}