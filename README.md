# 心理健康小程序

这是一个基于微信小程序和Spring Boot的心理健康应用，提供心理测评、AI聊天、心理健康任务等功能。

## 项目结构

项目分为前端和后端两部分：

### 前端（微信小程序）

- `app.js`、`app.json`、`app.wxss` - 小程序全局配置和样式
- `pages/` - 小程序页面
  - `index/` - 首页
  - `login/` - 登录页面
  - `aiChat/` - AI聊天页面
  - `assessment/` - 心理测评页面
  - `healthRisk/` - 健康风险评估页面
  - `tasks/` - 任务管理页面
  - `messages/` - 消息页面
  - `profile/` - 个人资料页面
- `components/` - 自定义组件
- `utils/` - 工具函数
  - `api.js` - API接口封装
  - `config.js` - 全局配置

### 后端（Spring Boot）

- `src/main/java/com/mentalhealth/` - Java源代码
  - `MentalHealthApplication.java` - 应用入口
  - `config/` - 配置类
    - `SecurityConfig.java` - 安全配置
    - `JwtTokenProvider.java` - JWT令牌提供者
    - `JwtTokenFilter.java` - JWT过滤器
    - `JwtAuthenticationEntryPoint.java` - JWT认证入口点
  - `controller/` - 控制器
    - `AuthController.java` - 认证控制器
    - `AssessmentController.java` - 心理测评控制器
    - `ChatController.java` - 聊天控制器
    - `TaskController.java` - 任务控制器
  - `dto/` - 数据传输对象
  - `entity/` - 实体类
  - `repository/` - 数据访问层
  - `service/` - 服务层
- `src/main/resources/` - 资源文件
  - `application.properties` - 应用配置
  - `data.sql` - 数据初始化脚本

## 功能特点

1. **用户认证** - 支持手机号和微信登录
2. **心理测评** - 提供多种心理健康测评量表
3. **AI聊天** - 智能心理健康助手
4. **任务管理** - 个性化心理健康任务
5. **健康风险评估** - 评估用户心理健康风险

## 技术栈

### 前端

- 微信小程序原生开发
- 微信云开发

### 后端

- Spring Boot 2.7.0
- Spring Security + JWT认证
- Spring Data JPA
- MySQL数据库
- Lombok

## 如何运行

### 前端（微信小程序）

1. 使用微信开发者工具打开项目根目录
2. 在`utils/config.js`中配置后端API地址
3. 编译并预览

### 后端（Spring Boot）

1. 确保已安装Java 8+和Maven
2. 在`application.properties`中配置数据库连接信息
3. 运行`start.bat`脚本启动应用

## API文档

启动后端服务后，可以通过以下地址访问API文档：

```
http://localhost:8085/api/swagger-ui/index.html
```

## 数据库设计

主要实体关系：

- User（用户）- 存储用户信息
- Assessment（测评）- 存储测评量表
- Question（问题）- 存储测评问题
- Option（选项）- 存储问题选项
- AssessmentResult（测评结果）- 存储用户测评结果
- Answer（答案）- 存储用户的答案
- Chat（聊天）- 存储聊天会话
- Message（消息）- 存储聊天消息
- Task（任务）- 存储心理健康任务