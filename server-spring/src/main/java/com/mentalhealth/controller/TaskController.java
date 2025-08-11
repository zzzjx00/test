package com.mentalhealth.controller;

import com.mentalhealth.dto.TaskDTO;
import com.mentalhealth.entity.Task;
import com.mentalhealth.entity.User;
import com.mentalhealth.service.TaskService;
import com.mentalhealth.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * 任务控制器
 * 处理心理健康任务相关的请求
 */
@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @Autowired
    private UserService userService;

    /**
     * 获取用户的所有任务
     * @return 任务列表
     */
    @GetMapping
    public ResponseEntity<List<TaskDTO>> getUserTasks() {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 获取用户的所有任务
        List<TaskDTO> tasks = taskService.getUserTasks(user);
        return ResponseEntity.ok(tasks);
    }

    /**
     * 获取任务详情
     * @param id 任务ID
     * @return 任务详情
     */
    @GetMapping("/{id}")
    public ResponseEntity<TaskDTO> getTaskById(@PathVariable Long id) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 获取任务详情
        TaskDTO task = taskService.getTaskById(id, user);
        return ResponseEntity.ok(task);
    }

    /**
     * 创建新任务
     * @param taskDTO 任务信息
     * @return 创建的任务
     */
    @PostMapping
    public ResponseEntity<TaskDTO> createTask(@Valid @RequestBody TaskDTO taskDTO) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 创建任务
        TaskDTO createdTask = taskService.createTask(taskDTO, user);
        return ResponseEntity.ok(createdTask);
    }

    /**
     * 更新任务
     * @param id 任务ID
     * @param taskDTO 任务信息
     * @return 更新后的任务
     */
    @PutMapping("/{id}")
    public ResponseEntity<TaskDTO> updateTask(@PathVariable Long id, @Valid @RequestBody TaskDTO taskDTO) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 更新任务
        TaskDTO updatedTask = taskService.updateTask(id, taskDTO, user);
        return ResponseEntity.ok(updatedTask);
    }

    /**
     * 完成任务
     * @param id 任务ID
     * @return 更新后的任务
     */
    @PutMapping("/{id}/complete")
    public ResponseEntity<TaskDTO> completeTask(@PathVariable Long id) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 完成任务
        TaskDTO completedTask = taskService.completeTask(id, user);
        return ResponseEntity.ok(completedTask);
    }

    /**
     * 删除任务
     * @param id 任务ID
     * @return 操作结果
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 删除任务
        taskService.deleteTask(id, user);
        return ResponseEntity.ok().body("任务已删除");
    }

    /**
     * 获取推荐任务
     * @return 推荐任务列表
     */
    @GetMapping("/recommended")
    public ResponseEntity<List<TaskDTO>> getRecommendedTasks() {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 获取推荐任务
        List<TaskDTO> recommendedTasks = taskService.getRecommendedTasks(user);
        return ResponseEntity.ok(recommendedTasks);
    }
}