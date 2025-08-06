// pages/messages/messages.js
const app = getApp()

Page({
  data: {
    currentFilter: 'all', // all, notification, intervention
    messages: [
      {
        id: 1,
        type: 'notification',
        title: '社区通知',
        content: '本周六上午10点将举行心理健康讲座，地点：社区活动中心',
        time: '今天 09:30',
        hasVoice: true
      },
      {
        id: 2,
        type: 'intervention',
        title: '心理干预方案',
        content: '根据您的测评结果，我们为您制定了一套放松训练方案，建议每天进行15分钟的深呼吸练习...',
        time: '昨天 14:20',
        hasVoice: true
      },
      {
        id: 3,
        type: 'notification',
        title: '任务提醒',
        content: '请完成每日情绪记录',
        time: '昨天 15:45',
        hasVoice: true
      }
    ],
    filteredMessages: []
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
      return
    }
    
    // 初始化过滤后的消息列表
    this.filterMessages('all')
  },

  // 过滤消息
  filterMessages: function (filter) {
    let filteredMessages = []
    
    switch (filter) {
      case 'all':
        filteredMessages = this.data.messages
        break
      case 'notification':
        filteredMessages = this.data.messages.filter(message => message.type === 'notification')
        break
      case 'intervention':
        filteredMessages = this.data.messages.filter(message => message.type === 'intervention')
        break
    }
    
    this.setData({
      currentFilter: filter,
      filteredMessages: filteredMessages
    })
  },

  // 切换过滤器
  changeFilter: function (e) {
    const filter = e.currentTarget.dataset.filter
    this.filterMessages(filter)
  },

  // 查看消息详情
  viewMessageDetail: function (e) {
    const messageId = e.currentTarget.dataset.id
    
    wx.navigateTo({
      url: `/pages/messages/detail/detail?id=${messageId}`
    })
  },

  // 播放语音
  playVoice: function (e) {
    const messageId = e.currentTarget.dataset.id
    
    wx.showToast({
      title: '正在播放语音...',
      icon: 'none'
    })
  }
})