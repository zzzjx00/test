package com.mentalhealth.entity;

import lombok.Data;
import javax.persistence.*;

@Data
@Entity
@Table(name = "answers")
public class Answer {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "result_id", nullable = false)
    private AssessmentResult result;
    
    @Column(name = "question_id", nullable = false)
    private Long questionId;
    
    @Column(name = "option_index", nullable = false)
    private Integer optionIndex;
    
    @Column(nullable = false)
    private Integer score;
}