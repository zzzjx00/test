// pages/assessment/questionnaire/questionnaire.js
const app = getApp()
const api = require('../../../utils/api')

Page({
  data: {
    assessmentId: null,
    title: '',
    assessment: null,
    currentQuestionIndex: 0,
    answers: [],
    loading: true,
    submitting: false,
    progress: 0
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
      return
    }

    const { id, title } = options
    
    if (!id) {
      wx.showToast({
        title: '参数错误',
        icon: 'none'
      })
      wx.navigateBack()
      return
    }

    this.setData({
      assessmentId: parseInt(id),
      title: decodeURIComponent(title || '心理测评')
    })

    // 加载测评详情
    this.loadAssessment()
  },

  // 加载测评详情
  loadAssessment: function() {
    wx.showLoading({
      title: '加载中...',
    })

    api.assessment.getAssessmentById(this.data.assessmentId)
      .then(res => {
        if (res.success) {
          // 初始化答案数组
          const answers = new Array(res.data.questions).fill(null)
          
          this.setData({
            assessment: res.data,
            answers: answers,
            loading: false
          })
        } else {
          wx.showToast({
            title: '获取测评详情失败',
            icon: 'none'
          })
          setTimeout(() => {
            wx.navigateBack()
          }, 1500)
        }
      })
      .catch(err => {
        console.error('获取测评详情错误:', err)
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
        setTimeout(() => {
          wx.navigateBack()
        }, 1500)
      })
      .finally(() => {
        wx.hideLoading()
      })
  },

  // 选择答案
  selectAnswer: function(e) {
    const { value } = e.currentTarget.dataset
    const { currentQuestionIndex, answers, assessment } = this.data
    
    // 更新答案
    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = parseInt(value)
    
    // 计算进度
    const progress = Math.round(((currentQuestionIndex + 1) / assessment.questions) * 100)
    
    this.setData({
      answers: newAnswers,
      progress: progress
    })
    
    // 自动进入下一题
    setTimeout(() => {
      this.nextQuestion()
    }, 300)
  },

  // 上一题
  prevQuestion: function() {
    if (this.data.currentQuestionIndex > 0) {
      this.setData({
        currentQuestionIndex: this.data.currentQuestionIndex - 1
      })
    }
  },

  // 下一题
  nextQuestion: function() {
    const { currentQuestionIndex, answers, assessment } = this.data
    
    // 检查当前问题是否已回答
    if (answers[currentQuestionIndex] === null) {
      wx.showToast({
        title: '请先回答当前问题',
        icon: 'none'
      })
      return
    }
    
    // 如果还有下一题，前进到下一题
    if (currentQuestionIndex < assessment.questions - 1) {
      this.setData({
        currentQuestionIndex: currentQuestionIndex + 1
      })
    } 
    // 如果是最后一题，提交测评
    else {
      this.submitAssessment()
    }
  },

  // 提交测评
  submitAssessment: function() {
    const { assessmentId, answers } = this.data
    
    // 检查是否所有问题都已回答
    if (answers.includes(null)) {
      wx.showToast({
        title: '请回答所有问题',
        icon: 'none'
      })
      return
    }
    
    this.setData({ submitting: true })
    
    wx.showLoading({
      title: '提交中...',
    })
    
    // 假设用户ID存储在全局数据中
    const userId = app.globalData.userId || 'user123' // 默认用户ID用于测试
    
    api.assessment.submitAssessment(assessmentId, userId, answers)
      .then(res => {
        if (res.success) {
          // 跳转到结果页面
          wx.redirectTo({
            url: `/pages/assessment/result/result?id=${res.data.id}`
          })
        } else {
          wx.showToast({
            title: '提交测评失败',
            icon: 'none'
          })
          this.setData({ submitting: false })
        }
      })
      .catch(err => {
        console.error('提交测评错误:', err)
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
        this.setData({ submitting: false })
      })
      .finally(() => {
        wx.hideLoading()
      })
  }
})