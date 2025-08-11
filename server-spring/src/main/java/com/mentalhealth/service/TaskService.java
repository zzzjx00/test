package com.mentalhealth.service;

import com.mentalhealth.dto.TaskDTO;
import com.mentalhealth.entity.Task;
import com.mentalhealth.entity.User;
import com.mentalhealth.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 任务服务
 * 处理心理健康任务相关的业务逻辑
 */
@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    /**
     * 获取用户的所有任务
     * @param user 当前用户
     * @return 任务列表
     */
    public List<TaskDTO> getUserTasks(User user) {
        List<Task> tasks = taskRepository.findByUserOrderByDueDateAsc(user);
        return tasks.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    /**
     * 获取任务详情
     * @param id 任务ID
     * @param user 当前用户
     * @return 任务详情
     */
    public TaskDTO getTaskById(Long id, User user) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("任务不存在"));
        
        // 验证任务是否属于当前用户
        if (!task.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("无权访问此任务");
        }
        
        return convertToDTO(task);
    }

    /**
     * 创建新任务
     * @param taskDTO 任务信息
     * @param user 当前用户
     * @return 创建的任务
     */
    public TaskDTO createTask(TaskDTO taskDTO, User user) {
        Task task = new Task();
        task.setTitle(taskDTO.getTitle());
        task.setDescription(taskDTO.getDescription());
        task.setType(taskDTO.getType());
        task.setPriority(taskDTO.getPriority());
        task.setDueDate(taskDTO.getDueDate());
        task.setReminder(taskDTO.getReminder());
        task.setCompleted(false);
        task.setUser(user);
        
        Task savedTask = taskRepository.save(task);
        return convertToDTO(savedTask);
    }

    /**
     * 更新任务
     * @param id 任务ID
     * @param taskDTO 任务信息
     * @param user 当前用户
     * @return 更新后的任务
     */
    public TaskDTO updateTask(Long id, TaskDTO taskDTO, User user) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("任务不存在"));
        
        // 验证任务是否属于当前用户
        if (!task.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("无权修改此任务");
        }
        
        // 更新任务信息
        task.setTitle(taskDTO.getTitle());
        task.setDescription(taskDTO.getDescription());
        task.setType(taskDTO.getType());
        task.setPriority(taskDTO.getPriority());
        task.setDueDate(taskDTO.getDueDate());
        task.setReminder(taskDTO.getReminder());
        
        Task updatedTask = taskRepository.save(task);
        return convertToDTO(updatedTask);
    }

    /**
     * 完成任务
     * @param id 任务ID
     * @param user 当前用户
     * @return 更新后的任务
     */
    public TaskDTO completeTask(Long id, User user) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("任务不存在"));
        
        // 验证任务是否属于当前用户
        if (!task.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("无权修改此任务");
        }
        
        // 标记任务为已完成
        task.setCompleted(true);
        task.setCompletedAt(LocalDateTime.now());
        
        Task completedTask = taskRepository.save(task);
        return convertToDTO(completedTask);
    }

    /**
     * 删除任务
     * @param id 任务ID
     * @param user 当前用户
     */
    public void deleteTask(Long id, User user) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("任务不存在"));
        
        // 验证任务是否属于当前用户
        if (!task.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("无权删除此任务");
        }
        
        // 删除任务
        taskRepository.delete(task);
    }

    /**
     * 获取推荐任务
     * @param user 当前用户
     * @return 推荐任务列表
     */
    public List<TaskDTO> getRecommendedTasks(User user) {
        // 这里可以根据用户的测评结果、历史任务完成情况等生成推荐任务
        // 这是一个简单的示例实现
        List<TaskDTO> recommendedTasks = new ArrayList<>();
        
        // 示例：添加一些默认推荐任务
        TaskDTO task1 = new TaskDTO();
        task1.setTitle("每日情绪记录");
        task1.setDescription("记录今天的情绪变化和感受，帮助了解自己的情绪模式。");
        task1.setType("日常记录");
        task1.setPriority("中");
        
        TaskDTO task2 = new TaskDTO();
        task2.setTitle("冥想练习");
        task2.setDescription("进行15分钟的正念冥想，专注于呼吸，缓解压力和焦虑。");
        task2.setType("放松练习");
        task2.setPriority("高");
        
        TaskDTO task3 = new TaskDTO();
        task3.setTitle("户外散步");
        task3.setDescription("在户外散步30分钟，呼吸新鲜空气，感受大自然。");
        task3.setType("身体活动");
        task3.setPriority("中");
        
        recommendedTasks.add(task1);
        recommendedTasks.add(task2);
        recommendedTasks.add(task3);
        
        return recommendedTasks;
    }

    /**
     * 将任务实体转换为DTO
     * @param task 任务实体
     * @return 任务DTO
     */
    private TaskDTO convertToDTO(Task task) {
        TaskDTO dto = new TaskDTO();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setType(task.getType());
        dto.setPriority(task.getPriority());
        dto.setDueDate(task.getDueDate());
        dto.setReminder(task.getReminder());
        dto.setCompleted(task.isCompleted());
        dto.setCompletedAt(task.getCompletedAt());
        dto.setCreatedAt(task.getCreatedAt());
        return dto;
    }
}