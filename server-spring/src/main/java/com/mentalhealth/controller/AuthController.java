package com.mentalhealth.controller;

import com.mentalhealth.dto.LoginDTO;
import com.mentalhealth.dto.RegisterDTO;
import com.mentalhealth.dto.UserDTO;
import com.mentalhealth.entity.User;
import com.mentalhealth.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.HashMap;
import java.util.Map;

/**
 * 认证控制器
 * 处理用户注册、登录等认证相关请求
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserService userService;

    /**
     * 用户注册
     * @param registerDTO 注册信息
     * @return 注册结果
     */
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterDTO registerDTO) {
        // 检查用户名是否已存在
        if (userService.existsByUsername(registerDTO.getUsername())) {
            return ResponseEntity
                    .badRequest()
                    .body("错误：用户名已被使用！");
        }

        // 检查手机号是否已存在
        if (userService.existsByPhone(registerDTO.getPhone())) {
            return ResponseEntity
                    .badRequest()
                    .body("错误：手机号已被注册！");
        }

        // 创建新用户
        User user = userService.createUser(registerDTO);
        UserDTO userDTO = userService.convertToDTO(user);

        return ResponseEntity.status(HttpStatus.CREATED).body(userDTO);
    }

    /**
     * 用户登录
     * @param loginDTO 登录信息
     * @return 登录结果和JWT令牌
     */
    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginDTO loginDTO) {
        // 验证用户名和密码
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginDTO.getUsername(),
                        loginDTO.getPassword()
                )
        );

        // 设置认证信息
        SecurityContextHolder.getContext().setAuthentication(authentication);

        // 生成JWT令牌
        String jwt = userService.generateJwtToken(authentication);

        // 获取用户信息
        User user = userService.findByUsername(loginDTO.getUsername());
        UserDTO userDTO = userService.convertToDTO(user);

        // 构建响应
        Map<String, Object> response = new HashMap<>();
        response.put("token", jwt);
        response.put("user", userDTO);

        return ResponseEntity.ok(response);
    }

    /**
     * 微信小程序登录
     * @param code 微信登录code
     * @return 登录结果和JWT令牌
     */
    @PostMapping("/wx-login")
    public ResponseEntity<?> wxLogin(@RequestParam String code) {
        try {
            // 处理微信登录
            Map<String, Object> loginResult = userService.handleWxLogin(code);
            return ResponseEntity.ok(loginResult);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("微信登录失败: " + e.getMessage());
        }
    }

    /**
     * 验证令牌
     * @return 验证结果
     */
    @GetMapping("/validate-token")
    public ResponseEntity<?> validateToken() {
        // 获取当前认证用户
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        
        // 获取用户信息
        User user = userService.findByUsername(username);
        UserDTO userDTO = userService.convertToDTO(user);

        return ResponseEntity.ok(userDTO);
    }
}