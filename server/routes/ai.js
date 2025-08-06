const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

/**
 * @route   POST /api/ai/chat
 * @desc    发送消息到AI并获取回复
 * @access  Public
 */
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({
        success: false,
        message: '消息内容不能为空'
      });
    }

    const response = await aiService.getChatResponse(message);
    
    res.json({
      success: true,
      data: response
    });
  } catch (error) {
    console.error('AI聊天错误:', error);
    res.status(500).json({
      success: false,
      message: '处理AI聊天请求时出错',
      error: error.message
    });
  }
});

/**
 * @route   POST /api/ai/voice
 * @desc    处理语音输入并获取AI回复
 * @access  Public
 */
router.post('/voice', async (req, res) => {
  try {
    // 这里应该处理语音文件，但目前我们简化为直接接收文本
    const { text } = req.body;
    
    if (!text) {
      return res.status(400).json({
        success: false,
        message: '语音转文本结果不能为空'
      });
    }

    const response = await aiService.getChatResponse(text);
    
    res.json({
      success: true,
      data: response
    });
  } catch (error) {
    console.error('AI语音处理错误:', error);
    res.status(500).json({
      success: false,
      message: '处理AI语音请求时出错',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/ai/health
 * @desc    检查AI服务健康状态
 * @access  Public
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'AI服务运行正常',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;