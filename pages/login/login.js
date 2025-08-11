// pages/login/login.js
const app = getApp()

Page({
  data: {
    phone: '',
    verificationCode: '',
    countdown: 0,
    isGettingCode: false,
    animationData: {},
    logoAnimationData: {},
    buttonAnimationData: {},
    inputFocus: {
      phone: false,
      code: false
    }
  },

  onLoad: function (options) {
    // 页面加载时执行
    this.initAnimation()
  },

  onShow: function() {
    // 执行Logo动画
    this.animateLogo()
  },

  // 初始化动画
  initAnimation: function() {
    this.logoAnimation = wx.createAnimation({
      duration: 3000,
      timingFunction: 'ease-in-out',
      delay: 0
    })

    this.buttonAnimation = wx.createAnimation({
      duration: 500,
      timingFunction: 'ease',
      delay: 0
    })
  },

  // Logo动画
  animateLogo: function() {
    this.logoAnimation.scale(1.05).step()
    this.logoAnimation.scale(1).step()
    
    // 设置循环动画
    const animation = this.logoAnimation.export()
    const timer = setInterval(() => {
      this.setData({
        logoAnimationData: animation
      })
    }, 3000)

    // 保存timer以便在页面卸载时清除
    this.logoAnimationTimer = timer

    // 初始设置
    this.setData({
      logoAnimationData: animation
    })
  },

  // 按钮动画
  animateButton: function() {
    this.buttonAnimation.scale(0.95).step()
    this.buttonAnimation.scale(1).step()
    
    this.setData({
      buttonAnimationData: this.buttonAnimation.export()
    })
  },

  // 输入框获取焦点
  onInputFocus: function(e) {
    const type = e.currentTarget.dataset.type
    let inputFocus = this.data.inputFocus
    inputFocus[type] = true
    
    this.setData({
      inputFocus: inputFocus
    })
  },

  // 输入框失去焦点
  onInputBlur: function(e) {
    const type = e.currentTarget.dataset.type
    let inputFocus = this.data.inputFocus
    inputFocus[type] = false
    
    this.setData({
      inputFocus: inputFocus
    })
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

    // 按钮动画
    this.animateButton()

    // 震动反馈
    wx.vibrateShort({
      type: 'medium'
    })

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

    // 按钮动画
    this.animateButton()

    // 震动反馈
    wx.vibrateShort({
      type: 'medium'
    })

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

      // 登录成功提示
      wx.showToast({
        title: '登录成功',
        icon: 'success',
        duration: 1500
      })

      // 延迟跳转，让用户看到成功提示
      setTimeout(() => {
        // 跳转到首页
        wx.switchTab({
          url: '/pages/aiChat/aiChat'
        })
      }, 1000)
    }, 1500)
  },

  // 微信一键登录
  wechatLogin: function () {
    // 按钮动画
    this.animateButton()

    // 震动反馈
    wx.vibrateShort({
      type: 'medium'
    })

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

            // 登录成功提示
            wx.showToast({
              title: '登录成功',
              icon: 'success',
              duration: 1500
            })

            // 延迟跳转，让用户看到成功提示
            setTimeout(() => {
              // 跳转到首页
              wx.switchTab({
                url: '/pages/aiChat/aiChat'
              })
            }, 1000)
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
  },

  // 显示协议
  showAgreement: function(e) {
    const type = e.currentTarget.dataset.type
    let title = type === 'user' ? '用户协议' : '隐私政策'
    
    wx.showModal({
      title: title,
      content: `这是${title}的内容，请仔细阅读并同意。`,
      showCancel: false,
      confirmText: '我已阅读',
      confirmColor: '#667eea'
    })
  },

  onUnload: function() {
    // 清除定时器
    if (this.logoAnimationTimer) {
      clearInterval(this.logoAnimationTimer)
    }
  }
})