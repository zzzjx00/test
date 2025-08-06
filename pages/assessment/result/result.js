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
    })

    api.assessment.getResultById(this.data.resultId)
      .then(res => {
        if (res.success) {
          this.setData({
            result: res.data,
            loading: false
          })
        } else {
          wx.showToast({
            title: '获取测评结果失败',
            icon: 'none'
          })
          setTimeout(() => {
            wx.navigateBack()
          }, 1500)
        }
      })
      .catch(err => {
        console.error('获取测评结果错误:', err)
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
    // 跳转到AI聊天页面
    wx.navigateTo({
      url: '/pages/aiChat/aiChat'
    })
  }
})