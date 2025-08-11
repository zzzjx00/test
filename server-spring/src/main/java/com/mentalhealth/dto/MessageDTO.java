package com.mentalhealth.dto;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 消息数据传输对象
 * 用于前后端交换聊天消息信息
 */
@Data
public class MessageDTO {
    private Long id;
    private Long chatId;
    private String content;
    private String type; // 消息类型：user（用户消息）、ai（AI回复）
    private LocalDateTime createdAt;
}