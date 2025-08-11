package com.mentalhealth.dto;

import lombok.Data;

/**
 * 答案数据传输对象
 * 用于前后端交换测评答案信息
 */
@Data
public class AnswerDTO {
    private Long id;
    private Long questionId;
    private Long optionId;
}