const express = require('express');
const router = express.Router();
const assessmentService = require('../services/assessmentService');

/**
 * @route   GET /api/assessment/list
 * @desc    获取所有可用的心理测评量表
 * @access  Public
 */
router.get('/list', async (req, res) => {
  try {
    const assessments = await assessmentService.getAssessmentList();
    
    res.json({
      success: true,
      data: assessments
    });
  } catch (error) {
    console.error('获取测评列表错误:', error);
    res.status(500).json({
      success: false,
      message: '获取测评列表失败',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/assessment/:id
 * @desc    获取特定测评的详细信息和问题
 * @access  Public
 */
router.get('/:id', async (req, res) => {
  try {
    const assessmentId = parseInt(req.params.id);
    const assessment = await assessmentService.getAssessmentById(assessmentId);
    
    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: '未找到指定的测评'
      });
    }
    
    res.json({
      success: true,
      data: assessment
    });
  } catch (error) {
    console.error('获取测评详情错误:', error);
    res.status(500).json({
      success: false,
      message: '获取测评详情失败',
      error: error.message
    });
  }
});

/**
 * @route   POST /api/assessment/:id/submit
 * @desc    提交测评答案并获取结果
 * @access  Public
 */
router.post('/:id/submit', async (req, res) => {
  try {
    const assessmentId = parseInt(req.params.id);
    const { userId, answers } = req.body;
    
    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: '答案格式不正确'
      });
    }
    
    const result = await assessmentService.calculateResult(assessmentId, answers, userId);
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('提交测评答案错误:', error);
    res.status(500).json({
      success: false,
      message: '提交测评答案失败',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/assessment/history/:userId
 * @desc    获取用户的测评历史记录
 * @access  Public
 */
router.get('/history/:userId', async (req, res) => {
  try {
    const userId = req.params.userId;
    
    const history = await assessmentService.getUserHistory(userId);
    
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('获取测评历史错误:', error);
    res.status(500).json({
      success: false,
      message: '获取测评历史失败',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/assessment/result/:resultId
 * @desc    获取特定测评结果的详细信息
 * @access  Public
 */
router.get('/result/:resultId', async (req, res) => {
  try {
    const resultId = parseInt(req.params.resultId);
    
    const result = await assessmentService.getResultById(resultId);
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: '未找到指定的测评结果'
      });
    }
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('获取测评结果详情错误:', error);
    res.status(500).json({
      success: false,
      message: '获取测评结果详情失败',
      error: error.message
    });
  }
});

module.exports = router;