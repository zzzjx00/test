// pages/index/index.js
const app = getApp()

Page({
  data: {
    userInfo: {},
    currentDate: '',
    healthStatus: {
      status: 'normal', // normal, warning, danger
      text: '心理状态良好',
      lastAssessmentDate: '2023-06-15'
    },
    recentMessages: [
      {
        id: 1,
        type: 'notification',
        title: '社区通知',
        content: '本周六上午10点将举行心理健康讲座',
        time: '今天 09:30'
      },
      {
        id: 2,
        type: 'task',
        title: '任务提醒',
        content: '请完成每日情绪记录',
        time: '昨天 15:45'
      }
    ]
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
      return
    }

    // 设置当前日期
    const now = new Date()
    const year = now.getFullYear()
    const month = now.getMonth() + 1
    const day = now.getDate()
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
    const weekday = weekdays[now.getDay()]
    
    this.setData({
      currentDate: `${year}年${month}月${day}日 ${weekday}`,
      userInfo: app.globalData.userInfo
    })
  },

  onShow: function () {
    // 页面显示时执行
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo
      })
    }
  },

  // 跳转到AI陪伴对话页面
  goToAiChat: function () {
    wx.switchTab({
      url: '/pages/aiChat/aiChat'
    })
  },

  // 跳转到心理测评页面
  goToAssessment: function () {
    wx.navigateTo({
      url: '/pages/assessment/assessment'
    })
  },

  // 跳转到健康风险评估页面
  goToHealthRisk: function () {
    wx.navigateTo({
      url: '/pages/healthRisk/healthRisk'
    })
  },

  // 跳转到待办任务页面
  goToTasks: function () {
    wx.switchTab({
      url: '/pages/tasks/tasks'
    })
  },

  // 跳转到消息详情页面
  goToMessageDetail: function (e) {
    const messageId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/messages/detail/detail?id=${messageId}`
    })
  },

  // 播放语音
  playVoice: function (e) {
    wx.showToast({
      title: '正在播放语音...',
      icon: 'none'
    })
  }
})