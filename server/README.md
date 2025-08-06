# 🤖 AI聊天与心理测评后端服务

这是一个支持AI聊天和心理测评功能的后端服务，专为微信小程序设计。采用现代化设计风格，提供完整的API接口。

## ✨ 功能特点

- 🤖 提供AI聊天API接口
- 🎙️ 支持文本聊天和语音输入
- ⚙️ 可配置为使用真实AI API或模拟回复
- 📊 提供心理测评量表和结果分析
- 🧠 支持多种专业心理测评量表（GDS、GAI、WHOQOL-BREF等）
- 🌐 RESTful API设计

## 🚀 快速开始

### 📦 安装依赖

```bash
cd server
npm install
```

### ⚙️ 配置环境变量

复制`.env.example`文件并重命名为`.env`，然后根据需要修改配置：

```bash
cp .env.example .env
```

### 🔌 启动服务器

开发模式（自动重启）：

```bash
npm run dev
```

生产模式：

```bash
npm start
```

## 📡 API接口

### 🤖 AI聊天接口

#### 1. 发送聊天消息

**请求**：
- 方法：POST
- 路径：`/api/ai/chat`
- 内容类型：application/json
- 请求体：
  ```json
  {
    "message": "你好，我想了解一下健康饮食"
  }
  ```

**响应**：
```json
{
  "success": true,
  "data": {
    "content": "健康的饮食应当多样化，包含足够的蔬菜水果、全谷物、优质蛋白质，并减少盐、糖和不健康脂肪的摄入。",
    "time": "14:30"
  }
}
```

#### 2. 处理语音输入

**请求**：
- 方法：POST
- 路径：`/api/ai/voice`
- 内容类型：application/json
- 请求体：
  ```json
  {
    "text": "我最近睡眠不好"
  }
  ```

**响应**：
```json
{
  "success": true,
  "data": {
    "content": "良好的睡眠对健康至关重要。成年人每晚应保证7-9小时的睡眠。如果您有睡眠问题，可以尝试规律作息、睡前放松、创造舒适的睡眠环境等方法。",
    "time": "14:32"
  }
}
```

#### 3. 检查服务健康状态

**请求**：
- 方法：GET
- 路径：`/api/ai/health`

**响应**：
```json
{
  "success": true,
  "message": "AI服务运行正常",
  "timestamp": "2023-11-20T14:35:22.123Z"
}
```

### 🧠 心理测评接口

#### 1. 获取测评列表

**请求**：
- 方法：GET
- 路径：`/api/assessment/list`

**响应**：
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "老年抑郁量表 (GDS)",
      "description": "评估老年人抑郁症状的专业量表",
      "time": "5-10分钟",
      "questions": 15
    },
    {
      "id": 2,
      "title": "老年焦虑量表 (GAI)",
      "description": "评估老年人焦虑症状的专业量表",
      "time": "5-10分钟",
      "questions": 20
    }
  ]
}
```

#### 2. 获取测评详情

**请求**：
- 方法：GET
- 路径：`/api/assessment/:id`

**响应**：
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "老年抑郁量表 (GDS)",
    "description": "评估老年人抑郁症状的专业量表",
    "time": "5-10分钟",
    "questions": 15,
    "instructions": "请根据您最近一周的感受回答以下问题，选择"是"或"否"。",
    "questionList": [
      { "id": 1, "text": "您基本上对自己的生活满意吗？", "reverseScore": true },
      ...
    ],
    "options": [
      { "value": 1, "label": "是" },
      { "value": 0, "label": "否" }
    ],
    "resultRanges": [
      { "min": 0, "max": 4, "level": "正常范围", "description": "您的得分在正常范围内，表明您目前没有明显的抑郁症状。" },
      ...
    ]
  }
}
```

#### 3. 提交测评答案

**请求**：
- 方法：POST
- 路径：`/api/assessment/:id/submit`
- 内容类型：application/json
- 请求体：
  ```json
  {
    "userId": "user123",
    "answers": [1, 0, 0, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0]
  }
  ```

**响应**：
```json
{
  "success": true,
  "data": {
    "id": 3,
    "userId": "user123",
    "assessmentId": 1,
    "date": "2023-11-21",
    "score": 5,
    "maxScore": 15,
    "level": "轻度抑郁",
    "description": "您的得分表明可能存在轻度抑郁症状，建议关注自己的情绪变化。",
    "answers": [1, 0, 0, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0]
  }
}
```

#### 4. 获取用户历史记录

**请求**：
- 方法：GET
- 路径：`/api/assessment/history/:userId`

**响应**：
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "userId": "user123",
      "assessmentId": 1,
      "date": "2023-06-15",
      "score": 2,
      "maxScore": 15,
      "level": "正常范围",
      "title": "老年抑郁量表 (GDS)"
    },
    {
      "id": 2,
      "userId": "user123",
      "assessmentId": 2,
      "date": "2023-05-20",
      "score": 8,
      "maxScore": 20,
      "level": "轻度焦虑",
      "title": "老年焦虑量表 (GAI)"
    }
  ]
}
```

#### 5. 获取测评结果详情

**请求**：
- 方法：GET
- 路径：`/api/assessment/result/:resultId`

**响应**：
```json
{
  "success": true,
  "data": {
    "id": 1,
    "userId": "user123",
    "assessmentId": 1,
    "date": "2023-06-15",
    "score": 2,
    "maxScore": 15,
    "level": "正常范围",
    "description": "您的得分在正常范围内，表明您目前没有明显的抑郁症状。",
    "answers": [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0],
    "assessmentTitle": "老年抑郁量表 (GDS)",
    "assessmentDescription": "评估老年人抑郁症状的专业量表",
    "questions": [
      { "id": 1, "text": "您基本上对自己的生活满意吗？", "reverseScore": true },
      ...
    ]
  }
}
```

## 📱 与微信小程序集成

在微信小程序中，可以使用`wx.request`方法调用后端API：

```javascript
wx.request({
  url: 'http://your-server-url/api/ai/chat',
  method: 'POST',
  data: {
    message: this.data.inputValue
  },
  success: (res) => {
    if (res.data.success) {
      this.addMessage('ai', res.data.data.content);
    } else {
      wx.showToast({
        title: '获取AI回复失败',
        icon: 'none'
      });
    }
  },
  fail: () => {
    wx.showToast({
      title: '网络请求失败',
      icon: 'none'
    });
  }
});
```

## ⚙️ 配置

### 🤖 配置AI API

如需使用真实的AI API（如OpenAI），请在`.env`文件中设置：

```
USE_REAL_AI_API=true
AI_API_KEY=your_actual_api_key
AI_API_URL=https://api.openai.com/v1/chat/completions
```

### 🧠 配置心理测评数据

心理测评量表数据存储在`services/assessmentService.js`文件中。您可以根据需要修改或添加新的测评量表。

如需使用真实的AI API（如OpenAI），请在`.env`文件中设置：

```
USE_REAL_AI_API=true
AI_API_KEY=your_actual_api_key
AI_API_URL=https://api.openai.com/v1/chat/completions
```

## 📄 许可证

MIT
