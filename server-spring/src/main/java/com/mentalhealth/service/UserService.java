package com.mentalhealth.service;

import com.mentalhealth.config.JwtTokenProvider;
import com.mentalhealth.dto.RegisterDTO;
import com.mentalhealth.dto.UserDTO;
import com.mentalhealth.entity.User;
import com.mentalhealth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

/**
 * 用户服务
 * 处理用户相关的业务逻辑
 */
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    /**
     * 根据用户名查找用户
     * @param username 用户名
     * @return 用户对象
     */
    public User findByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("用户不存在"));
    }

    /**
     * 检查用户名是否存在
     * @param username 用户名
     * @return 是否存在
     */
    public boolean existsByUsername(String username) {
        return userRepository.existsByUsername(username);
    }

    /**
     * 检查手机号是否存在
     * @param phone 手机号
     * @return 是否存在
     */
    public boolean existsByPhone(String phone) {
        return userRepository.existsByPhone(phone);
    }

    /**
     * 创建新用户
     * @param registerDTO 注册信息
     * @return 创建的用户
     */
    public User createUser(RegisterDTO registerDTO) {
        User user = new User();
        user.setUsername(registerDTO.getUsername());
        user.setPassword(passwordEncoder.encode(registerDTO.getPassword()));
        user.setPhone(registerDTO.getPhone());
        user.setNickname(registerDTO.getNickname());
        user.setGender(registerDTO.getGender());
        user.setAge(registerDTO.getAge());
        user.setRole("ROLE_USER");
        
        return userRepository.save(user);
    }

    /**
     * 生成JWT令牌
     * @param authentication 认证信息
     * @return JWT令牌
     */
    public String generateJwtToken(Authentication authentication) {
        return jwtTokenProvider.generateToken(authentication);
    }

    /**
     * 处理微信小程序登录
     * @param code 微信登录code
     * @return 登录结果
     */
    public Map<String, Object> handleWxLogin(String code) {
        // TODO: 调用微信API获取openid和session_key
        String openid = "模拟的openid"; // 实际应用中需要调用微信API获取
        
        // 查找或创建用户
        Optional<User> existingUser = userRepository.findByWxOpenid(openid);
        User user;
        
        if (existingUser.isPresent()) {
            user = existingUser.get();
        } else {
            // 创建新用户
            user = new User();
            user.setUsername("wx_" + openid.substring(0, 8));
            user.setPassword(passwordEncoder.encode(openid)); // 使用随机密码
            user.setWxOpenid(openid);
            user.setNickname("微信用户");
            user.setRole("ROLE_USER");
            user = userRepository.save(user);
        }
        
        // 生成JWT令牌
        String jwt = jwtTokenProvider.generateTokenForUser(user);
        
        // 构建响应
        Map<String, Object> response = new HashMap<>();
        response.put("token", jwt);
        response.put("user", convertToDTO(user));
        
        return response;
    }

    /**
     * 将用户实体转换为DTO
     * @param user 用户实体
     * @return 用户DTO
     */
    public UserDTO convertToDTO(User user) {
        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setNickname(user.getNickname());
        dto.setPhone(user.getPhone());
        dto.setGender(user.getGender());
        dto.setAge(user.getAge());
        dto.setAvatar(user.getAvatar());
        dto.setRole(user.getRole());
        dto.setCreatedAt(user.getCreatedAt());
        return dto;
    }
}