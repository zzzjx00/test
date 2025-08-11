package com.mentalhealth.dto;

import lombok.Data;

import java.util.List;

/**
 * 问题数据传输对象
 * 用于前后端交换测评问题信息
 */
@Data
public class QuestionDTO {
    private Long id;
    private String content;
    private String type; // 问题类型：单选、多选、填空等
    private Integer order; // 问题顺序
    private List<OptionDTO> options;
}