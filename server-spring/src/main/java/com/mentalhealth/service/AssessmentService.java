package com.mentalhealth.service;

import com.mentalhealth.dto.AnswerDTO;
import com.mentalhealth.dto.AssessmentDTO;
import com.mentalhealth.dto.AssessmentResultDTO;
import com.mentalhealth.dto.QuestionDTO;
import com.mentalhealth.entity.*;
import com.mentalhealth.repository.AssessmentRepository;
import com.mentalhealth.repository.AssessmentResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 心理测评服务
 * 处理心理测评相关的业务逻辑
 */
@Service
public class AssessmentService {

    @Autowired
    private AssessmentRepository assessmentRepository;

    @Autowired
    private AssessmentResultRepository assessmentResultRepository;

    /**
     * 获取所有可用的心理测评
     * @return 心理测评列表
     */
    public List<AssessmentDTO> getAllAssessments() {
        List<Assessment> assessments = assessmentRepository.findAll();
        return assessments.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    /**
     * 根据ID获取心理测评
     * @param id 测评ID
     * @return 心理测评详情
     */
    public AssessmentDTO getAssessmentById(Long id) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("测评不存在"));
        return convertToDTO(assessment);
    }

    /**
     * 保存测评结果
     * @param resultDTO 测评结果DTO
     * @param user 用户
     * @return 保存的测评结果
     */
    @Transactional
    public AssessmentResultDTO saveResult(AssessmentResultDTO resultDTO, User user) {
        // 获取测评
        Assessment assessment = assessmentRepository.findById(resultDTO.getAssessmentId())
                .orElseThrow(() -> new RuntimeException("测评不存在"));
        
        // 创建测评结果
        AssessmentResult result = new AssessmentResult();
        result.setAssessment(assessment);
        result.setUser(user);
        result.setScore(resultDTO.getScore());
        result.setLevel(resultDTO.getLevel());
        result.setSummary(resultDTO.getSummary());
        result.setRecommendation(resultDTO.getRecommendation());
        
        // 保存答案
        List<Answer> answers = new ArrayList<>();
        if (resultDTO.getAnswers() != null) {
            for (AnswerDTO answerDTO : resultDTO.getAnswers()) {
                Answer answer = new Answer();
                answer.setQuestionId(answerDTO.getQuestionId());
                answer.setOptionId(answerDTO.getOptionId());
                answer.setAssessmentResult(result);
                answers.add(answer);
            }
        }
        result.setAnswers(answers);
        
        // 保存结果
        AssessmentResult savedResult = assessmentResultRepository.save(result);
        return convertResultToDTO(savedResult);
    }

    /**
     * 获取用户的测评历史
     * @param user 用户
     * @return 测评历史列表
     */
    public List<AssessmentResultDTO> getUserHistory(User user) {
        List<AssessmentResult> results = assessmentResultRepository.findByUserOrderByCreatedAtDesc(user);
        return results.stream()
                .map(this::convertResultToDTO)
                .collect(Collectors.toList());
    }

    /**
     * 根据ID获取测评结果
     * @param id 结果ID
     * @param user 用户
     * @return 测评结果
     */
    public AssessmentResultDTO getResultById(Long id, User user) {
        AssessmentResult result = assessmentResultRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("测评结果不存在"));
        
        // 验证结果是否属于当前用户
        if (!result.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("无权访问此测评结果");
        }
        
        return convertResultToDTO(result);
    }

    /**
     * 将测评实体转换为DTO
     * @param assessment 测评实体
     * @return 测评DTO
     */
    private AssessmentDTO convertToDTO(Assessment assessment) {
        AssessmentDTO dto = new AssessmentDTO();
        dto.setId(assessment.getId());
        dto.setTitle(assessment.getTitle());
        dto.setDescription(assessment.getDescription());
        dto.setType(assessment.getType());
        dto.setEstimatedTime(assessment.getEstimatedTime());
        dto.setImageUrl(assessment.getImageUrl());
        
        // 转换问题
        List<QuestionDTO> questionDTOs = assessment.getQuestions().stream()
                .map(question -> {
                    QuestionDTO questionDTO = new QuestionDTO();
                    questionDTO.setId(question.getId());
                    questionDTO.setContent(question.getContent());
                    questionDTO.setType(question.getType());
                    questionDTO.setOrder(question.getOrder());
                    
                    // 转换选项
                    questionDTO.setOptions(question.getOptions().stream()
                            .map(option -> {
                                com.mentalhealth.dto.OptionDTO optionDTO = new com.mentalhealth.dto.OptionDTO();
                                optionDTO.setId(option.getId());
                                optionDTO.setContent(option.getContent());
                                optionDTO.setValue(option.getValue());
                                optionDTO.setOrder(option.getOrder());
                                return optionDTO;
                            })
                            .collect(Collectors.toList()));
                    
                    return questionDTO;
                })
                .collect(Collectors.toList());
        
        dto.setQuestions(questionDTOs);
        return dto;
    }

    /**
     * 将测评结果实体转换为DTO
     * @param result 测评结果实体
     * @return 测评结果DTO
     */
    private AssessmentResultDTO convertResultToDTO(AssessmentResult result) {
        AssessmentResultDTO dto = new AssessmentResultDTO();
        dto.setId(result.getId());
        dto.setAssessmentId(result.getAssessment().getId());
        dto.setAssessmentTitle(result.getAssessment().getTitle());
        dto.setScore(result.getScore());
        dto.setLevel(result.getLevel());
        dto.setSummary(result.getSummary());
        dto.setRecommendation(result.getRecommendation());
        dto.setCreatedAt(result.getCreatedAt());
        
        // 转换答案
        List<AnswerDTO> answerDTOs = result.getAnswers().stream()
                .map(answer -> {
                    AnswerDTO answerDTO = new AnswerDTO();
                    answerDTO.setId(answer.getId());
                    answerDTO.setQuestionId(answer.getQuestionId());
                    answerDTO.setOptionId(answer.getOptionId());
                    return answerDTO;
                })
                .collect(Collectors.toList());
        
        dto.setAnswers(answerDTOs);
        return dto;
    }
}