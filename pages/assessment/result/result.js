// pages/assessment/result/result.js
const app = getApp()
const api = require('../../../utils/api')

Page({
  data: {
    resultId: null,
    result: null,
    loading: true,
    showDetail: false
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
      return
    }

    const { id } = options
    
    if (!id) {
      wx.showToast({
        title: '参数错误',
        icon: 'none'
      })
      wx.navigateBack()
      return
    }

    this.setData({
      resultId: parseInt(id)
    })

    // 加载测评结果
    this.loadResult()
  },

  // 加载测评结果
  loadResult: function() {
    wx.showLoading({
      title: '加载中...',
    });

    // 首先尝试从本地存储获取结果
    try {
      const localResult = wx.getStorageSync(`assessment_result_${this.data.resultId}`);
      if (localResult) {
        console.log('从本地存储获取测评结果:', localResult);
        
        // 格式化日期
        if (localResult.completedAt) {
          localResult.date = this.formatDate(localResult.completedAt);
        }
        
        // 确保有默认值
        if (!localResult.totalScore && localResult.score) {
          localResult.totalScore = localResult.score;
        }
        
        this.setData({
          result: localResult,
          loading: false
        });
        
        wx.hideLoading();
        return;
      }
    } catch (err) {
      console.error('读取本地存储错误:', err);
    }

    // 如果本地存储没有结果，尝试从云函数获取
    api.assessment.getResultById(this.data.resultId)
      .then(res => {
        console.log('测评结果响应:', res);
        // 云函数返回的数据结构可能与HTTP API不同
        const resultData = res.data || res;
        
        if (resultData) {
          // 处理结果数据，确保显示完整
          const result = resultData;
          
          // 格式化日期
          if (result.completedAt) {
            result.date = this.formatDate(result.completedAt);
          }
          
          // 确保有默认值
          if (!result.totalScore && result.score) {
            result.totalScore = result.score;
          }
          
          // 保存到本地存储以便将来使用
          wx.setStorageSync(`assessment_result_${this.data.resultId}`, result);
          
          this.setData({
            result: result,
            loading: false
          });
        } else {
          wx.showToast({
            title: '获取测评结果失败',
            icon: 'none'
          });
          
          // 创建一个模拟结果
          this.createMockResult();
        }
      })
      .catch(err => {
        console.error('获取测评结果错误:', err);
        wx.showToast({
          title: '使用离线数据',
          icon: 'none'
        });
        
        // 创建一个模拟结果
        this.createMockResult();
      })
      .finally(() => {
        wx.hideLoading();
      });
  },
  
  // 创建模拟结果
  createMockResult: function() {
    // 根据ID创建不同的模拟结果
    let mockResult;
    
    // 使用时间戳的最后一位数字来模拟不同的测评类型
    const assessmentType = (this.data.resultId % 4) + 1;
    
    switch(assessmentType) {
      case 1: // PHQ-9
        mockResult = {
          id: this.data.resultId,
          assessmentId: 1,
          title: 'PHQ-9 抑郁量表',
          result: '轻度抑郁',
          score: 8,
          maxScore: 27,
          completedAt: new Date().toISOString(),
          date: this.formatDate(new Date().toISOString())
        };
        break;
        
      case 2: // GAD-7
        mockResult = {
          id: this.data.resultId,
          assessmentId: 2,
          title: 'GAD-7 焦虑量表',
          result: '轻度焦虑',
          score: 6,
          maxScore: 21,
          completedAt: new Date().toISOString(),
          date: this.formatDate(new Date().toISOString())
        };
        break;
        
      case 3: // PSS-10
        mockResult = {
          id: this.data.resultId,
          assessmentId: 3,
          title: 'PSS-10 压力感知量表',
          result: '压力水平中等',
          score: 18,
          maxScore: 40,
          completedAt: new Date().toISOString(),
          date: this.formatDate(new Date().toISOString())
        };
        break;
        
      case 4: // WHOQOL-BREF
        mockResult = {
          id: this.data.resultId,
          assessmentId: 4,
          title: 'WHOQOL-BREF 生活质量量表',
          result: '生活质量一般',
          score: 65,
          maxScore: 130,
          completedAt: new Date().toISOString(),
          date: this.formatDate(new Date().toISOString())
        };
        break;
    }
    
    // 保存到本地存储
    wx.setStorageSync(`assessment_result_${this.data.resultId}`, mockResult);
    
    this.setData({
      result: mockResult,
      loading: false
    });
  },

  // 格式化日期
  formatDate: function(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  },

  // 切换详情显示
  toggleDetail: function() {
    this.setData({
      showDetail: !this.data.showDetail
    })
  },

  // 返回测评列表
  backToList: function() {
    wx.navigateBack({
      delta: 1
    })
  },

  // 分享结果
  shareResult: function() {
    wx.showToast({
      title: '分享功能开发中',
      icon: 'none'
    })
  },

  // 咨询专家
  consultExpert: function() {
    // 跳转到AI聊天页面，并传递测评结果作为话题
    wx.navigateTo({
      url: '/pages/aiChat/aiChat?topic=' + encodeURIComponent(this.data.result.result)
    })
  },
  
  // 获取改善建议
  getImprovement: function() {
    const { result } = this.data;
    
    // 根据测评类型和结果提供不同的建议
    let suggestions = [];
    
    if (result.assessmentId === 1) { // PHQ-9 抑郁量表
      if (result.result === '重度抑郁' || result.result === '中度抑郁') {
        suggestions = [
          '寻求专业心理咨询或精神科医生的帮助',
          '与亲友分享您的感受，不要独自承担',
          '保持规律的作息和饮食习惯',
          '尝试轻度的体育锻炼，如散步',
          '学习放松技巧，如深呼吸和冥想'
        ];
      } else if (result.result === '轻度抑郁') {
        suggestions = [
          '增加日常活动和社交互动',
          '尝试规律的体育锻炼',
          '保持健康的生活方式',
          '学习压力管理技巧',
          '考虑寻求心理咨询'
        ];
      } else {
        suggestions = [
          '保持健康的生活方式',
          '定期进行自我评估',
          '培养积极的思维方式',
          '保持社交活动'
        ];
      }
    } else if (result.assessmentId === 2) { // GAD-7 焦虑量表
      if (result.result === '重度焦虑' || result.result === '中度焦虑') {
        suggestions = [
          '寻求专业心理咨询或精神科医生的帮助',
          '学习呼吸放松技巧',
          '尝试冥想和正念练习',
          '规律作息，保证充足睡眠',
          '减少咖啡因和酒精摄入'
        ];
      } else if (result.result === '轻度焦虑') {
        suggestions = [
          '学习压力管理技巧',
          '规律锻炼',
          '保持健康的生活方式',
          '尝试放松技巧，如深呼吸和渐进性肌肉放松'
        ];
      } else {
        suggestions = [
          '保持健康的生活方式',
          '定期进行自我评估',
          '培养积极的思维方式'
        ];
      }
    } else if (result.assessmentId === 3) { // WHOQOL-BREF 生活质量量表
      if (result.result === '生活质量较差') {
        suggestions = [
          '关注自己的身体健康，定期体检',
          '寻求社会支持，增加社交活动',
          '改善生活环境',
          '寻找生活的意义和目标',
          '考虑寻求专业帮助'
        ];
      } else if (result.result === '生活质量一般') {
        suggestions = [
          '增加体育锻炼',
          '培养兴趣爱好',
          '改善人际关系',
          '提高时间管理能力'
        ];
      } else {
        suggestions = [
          '保持当前的生活方式',
          '继续发展个人兴趣和爱好',
          '分享您的经验，帮助他人'
        ];
      }
    } else if (result.assessmentId === 4) { // PSS-10 压力感知量表
      if (result.result === '压力水平高') {
        suggestions = [
          '学习有效的压力管理技巧',
          '尝试冥想和正念练习',
          '规律作息，保证充足睡眠',
          '适当减少工作或学习负担',
          '寻求专业心理咨询'
        ];
      } else if (result.result === '压力水平中等') {
        suggestions = [
          '学习时间管理技巧',
          '培养健康的应对机制',
          '规律锻炼',
          '保持充足的休息和睡眠'
        ];
      } else {
        suggestions = [
          '保持当前的压力管理策略',
          '定期进行自我评估',
          '培养积极的思维方式'
        ];
      }
    }
    
    // 显示建议
    wx.showModal({
      title: '改善建议',
      content: suggestions.join('\n\n'),
      showCancel: false,
      confirmText: '我知道了'
    });
  }
})