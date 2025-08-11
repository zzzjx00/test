package com.mentalhealth.repository;

import com.mentalhealth.entity.Task;
import com.mentalhealth.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUserOrderByCreatedAtDesc(User user);
    List<Task> findByUserAndCompletedOrderByDueDateAsc(User user, boolean completed);
}