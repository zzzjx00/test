package com.mentalhealth.dto;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 聊天数据传输对象
 * 用于前后端交换聊天信息
 */
@Data
public class ChatDTO {
    private Long id;
    private String title;
    private List<MessageDTO> messages;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}