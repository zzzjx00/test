/**
 * API请求工具
 * 用于统一管理与后端服务的通信
 */

// 导入配置
const config = require('./config');

// 后端服务基础URL
const BASE_URL = config.apiBaseUrl;

/**
 * 发送请求的通用方法
 * @param {Object} options - 请求选项
 * @returns {Promise} - 返回Promise对象
 */
const request = (options) => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${BASE_URL}${options.url}`,
      method: options.method || 'GET',
      data: options.data,
      header: {
        'Content-Type': 'application/json',
        ...options.header
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
        } else {
          reject({
            message: '请求失败',
            status: res.statusCode,
            data: res.data
          });
        }
      },
      fail: (err) => {
        reject({
          message: '网络错误',
          error: err
        });
      }
    });
  });
};

/**
 * AI聊天相关API
 */
const aiApi = {
  /**
   * 发送聊天消息
   * @param {string} message - 用户消息
   * @returns {Promise} - 返回Promise对象
   */
  sendChatMessage: (message) => {
    return request({
      url: '/ai/chat',
      method: 'POST',
      data: { message }
    });
  },

  /**
   * 发送语音消息
   * @param {string} text - 语音转文本结果
   * @returns {Promise} - 返回Promise对象
   */
  sendVoiceMessage: (text) => {
    return request({
      url: '/ai/voice',
      method: 'POST',
      data: { text }
    });
  },

  /**
   * 检查AI服务健康状态
   * @returns {Promise} - 返回Promise对象
   */
  checkHealth: () => {
    return request({
      url: '/ai/health'
    });
  }
};

/**
 * 心理测评相关API
 */
const assessmentApi = {
  /**
   * 获取所有可用的心理测评量表
   * @returns {Promise} - 返回Promise对象
   */
  getAssessmentList: () => {
    return request({
      url: '/assessment/list'
    });
  },

  /**
   * 获取特定测评的详细信息和问题
   * @param {number} assessmentId - 测评ID
   * @returns {Promise} - 返回Promise对象
   */
  getAssessmentById: (assessmentId) => {
    return request({
      url: `/assessment/${assessmentId}`
    });
  },

  /**
   * 提交测评答案并获取结果
   * @param {number} assessmentId - 测评ID
   * @param {string} userId - 用户ID
   * @param {Array} answers - 用户答案
   * @returns {Promise} - 返回Promise对象
   */
  submitAssessment: (assessmentId, userId, answers) => {
    return request({
      url: `/assessment/${assessmentId}/submit`,
      method: 'POST',
      data: { userId, answers }
    });
  },

  /**
   * 获取用户的测评历史记录
   * @param {string} userId - 用户ID
   * @returns {Promise} - 返回Promise对象
   */
  getUserHistory: (userId) => {
    return request({
      url: `/assessment/history/${userId}`
    });
  },

  /**
   * 获取特定测评结果的详细信息
   * @param {number} resultId - 结果ID
   * @returns {Promise} - 返回Promise对象
   */
  getResultById: (resultId) => {
    return request({
      url: `/assessment/result/${resultId}`
    });
  }
};

/**
 * 用户相关API
 */
const userApi = {
  // 这里可以添加用户相关的API调用
};

module.exports = {
  request,
  ai: aiApi,
  assessment: assessmentApi,
  user: userApi
};
