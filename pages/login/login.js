// pages/login/login.js
const app = getApp()

Page({
  data: {
    phone: '',
    verificationCode: '',
    countdown: 0,
    isGettingCode: false
  },

  onLoad: function (options) {
    // 页面加载时执行
  },

  // 输入手机号
  inputPhone: function (e) {
    this.setData({
      phone: e.detail.value
    })
  },

  // 输入验证码
  inputVerificationCode: function (e) {
    this.setData({
      verificationCode: e.detail.value
    })
  },

  // 获取验证码
  getVerificationCode: function () {
    const phone = this.data.phone
    if (!phone || phone.length !== 11) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return
    }

    // 模拟发送验证码
    wx.showToast({
      title: '验证码已发送',
      icon: 'success'
    })

    // 开始倒计时
    this.setData({
      isGettingCode: true,
      countdown: 60
    })

    const timer = setInterval(() => {
      if (this.data.countdown <= 1) {
        clearInterval(timer)
        this.setData({
          isGettingCode: false,
          countdown: 0
        })
      } else {
        this.setData({
          countdown: this.data.countdown - 1
        })
      }
    }, 1000)
  },

  // 手机号登录
  phoneLogin: function () {
    const { phone, verificationCode } = this.data
    if (!phone || phone.length !== 11) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return
    }

    if (!verificationCode) {
      wx.showToast({
        title: '请输入验证码',
        icon: 'none'
      })
      return
    }

    // 模拟登录成功
    wx.showLoading({
      title: '登录中...',
    })

    setTimeout(() => {
      wx.hideLoading()
      
      // 保存登录状态
      app.globalData.isLoggedIn = true
      app.globalData.userInfo = {
        nickName: '张三',
        avatarUrl: '/images/avatar.png',
        phone: phone
      }

      // 跳转到首页
      wx.switchTab({
        url: '/pages/index/index'
      })
    }, 1500)
  },

  // 微信一键登录
  wechatLogin: function () {
    wx.showLoading({
      title: '登录中...',
    })

    // 调用微信登录接口
    wx.login({
      success: (res) => {
        if (res.code) {
          // 模拟登录成功
          setTimeout(() => {
            wx.hideLoading()
            
            // 保存登录状态
            app.globalData.isLoggedIn = true
            app.globalData.userInfo = {
              nickName: '微信用户',
              avatarUrl: '/images/avatar.png'
            }

            // 跳转到首页
            wx.switchTab({
              url: '/pages/index/index'
            })
          }, 1500)
        } else {
          wx.hideLoading()
          wx.showToast({
            title: '登录失败',
            icon: 'none'
          })
        }
      },
      fail: () => {
        wx.hideLoading()
        wx.showToast({
          title: '登录失败',
          icon: 'none'
        })
      }
    })
  }
})