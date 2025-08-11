package com.mentalhealth.repository;

import com.mentalhealth.entity.AssessmentResult;
import com.mentalhealth.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AssessmentResultRepository extends JpaRepository<AssessmentResult, Long> {
    List<AssessmentResult> findByUserOrderByCompletedAtDesc(User user);
}