package com.mentalhealth.dto;

import lombok.Data;

import java.time.LocalDateTime;

/**
 * 用户数据传输对象
 * 用于前后端交换用户信息
 */
@Data
public class UserDTO {
    private Long id;
    private String username;
    private String nickname;
    private String phone;
    private String gender;
    private Integer age;
    private String avatar;
    private String role;
    private LocalDateTime createdAt;
}