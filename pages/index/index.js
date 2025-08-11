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
    ],
    animationData: {},
    refreshing: false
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
    this.setCurrentDate()
    
    // 设置用户信息
    this.setData({
      userInfo: app.globalData.userInfo
    })
    
    // 获取健康状态数据
    this.getHealthStatus()
    
    // 获取最新消息
    this.getRecentMessages()
  },

  onShow: function () {
    // 页面显示时执行
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo
      })
    }
    
    // 创建动画实例
    this.createAnimation()
  },
  
  // 设置当前日期
  setCurrentDate: function() {
    const now = new Date()
    const year = now.getFullYear()
    const month = now.getMonth() + 1
    const day = now.getDate()
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
    const weekday = weekdays[now.getDay()]
    
    this.setData({
      currentDate: `${year}年${month}月${day}日 ${weekday}`
    })
  },
  
  // 获取健康状态数据
  getHealthStatus: function() {
    // 这里可以添加从后端获取健康状态的逻辑
    // 示例代码：
    /*
    wx.request({
      url: app.globalData.baseUrl + '/api/health-status',
      method: 'GET',
      header: {
        'Authorization': 'Bearer ' + wx.getStorageSync('token')
      },
      success: (res) => {
        if (res.data) {
          this.setData({
            healthStatus: res.data
          })
        }
      }
    })
    */
  },
  
  // 获取最新消息
  getRecentMessages: function() {
    // 这里可以添加从后端获取最新消息的逻辑
    // 示例代码：
    /*
    wx.request({
      url: app.globalData.baseUrl + '/api/messages/recent',
      method: 'GET',
      header: {
        'Authorization': 'Bearer ' + wx.getStorageSync('token')
      },
      success: (res) => {
        if (res.data && res.data.length > 0) {
          this.setData({
            recentMessages: res.data
          })
        }
      }
    })
    */
  },
  
  // 创建动画实例
  createAnimation: function() {
    const animation = wx.createAnimation({
      duration: 1000,
      timingFunction: 'ease',
    })
    
    this.animation = animation
  },
  
  // 下拉刷新
  onPullDownRefresh: function() {
    this.setData({
      refreshing: true
    })
    
    // 刷新数据
    this.getHealthStatus()
    this.getRecentMessages()
    
    // 模拟刷新完成
    setTimeout(() => {
      wx.stopPullDownRefresh()
      this.setData({
        refreshing: false
      })
      
      wx.showToast({
        title: '刷新成功',
        icon: 'success',
        duration: 1500
      })
    }, 1500)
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
    wx.navigateTo({
      url: '/pages/messages/messages'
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
    const messageId = e.currentTarget.dataset.id
    
    // 显示播放动画
    this.animation.scale(1.1).step()
    this.animation.scale(1.0).step()
    
    this.setData({
      animationData: this.animation.export()
    })
    
    wx.showToast({
      title: '正在播放语音...',
      icon: 'none',
      duration: 2000
    })
    
    // 这里可以添加实际播放语音的逻辑
    // 示例代码：
    /*
    const innerAudioContext = wx.createInnerAudioContext()
    innerAudioContext.src = 'https://example.com/audio/' + messageId + '.mp3'
    innerAudioContext.play()
    */
  },
  
  // 分享
  onShareAppMessage: function () {
    return {
      title: '健康小程序 - 您的健康管家',
      path: '/pages/index/index',
      imageUrl: '/images/share-image.png'
    }
  }
})