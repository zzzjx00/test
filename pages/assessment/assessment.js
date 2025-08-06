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
  },

  // 加载数据
  loadData: function() {
    wx.showLoading({
      title: '加载中...',
    })

    // 获取测评列表
    api.assessment.getAssessmentList()
      .then(res => {
        if (res.success) {
          this.setData({
            assessmentList: res.data
          })
        } else {
          wx.showToast({
            title: '获取测评列表失败',
            icon: 'none'
          })
        }
      })
      .catch(err => {
        console.error('获取测评列表错误:', err)
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
      })
      .finally(() => {
        // 获取用户历史记录
        this.loadUserHistory()
      })
  },

  // 加载用户历史记录
  loadUserHistory: function() {
    // 假设用户ID存储在全局数据中
    const userId = app.globalData.userId || 'user123' // 默认用户ID用于测试

    api.assessment.getUserHistory(userId)
      .then(res => {
        if (res.success) {
          // 格式化历史记录数据
          const formattedHistory = res.data.map(item => ({
            id: item.id,
            title: item.title,
            date: item.date,
            result: item.level,
            score: `${item.score}/${item.maxScore}`
          }))

          this.setData({
            historyList: formattedHistory,
            loading: false
          })
        } else {
          this.setData({ loading: false })
          wx.showToast({
            title: '获取历史记录失败',
            icon: 'none'
          })
        }
      })
      .catch(err => {
        console.error('获取历史记录错误:', err)
        this.setData({ loading: false })
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
      })
      .finally(() => {
        wx.hideLoading()
      })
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