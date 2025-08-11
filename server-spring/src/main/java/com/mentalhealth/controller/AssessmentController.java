package com.mentalhealth.controller;

import com.mentalhealth.dto.AssessmentDTO;
import com.mentalhealth.dto.AssessmentResultDTO;
import com.mentalhealth.entity.Assessment;
import com.mentalhealth.entity.AssessmentResult;
import com.mentalhealth.entity.User;
import com.mentalhealth.service.AssessmentService;
import com.mentalhealth.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

/**
 * 心理测评控制器
 * 处理心理测评相关的请求
 */
@RestController
@RequestMapping("/api/assessments")
public class AssessmentController {

    @Autowired
    private AssessmentService assessmentService;

    @Autowired
    private UserService userService;

    /**
     * 获取所有可用的心理测评
     * @return 心理测评列表
     */
    @GetMapping
    public ResponseEntity<List<AssessmentDTO>> getAllAssessments() {
        List<AssessmentDTO> assessments = assessmentService.getAllAssessments();
        return ResponseEntity.ok(assessments);
    }

    /**
     * 获取特定心理测评的详细信息
     * @param id 测评ID
     * @return 测评详情
     */
    @GetMapping("/{id}")
    public ResponseEntity<AssessmentDTO> getAssessmentById(@PathVariable Long id) {
        AssessmentDTO assessment = assessmentService.getAssessmentById(id);
        return ResponseEntity.ok(assessment);
    }

    /**
     * 提交测评结果
     * @param resultDTO 测评结果
     * @return 保存的测评结果
     */
    @PostMapping("/results")
    public ResponseEntity<AssessmentResultDTO> submitResult(@Valid @RequestBody AssessmentResultDTO resultDTO) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 保存测评结果
        AssessmentResultDTO savedResult = assessmentService.saveResult(resultDTO, user);
        return ResponseEntity.ok(savedResult);
    }

    /**
     * 获取用户的测评历史
     * @return 测评历史列表
     */
    @GetMapping("/history")
    public ResponseEntity<List<AssessmentResultDTO>> getUserHistory() {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 获取用户的测评历史
        List<AssessmentResultDTO> history = assessmentService.getUserHistory(user);
        return ResponseEntity.ok(history);
    }

    /**
     * 获取特定测评结果
     * @param id 结果ID
     * @return 测评结果详情
     */
    @GetMapping("/results/{id}")
    public ResponseEntity<AssessmentResultDTO> getResultById(@PathVariable Long id) {
        // 获取当前用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userService.findByUsername(username);
        
        // 获取测评结果
        AssessmentResultDTO result = assessmentService.getResultById(id, user);
        return ResponseEntity.ok(result);
    }
}