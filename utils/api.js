/**
 * API请求工具
 * 用于统一管理与后端服务的通信
 */

// 导入配置
const config = require('./config');

/**
 * 发送请求的通用方法
 * @param {Object} options - 请求选项
 * @returns {Promise} - 返回Promise对象
 */
const request = (options) => {
  // 初始化云函数环境
  if (!wx.cloud.inited) {
    wx.cloud.init({
      env: 'cloud1-8g2y8jzc9b9b0c6c', // 默认环境ID，可以根据实际情况修改
      traceUser: true
    });
  }

  // 使用云函数
  if (config.useCloudFunction) {
    return wx.cloud.callFunction({
      name: options.cloudFunction || 'assessment',
      data: {
        action: options.action,
        data: options.data
      }
    }).then(res => {
      return res.result;
    }).catch(err => {
      console.error('云函数调用失败:', err);
      throw {
        message: '云函数调用失败',
        error: err
      };
    });
  } 
  // 备用HTTP请求方式（保留以便将来需要）
  else {
    return new Promise((resolve, reject) => {
      wx.showToast({
        title: '当前版本仅支持云函数模式',
        icon: 'none',
        duration: 2000
      });
      reject({
        message: '当前版本仅支持云函数模式'
      });
    });
  }
};

/**
 * 用户认证相关API
 */
const authApi = {
  /**
   * 用户登录
   * @param {string} username - 用户名
   * @param {string} password - 密码
   * @returns {Promise} - 返回Promise对象
   */
  login: (username, password) => {
    return request({
      cloudFunction: 'user',
      action: 'login',
      data: { username, password }
    });
  },

  /**
   * 用户注册
   * @param {Object} userData - 用户数据
   * @returns {Promise} - 返回Promise对象
   */
  register: (userData) => {
    return request({
      cloudFunction: 'user',
      action: 'register',
      data: userData
    });
  }
};

/**
 * 健康数据相关API
 */
const healthDataApi = {
  /**
   * 获取用户的健康数据
   * @param {number} userId - 用户ID
   * @returns {Promise} - 返回Promise对象
   */
  getUserHealthData: (userId) => {
    return request({
      cloudFunction: 'healthData',
      action: 'getUserHealthData',
      data: { userId }
    });
  },

  /**
   * 获取用户最新的健康数据
   * @param {number} userId - 用户ID
   * @returns {Promise} - 返回Promise对象
   */
  getLatestHealthData: (userId) => {
    return request({
      cloudFunction: 'healthData',
      action: 'getLatestHealthData',
      data: { userId }
    });
  },

  /**
   * 创建健康数据
   * @param {number} userId - 用户ID
   * @param {Object} healthData - 健康数据
   * @returns {Promise} - 返回Promise对象
   */
  createHealthData: (userId, healthData) => {
    return request({
      cloudFunction: 'healthData',
      action: 'createHealthData',
      data: { userId, healthData }
    });
  },

  /**
   * 获取指定日期范围的健康数据
   * @param {number} userId - 用户ID
   * @param {string} startDate - 开始日期 (yyyy-MM-dd)
   * @param {string} endDate - 结束日期 (yyyy-MM-dd)
   * @returns {Promise} - 返回Promise对象
   */
  getHealthDataByDateRange: (userId, startDate, endDate) => {
    return request({
      cloudFunction: 'healthData',
      action: 'getHealthDataByDateRange',
      data: { userId, startDate, endDate }
    });
  }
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
      cloudFunction: 'aiChat',
      action: 'sendMessage',
      data: { message }
    });
  }
};

/**
 * 心理测评相关API (使用云函数实现)
 */
const assessmentApi = {
  /**
   * 获取所有可用的心理测评量表
   * @returns {Promise} - 返回Promise对象
   */
  getAssessmentList: () => {
    return request({
      cloudFunction: 'assessment',
      action: 'getAssessmentList',
      data: {}
    });
  },

  /**
   * 获取用户测评历史
   * @returns {Promise} - 返回Promise对象
   */
  getUserHistory: () => {
    return request({
      cloudFunction: 'assessment',
      action: 'getUserHistory',
      data: {}
    });
  },

  /**
   * 获取测评详情
   * @param {number} assessmentId - 测评ID
   * @returns {Promise} - 返回Promise对象
   */
  getAssessmentDetail: (assessmentId) => {
    return request({
      cloudFunction: 'assessment',
      action: 'getAssessmentDetail',
      data: { id: assessmentId }
    });
  },

  /**
   * 根据ID获取测评结果
   * @param {number} resultId - 结果ID
   * @returns {Promise} - 返回Promise对象
   */
  getResultById: (resultId) => {
    return request({
      cloudFunction: 'assessment',
      action: 'getResultById',
      data: { id: resultId }
    });
  },

  /**
   * 提交测评结果
   * @param {Object} resultData - 测评结果数据
   * @returns {Promise} - 返回Promise对象
   */
  submitResult: (resultData) => {
    return request({
      cloudFunction: 'assessment',
      action: 'submitResult',
      data: resultData
    });
  }
};

/**
 * 用户相关API
 */
const userApi = {
  /**
   * 获取用户信息
   * @param {number} userId - 用户ID
   * @returns {Promise} - 返回Promise对象
   */
  getUserInfo: (userId) => {
    return request({
      cloudFunction: 'user',
      action: 'getUserInfo',
      data: { userId }
    });
  }
};

module.exports = {
  request,
  auth: authApi,
  healthData: healthDataApi,
  ai: aiApi,
  assessment: assessmentApi,
  user: userApi
};
