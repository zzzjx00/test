// pages/aiChat/aiChat.js
const app = getApp()
const api = require('../../utils/api')

Page({
  data: {
    messages: [
      {
        id: 1,
        type: 'ai',
        content: '您好！我是您的AI陪伴助手，很高兴能和您聊天。今天您想聊些什么呢？',
        time: '09:30'
      }
    ],
    inputValue: '',
    isRecording: false
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
    }
  },

  // 输入消息
  inputMessage: function (e) {
    this.setData({
      inputValue: e.detail.value
    })
  },

  // 发送消息
  sendMessage: function () {
    const content = this.data.inputValue.trim()
    if (!content) return

    // 添加用户消息
    this.addMessage('user', content)

    // 清空输入框
    this.setData({
      inputValue: ''
    })

    // 调用后端AI聊天API
    this.getAiReply(content)
  },

  // 调用AI聊天API
  getAiReply: function (message) {
    wx.showLoading({
      title: 'AI思考中...',
    })

    // 使用API工具调用后端
    api.ai.sendChatMessage(message)
      .then(res => {
        wx.hideLoading()
        if (res.success) {
          // 添加AI回复消息
          this.addMessage('ai', res.data.content)
        } else {
          // 处理错误
          console.error('AI回复错误:', res)
          wx.showToast({
            title: '获取AI回复失败',
            icon: 'none'
          })
          // 使用备用回复
          this.useBackupReply()
        }
      })
      .catch(err => {
        wx.hideLoading()
        console.error('API请求失败:', err)
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
        // 使用备用回复
        this.useBackupReply()
      })
  },

  // 使用备用回复（当API请求失败时）
  useBackupReply: function () {
    // 使用本地模拟回复
    this.simulateAiReply()
  },

  // 添加消息到列表
  addMessage: function (type, content) {
    const now = new Date()
    const hours = now.getHours().toString().padStart(2, '0')
    const minutes = now.getMinutes().toString().padStart(2, '0')
    const time = `${hours}:${minutes}`

    const message = {
      id: Date.now(),
      type: type,
      content: content,
      time: time
    }

    const messages = [...this.data.messages, message]
    this.setData({
      messages: messages
    })

    // 滚动到底部
    this.scrollToBottom()
  },

  // 模拟AI回复（作为备用方案）
  simulateAiReply: function () {
    wx.showLoading({
      title: 'AI思考中...',
    })

    setTimeout(() => {
      wx.hideLoading()

      const aiResponses = [
        '您好！很高兴能和您聊天。',
        '这是个好问题，让我来回答您。',
        '感谢您的分享，继续说下去吧。',
        '我理解您的感受，请告诉我更多。',
        '您的健康对我们很重要，请保持良好的生活习惯。',
        '保持健康的生活方式非常重要。均衡饮食、规律作息、适当运动是健康的基础。',
        '适当的运动对身心健康都有很大帮助。每周进行150分钟中等强度有氧运动是世界卫生组织的建议。',
        '健康的饮食应当多样化，包含足够的蔬菜水果、全谷物、优质蛋白质，并减少盐、糖和不健康脂肪的摄入。'
      ]
      
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)]
      this.addMessage('ai', randomResponse)
    }, 1500)
  },

  // 滚动到底部
  scrollToBottom: function () {
    setTimeout(() => {
      wx.createSelectorQuery()
        .select('#chat-container')
        .boundingClientRect(rect => {
          wx.pageScrollTo({
            scrollTop: rect.height,
            duration: 300
          })
        })
        .exec()
    }, 100)
  },

  // 开始语音输入
  startVoiceInput: function () {
    if (this.data.isRecording) {
      this.stopVoiceInput()
      return
    }

    this.setData({
      isRecording: true
    })

    // 检查录音权限
    wx.authorize({
      scope: 'scope.record',
      success: () => {
        wx.showToast({
          title: '开始录音...',
          icon: 'none'
        })

        // 开始录音
        const recorderManager = wx.getRecorderManager()
        recorderManager.onStop((res) => {
          // 处理录音文件
          this.processVoiceFile(res.tempFilePath)
        })

        recorderManager.start({
          duration: 60000,
          sampleRate: 16000,
          numberOfChannels: 1,
          encodeBitRate: 48000,
          format: 'mp3'
        })

        // 5秒后自动停止录音（模拟）
        setTimeout(() => {
          if (this.data.isRecording) {
            recorderManager.stop()
          }
        }, 5000)
      },
      fail: () => {
        this.setData({
          isRecording: false
        })
        wx.showToast({
          title: '请授权录音权限',
          icon: 'none'
        })
      }
    })
  },

  // 处理语音文件
  processVoiceFile: function (filePath) {
    // 在实际应用中，这里应该上传语音文件到服务器进行语音识别
    // 目前我们使用模拟的方式
    
    wx.showLoading({
      title: '识别中...',
    })
    
    setTimeout(() => {
      wx.hideLoading()
      
      // 模拟语音识别结果
      const recognizedText = '我想了解一下健康饮食'
      
      this.setData({
        inputValue: recognizedText,
        isRecording: false
      })
      
      // 可以选择自动发送识别结果
      // this.sendMessage()
      
      wx.showToast({
        title: '语音识别完成',
        icon: 'success'
      })
    }, 1500)
    
    // 实际应用中的语音识别API调用示例
    /*
    wx.uploadFile({
      url: 'http://localhost:3000/api/ai/voice-recognition',
      filePath: filePath,
      name: 'audio',
      success: (res) => {
        const data = JSON.parse(res.data)
        if (data.success) {
          this.setData({
            inputValue: data.text,
            isRecording: false
          })
        } else {
          this.setData({
            isRecording: false
          })
          wx.showToast({
            title: '语音识别失败',
            icon: 'none'
          })
        }
      },
      fail: () => {
        this.setData({
          isRecording: false
        })
        wx.showToast({
          title: '语音上传失败',
          icon: 'none'
        })
      }
    })
    */
  },

  // 停止语音输入
  stopVoiceInput: function () {
    this.setData({
      isRecording: false
    })
    
    wx.getRecorderManager().stop()
    wx.showToast({
      title: '录音已停止',
      icon: 'none'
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