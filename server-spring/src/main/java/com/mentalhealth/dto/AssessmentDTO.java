package com.mentalhealth.dto;

import lombok.Data;

import java.util.List;

/**
 * 心理测评数据传输对象
 * 用于前后端交换心理测评信息
 */
@Data
public class AssessmentDTO {
    private Long id;
    private String title;
    private String description;
    private String type;
    private Integer estimatedTime; // 预计完成时间（分钟）
    private String imageUrl;
    private List<QuestionDTO> questions;
}