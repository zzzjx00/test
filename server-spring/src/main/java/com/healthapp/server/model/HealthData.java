package com.healthapp.server.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "health_data")
public class HealthData {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    private Double height; // 身高（厘米）
    
    private Double weight; // 体重（千克）
    
    private Double bmi; // 体质指数
    
    private Integer heartRate; // 心率（次/分钟）
    
    private Integer systolicPressure; // 收缩压（mmHg）
    
    private Integer diastolicPressure; // 舒张压（mmHg）
    
    private Double bloodSugar; // 血糖（mmol/L）
    
    private Double bloodOxygen; // 血氧饱和度（%）
    
    private Integer sleepDuration; // 睡眠时长（分钟）
    
    private Integer stepCount; // 步数
    
    private String healthStatus; // 健康状态评估
    
    private String riskLevel; // 风险等级
    
    @Temporal(TemporalType.TIMESTAMP)
    private Date recordTime; // 记录时间
    
    @PrePersist
    protected void onCreate() {
        recordTime = new Date();
    }
}