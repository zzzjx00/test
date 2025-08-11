package com.mentalhealth.controller;

import com.mentalhealth.dto.MessageDTO;
import com.mentalhealth.entity.Chat;
import com.mentalhealth.entity.User;
import com.mentalhealth.service.ChatService;
import com.mentalhealth.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;
import java.util.Map;

/**
 * 聊天控制器
 * 处理AI聊天相关的请求
 */
@RestController
@RequestMapping("/api/chats")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @Autowired
    private UserService userService;

    /**
     * 发送消息
     * @param messageDTO 消息内容
     * @return AI回复的消息
     */
    @PostMapping("/send")
    public ResponseEntity<MessageDTO> sendMessage(@Valid @RequestBody MessageDTO messageDTO) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 处理消息并获取AI回复
        MessageDTO response = chatService.processMessage(messageDTO, user);
        return ResponseEntity.ok(response);
    }

    /**
     * 获取聊天历史
     * @param chatId 聊天ID
     * @return 消息列表
     */
    @GetMapping("/{chatId}/messages")
    public ResponseEntity<List<MessageDTO>> getChatHistory(@PathVariable Long chatId) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 获取聊天历史
        List<MessageDTO> messages = chatService.getChatHistory(chatId, user);
        return ResponseEntity.ok(messages);
    }

    /**
     * 获取用户的所有聊天
     * @return 聊天列表
     */
    @GetMapping
    public ResponseEntity<List<Chat>> getUserChats() {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 获取用户的所有聊天
        List<Chat> chats = chatService.getUserChats(user);
        return ResponseEntity.ok(chats);
    }

    /**
     * 创建新的聊天
     * @param requestBody 请求体，包含聊天标题
     * @return 创建的聊天
     */
    @PostMapping
    public ResponseEntity<Chat> createChat(@RequestBody Map<String, String> requestBody) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 创建新的聊天
        String title = requestBody.getOrDefault("title", "新的聊天");
        Chat chat = chatService.createChat(title, user);
        return ResponseEntity.ok(chat);
    }

    /**
     * 删除聊天
     * @param chatId 聊天ID
     * @return 操作结果
     */
    @DeleteMapping("/{chatId}")
    public ResponseEntity<?> deleteChat(@PathVariable Long chatId) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 删除聊天
        chatService.deleteChat(chatId, user);
        return ResponseEntity.ok().body("聊天已删除");
    }
}