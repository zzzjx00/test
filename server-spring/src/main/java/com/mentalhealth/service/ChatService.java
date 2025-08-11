package com.mentalhealth.service;

import com.mentalhealth.dto.MessageDTO;
import com.mentalhealth.entity.Chat;
import com.mentalhealth.entity.Message;
import com.mentalhealth.entity.User;
import com.mentalhealth.repository.ChatRepository;
import com.mentalhealth.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 聊天服务
 * 处理AI聊天相关的业务逻辑
 */
@Service
public class ChatService {

    @Autowired
    private ChatRepository chatRepository;

    @Autowired
    private MessageRepository messageRepository;

    /**
     * 处理用户发送的消息并获取AI回复
     * @param messageDTO 用户消息
     * @param user 当前用户
     * @return AI回复的消息
     */
    @Transactional
    public MessageDTO processMessage(MessageDTO messageDTO, User user) {
        // 获取或创建聊天
        Chat chat;
        if (messageDTO.getChatId() != null) {
            chat = chatRepository.findById(messageDTO.getChatId())
                    .orElseThrow(() -> new RuntimeException("聊天不存在"));
            
            // 验证聊天是否属于当前用户
            if (!chat.getUser().getId().equals(user.getId())) {
                throw new RuntimeException("无权访问此聊天");
            }
        } else {
            // 创建新的聊天
            chat = new Chat();
            chat.setTitle("新的聊天");
            chat.setUser(user);
            chat = chatRepository.save(chat);
        }
        
        // 保存用户消息
        Message userMessage = new Message();
        userMessage.setChat(chat);
        userMessage.setContent(messageDTO.getContent());
        userMessage.setType("user");
        messageRepository.save(userMessage);
        
        // 生成AI回复
        String aiReply = generateAIReply(messageDTO.getContent());
        
        // 保存AI回复
        Message aiMessage = new Message();
        aiMessage.setChat(chat);
        aiMessage.setContent(aiReply);
        aiMessage.setType("ai");
        aiMessage = messageRepository.save(aiMessage);
        
        // 更新聊天标题（如果是新聊天）
        if (chat.getTitle().equals("新的聊天")) {
            String title = generateChatTitle(messageDTO.getContent());
            chat.setTitle(title);
            chatRepository.save(chat);
        }
        
        // 转换为DTO并返回
        MessageDTO responseDTO = new MessageDTO();
        responseDTO.setId(aiMessage.getId());
        responseDTO.setChatId(chat.getId());
        responseDTO.setContent(aiMessage.getContent());
        responseDTO.setType(aiMessage.getType());
        responseDTO.setCreatedAt(aiMessage.getCreatedAt());
        
        return responseDTO;
    }

    /**
     * 获取聊天历史
     * @param chatId 聊天ID
     * @param user 当前用户
     * @return 消息列表
     */
    public List<MessageDTO> getChatHistory(Long chatId, User user) {
        // 获取聊天
        Chat chat = chatRepository.findById(chatId)
                .orElseThrow(() -> new RuntimeException("聊天不存在"));
        
        // 验证聊天是否属于当前用户
        if (!chat.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("无权访问此聊天");
        }
        
        // 获取消息并转换为DTO
        return chat.getMessages().stream()
                .map(message -> {
                    MessageDTO dto = new MessageDTO();
                    dto.setId(message.getId());
                    dto.setChatId(chat.getId());
                    dto.setContent(message.getContent());
                    dto.setType(message.getType());
                    dto.setCreatedAt(message.getCreatedAt());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    /**
     * 获取用户的所有聊天
     * @param user 当前用户
     * @return 聊天列表
     */
    public List<Chat> getUserChats(User user) {
        return chatRepository.findByUserOrderByUpdatedAtDesc(user);
    }

    /**
     * 创建新的聊天
     * @param title 聊天标题
     * @param user 当前用户
     * @return 创建的聊天
     */
    public Chat createChat(String title, User user) {
        Chat chat = new Chat();
        chat.setTitle(title);
        chat.setUser(user);
        return chatRepository.save(chat);
    }

    /**
     * 删除聊天
     * @param chatId 聊天ID
     * @param user 当前用户
     */
    @Transactional
    public void deleteChat(Long chatId, User user) {
        // 获取聊天
        Chat chat = chatRepository.findById(chatId)
                .orElseThrow(() -> new RuntimeException("聊天不存在"));
        
        // 验证聊天是否属于当前用户
        if (!chat.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("无权删除此聊天");
        }
        
        // 删除聊天
        chatRepository.delete(chat);
    }

    /**
     * 生成AI回复
     * 注意：这是一个简单的模拟实现，实际应用中应该调用专业的AI服务
     * @param userMessage 用户消息
     * @return AI回复
     */
    private String generateAIReply(String userMessage) {
        // 简单的关键词匹配回复
        if (userMessage.contains("你好") || userMessage.contains("嗨") || userMessage.contains("hi")) {
            return "你好！我是你的AI心理健康助手，有什么可以帮助你的吗？";
        } else if (userMessage.contains("心情不好") || userMessage.contains("难过") || userMessage.contains("伤心")) {
            return "我很理解你现在的感受。当我们感到难过时，可以尝试做一些让自己开心的事情，比如听音乐、散步或者与朋友聊天。你想聊聊是什么让你感到难过吗？";
        } else if (userMessage.contains("压力") || userMessage.contains("焦虑") || userMessage.contains("紧张")) {
            return "面对压力是很正常的。你可以尝试一些放松技巧，比如深呼吸、冥想或者轻度运动。记住，适当的休息也很重要。你最近遇到了什么压力事件吗？";
        } else if (userMessage.contains("失眠") || userMessage.contains("睡不着")) {
            return "睡眠问题可能会影响我们的情绪和健康。建议你尝试规律作息、睡前避免使用电子设备、创造舒适的睡眠环境。如果问题持续，可以考虑咨询专业医生。";
        } else if (userMessage.contains("谢谢") || userMessage.contains("感谢")) {
            return "不客气！我很高兴能帮到你。如果你有任何其他问题，随时可以来找我聊聊。";
        } else {
            return "我理解你的感受。作为你的AI心理健康助手，我会一直在这里支持你。你可以随时与我分享你的想法和感受，我会尽力提供帮助和建议。";
        }
    }

    /**
     * 生成聊天标题
     * @param firstMessage 首条消息
     * @return 聊天标题
     */
    private String generateChatTitle(String firstMessage) {
        // 简单地截取首条消息的前10个字符作为标题
        if (firstMessage.length() <= 10) {
            return firstMessage;
        } else {
            return firstMessage.substring(0, 10) + "...";
        }
    }
}