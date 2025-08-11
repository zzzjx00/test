// pages/profile/profile.js
const app = getApp()

Page({
  data: {
    userInfo: {
      nickName: '张三',
      avatarUrl: '/images/avatar.png',
      gender: '男',
      age: 65,
      phone: '138****1234',
      emergencyContact: '李四',
      emergencyPhone: '139****5678',
      community: '阳光社区',
      address: '阳光社区1号楼2单元303室'
    },
    riskLevel: {
      level: 'low', // low, medium, high
      text: '低风险',
      updateTime: '2023-06-15'
    },
    settings: {
      notification: true,
      voicePlayback: true,
      infoSharing: true
    },
    isEditing: false
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
      return
    }
    
    // 如果有全局用户信息，则更新
    if (app.globalData.userInfo) {
      this.setData({
        'userInfo.nickName': app.globalData.userInfo.nickName,
        'userInfo.avatarUrl': app.globalData.userInfo.avatarUrl
      })
    }
    
    // 如果有全局风险等级，则更新
    if (app.globalData.riskLevel) {
      this.setData({
        'riskLevel.level': app.globalData.riskLevel,
        'riskLevel.text': app.globalData.riskLevel === 'low' ? '低风险' : 
                          app.globalData.riskLevel === 'medium' ? '中风险' : '高风险'
      })
    }
    
    // 如果有全局社区信息，则更新
    if (app.globalData.community) {
      this.setData({
        'userInfo.community': app.globalData.community
      })
    }
  },

  // 选择头像
  chooseAvatar: function () {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0]
        
        this.setData({
          'userInfo.avatarUrl': tempFilePath
        })
        
        // 更新全局用户头像
        app.globalData.userInfo = {
          ...app.globalData.userInfo,
          avatarUrl: tempFilePath
        }
      }
    })
  },

  // 切换设置开关
  toggleSetting: function (e) {
    const setting = e.currentTarget.dataset.setting
    const value = e.detail.value
    
    this.setData({
      [`settings.${setting}`]: value
    })
  },

  // 跳转到基本信息页面
  goToBasicInfo: function() {
    wx.navigateTo({
      url: '/pages/basicInfo/basicInfo'
    })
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

  // 退出登录
  logout: function () {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除登录状态
          app.globalData.isLoggedIn = false
          app.globalData.userInfo = null
          
          // 跳转到登录页面
          wx.redirectTo({
            url: '/pages/login/login'
          })
        }
      }
    })
  }
})