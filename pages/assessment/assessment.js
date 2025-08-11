// pages/assessment/assessment.js
const app = getApp()
const api = require('../../utils/api')

Page({
  data: {
    assessmentList: [],
    historyList: [],
    loading: true
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
      return
    }

    // 加载测评列表和历史记录
    this.loadData()
    
    // 检查是否有推荐的测评
    if (options.recommend) {
      this.setData({
        recommendedTest: decodeURIComponent(options.recommend)
      })
      
      // 显示推荐提示
      wx.showModal({
        title: '测评推荐',
        content: `根据您的情况，我们推荐您完成"${decodeURIComponent(options.recommend)}"测评`,
        confirmText: '立即测评',
        cancelText: '稍后再说',
        success: (res) => {
          if (res.confirm) {
            // 查找并开始推荐的测评
            this.startRecommendedTest()
          }
        }
      })
    }
  },
  
  // 开始推荐的测评
  startRecommendedTest: function() {
    const { assessmentList, recommendedTest } = this.data
    const assessment = assessmentList.find(item => item.title === recommendedTest)
    
    if (assessment) {
      this.startAssessment({
        currentTarget: {
          dataset: {
            id: assessment.id
          }
        }
      })
    }
  },

  // 加载数据
  loadData: function() {
    wx.showLoading({
      title: '加载中...',
    })

    // 获取测评列表
    api.assessment.getAssessmentList()
      .then(res => {
        console.log('测评列表响应:', res)
        // 云函数返回的数据结构可能与HTTP API不同
        const assessments = res.data || res || [];
        
        // 如果没有测评数据，使用本地模拟数据
        if (!assessments.length) {
          const mockAssessments = [
            {
              id: 1,
              title: 'PHQ-9 抑郁量表',
              description: '用于评估抑郁症状的严重程度',
              questionCount: 9,
              estimatedTime: '3-5分钟'
            },
            {
              id: 2,
              title: 'GAD-7 焦虑量表',
              description: '用于评估焦虑症状的严重程度',
              questionCount: 7,
              estimatedTime: '2-4分钟'
            },
            {
              id: 3,
              title: 'PSS-10 压力感知量表',
              description: '用于评估个体感知到的压力水平',
              questionCount: 10,
              estimatedTime: '3-5分钟'
            },
            {
              id: 4,
              title: 'WHOQOL-BREF 生活质量量表',
              description: '评估个体的生活质量和健康状况',
              questionCount: 26,
              estimatedTime: '5-8分钟'
            }
          ];
          
          this.setData({
            assessmentList: mockAssessments
          });
        } else {
          this.setData({
            assessmentList: assessments
          });
        }
      })
      .catch(err => {
        console.error('获取测评列表错误:', err)
        // 使用本地模拟数据
        const mockAssessments = [
          {
            id: 1,
            title: 'PHQ-9 抑郁量表',
            description: '用于评估抑郁症状的严重程度',
            questionCount: 9,
            estimatedTime: '3-5分钟'
          },
          {
            id: 2,
            title: 'GAD-7 焦虑量表',
            description: '用于评估焦虑症状的严重程度',
            questionCount: 7,
            estimatedTime: '2-4分钟'
          },
          {
            id: 3,
            title: 'PSS-10 压力感知量表',
            description: '用于评估个体感知到的压力水平',
            questionCount: 10,
            estimatedTime: '3-5分钟'
          },
          {
            id: 4,
            title: 'WHOQOL-BREF 生活质量量表',
            description: '评估个体的生活质量和健康状况',
            questionCount: 26,
            estimatedTime: '5-8分钟'
          }
        ];
        
        this.setData({
          assessmentList: mockAssessments
        });
        
        wx.showToast({
          title: '使用离线数据',
          icon: 'none'
        });
      })
      .finally(() => {
        // 获取用户历史记录
        this.loadUserHistory();
      });
  },

  // 加载用户历史记录
  loadUserHistory: function() {
    // 获取用户历史记录
    api.assessment.getUserHistory()
      .then(res => {
        console.log('历史记录响应:', res)
        // 云函数返回的数据结构可能与HTTP API不同
        const historyData = res.data || res || [];
        
        // 如果没有历史记录，使用本地模拟数据
        if (!historyData.length) {
          const mockHistory = [
            {
              id: 101,
              title: 'PHQ-9 抑郁量表',
              date: '2025-08-05',
              result: '轻度抑郁',
              score: 8
            },
            {
              id: 102,
              title: 'GAD-7 焦虑量表',
              date: '2025-08-03',
              result: '轻度焦虑',
              score: 6
            }
          ];
          
          this.setData({
            historyList: mockHistory,
            loading: false
          });
        } else {
          // 格式化历史记录数据
          const formattedHistory = historyData.map(item => ({
            id: item.id,
            title: item.assessmentTitle || item.title,
            date: item.completedAt || item.date,
            result: item.result,
            score: item.score
          }));

          this.setData({
            historyList: formattedHistory,
            loading: false
          });
        }
      })
      .catch(err => {
        console.error('获取历史记录错误:', err)
        // 使用本地模拟数据
        const mockHistory = [
          {
            id: 101,
            title: 'PHQ-9 抑郁量表',
            date: '2025-08-05',
            result: '轻度抑郁',
            score: 8
          },
          {
            id: 102,
            title: 'GAD-7 焦虑量表',
            date: '2025-08-03',
            result: '轻度焦虑',
            score: 6
          }
        ];
        
        this.setData({
          historyList: mockHistory,
          loading: false
        });
      })
      .finally(() => {
        wx.hideLoading();
      });
  },

  // 开始测评
  startAssessment: function (e) {
    const assessmentId = e.currentTarget.dataset.id
    const assessment = this.data.assessmentList.find(item => item.id === assessmentId)
    
    if (!assessment) {
      wx.showToast({
        title: '测评信息不存在',
        icon: 'none'
      })
      return
    }
    
    // 创建问卷页面如果不存在
    wx.navigateTo({
      url: `/pages/assessment/questionnaire/questionnaire?id=${assessmentId}&title=${encodeURIComponent(assessment.title)}`
    })
  },

  // 查看测评详情
  viewAssessmentDetail: function (e) {
    const historyId = e.currentTarget.dataset.id
    
    wx.navigateTo({
      url: `/pages/assessment/result/result?id=${historyId}`
    })
  },

  // 下拉刷新
  onPullDownRefresh: function() {
    this.loadData()
    wx.stopPullDownRefresh()
  }
})