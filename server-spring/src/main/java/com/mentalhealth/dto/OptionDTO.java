package com.mentalhealth.dto;

import lombok.Data;

/**
 * 选项数据传输对象
 * 用于前后端交换测评选项信息
 */
@Data
public class OptionDTO {
    private Long id;
    private String content;
    private Integer value; // 选项分值
    private Integer order; // 选项顺序
}