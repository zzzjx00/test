package com.mentalhealth.dto;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 任务数据传输对象
 * 用于前后端交换心理健康任务信息
 */
@Data
public class TaskDTO {
    private Long id;
    private String title;
    private String description;
    private String type; // 任务类型：日常记录、放松练习、身体活动等
    private String priority; // 优先级：低、中、高
    private LocalDateTime dueDate; // 截止日期
    private LocalDateTime reminder; // 提醒时间
    private boolean completed; // 是否已完成
    private LocalDateTime completedAt; // 完成时间
    private LocalDateTime createdAt; // 创建时间
}