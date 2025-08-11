package com.mentalhealth.dto;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 测评结果数据传输对象
 * 用于前后端交换测评结果信息
 */
@Data
public class AssessmentResultDTO {
    private Long id;
    private Long assessmentId;
    private String assessmentTitle;
    private Integer score;
    private String level; // 结果等级：正常、轻度、中度、重度等
    private String summary; // 结果摘要
    private String recommendation; // 建议
    private List<AnswerDTO> answers;
    private LocalDateTime createdAt;
}