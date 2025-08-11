/**
 * API连接测试工具
 * 用于测试小程序与Spring Boot后端的连接
 */

const api = require('./api');

/**
 * 测试API连接
 */
const testApiConnection = {
  /**
   * 测试基础连接
   */
  async testConnection() {
    console.log('🔍 开始测试API连接...');
    
    try {
      // 测试基础请求
      const response = await api.request({
        url: '/auth/test',
        method: 'GET'
      });
      
      console.log('✅ API连接成功:', response);
      return true;
    } catch (error) {
      console.error('❌ API连接失败:', error);
      return false;
    }
  },

  /**
   * 测试用户注册
   */
  async testRegister() {
    console.log('🔍 测试用户注册...');
    
    const testUser = {
      username: 'testuser_' + Date.now(),
      email: 'test' + Date.now() + '@example.com',
      password: '123456',
      nickname: '测试用户'
    };

    try {
      const response = await api.auth.register(testUser);
      console.log('✅ 用户注册成功:', response);
      return testUser;
    } catch (error) {
      console.error('❌ 用户注册失败:', error);
      return null;
    }
  },

  /**
   * 测试用户登录
   */
  async testLogin(username, password) {
    console.log('🔍 测试用户登录...');
    
    try {
      const response = await api.auth.login(username, password);
      console.log('✅ 用户登录成功:', response);
      
      // 保存token到本地存储
      if (response.token) {
        wx.setStorageSync('token', response.token);
        wx.setStorageSync('userInfo', {
          id: response.id,
          username: response.username,
          email: response.email,
          nickname: response.nickname
        });
      }
      
      return response;
    } catch (error) {
      console.error('❌ 用户登录失败:', error);
      return null;
    }
  },

  /**
   * 测试健康数据API
   */
  async testHealthData(userId) {
    console.log('🔍 测试健康数据API...');
    
    try {
      // 创建测试健康数据
      const testHealthData = {
        heartRate: 75,
        bloodPressure: '120/80',
        weight: 65.5,
        height: 170,
        temperature: 36.5,
        notes: '测试数据'
      };

      const createResponse = await api.healthData.createHealthData(userId, testHealthData);
      console.log('✅ 创建健康数据成功:', createResponse);

      // 获取用户健康数据
      const getUserDataResponse = await api.healthData.getUserHealthData(userId);
      console.log('✅ 获取用户健康数据成功:', getUserDataResponse);

      return true;
    } catch (error) {
      console.error('❌ 健康数据API测试失败:', error);
      return false;
    }
  },

  /**
   * 完整测试流程
   */
  async runFullTest() {
    console.log('🚀 开始完整API测试流程...');
    
    // 1. 测试连接
    const connectionOk = await this.testConnection();
    if (!connectionOk) {
      console.error('❌ 基础连接失败，停止测试');
      return false;
    }

    // 2. 测试注册
    const testUser = await this.testRegister();
    if (!testUser) {
      console.error('❌ 用户注册失败，停止测试');
      return false;
    }

    // 3. 测试登录
    const loginResponse = await this.testLogin(testUser.username, testUser.password);
    if (!loginResponse) {
      console.error('❌ 用户登录失败，停止测试');
      return false;
    }

    // 4. 测试健康数据API
    const healthDataOk = await this.testHealthData(loginResponse.id);
    if (!healthDataOk) {
      console.error('❌ 健康数据API测试失败');
      return false;
    }

    console.log('🎉 所有API测试通过！');
    return true;
  }
};

module.exports = testApiConnection;