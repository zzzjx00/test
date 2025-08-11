// app.js
App({
  onLaunch: function () {
      // 初始化微信云开发环境
      if (!wx.cloud) {
        console.error('请使用基础库 2.2.3 及以上的版本');
      } else {
        wx.cloud.init({
          env: 'cloud1-1gc6s5oq06b7bd09', // TODO: 替换为您的云开发环境 ID
          traceUser: true
        });
      }
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
        console.log('登录成功:', res)
      }
    })
    
    // 获取用户信息
    wx.getSetting({
      success: res => {
        if (res.authSetting['scope.userInfo']) {
          // 已经授权，可以直接调用 getUserInfo 获取头像昵称，不会弹框
          wx.getUserInfo({
            success: res => {
              // 可以将 res 发送给后台解码出 unionId
              this.globalData.userInfo = res.userInfo

              // 由于 getUserInfo 是网络请求，可能会在 Page.onLoad 之后才返回
              // 所以此处加入 callback 以防止这种情况
              if (this.userInfoReadyCallback) {
                this.userInfoReadyCallback(res)
              }
            }
          })
        }
      }
    })
  },
  globalData: {
    userInfo: null,
    isLoggedIn: false,
    token: '',
    baseUrl: 'https://api.example.com', // 替换为实际的API地址
    riskLevel: 'low', // 用户风险等级：low, medium, high
    community: '阳光社区' // 用户所属社区
  }
})