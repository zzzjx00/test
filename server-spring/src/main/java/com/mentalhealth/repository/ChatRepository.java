package com.mentalhealth.repository;

import com.mentalhealth.entity.Chat;
import com.mentalhealth.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChatRepository extends JpaRepository<Chat, Long> {
    List<Chat> findByUserOrderByUpdatedAtDesc(User user);
}