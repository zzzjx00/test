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
    isRecording: false,
    isAiTyping: false,
    scrollToMessage: '',
    inputFocus: false,
    animationData: {},
    recordingDuration: 0,
    recordingTimer: null,
    aiStatus: 'online', // online, thinking, offline
    aiStatusText: 'AI助手在线',
    suggestedQuestions: [
      '我最近感到有些焦虑，有什么建议吗？',
      '如何保持良好的心理健康？',
      '推荐一些放松心情的方法',
      '如何改善睡眠质量？'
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
    
    // 创建动画实例
    this.animation = wx.createAnimation({
      duration: 500,
      timingFunction: 'ease',
    })
    
    // 检查网络状态
    wx.getNetworkType({
      success: (res) => {
        if (res.networkType === 'none') {
          this.setData({
            aiStatus: 'offline',
            aiStatusText: 'AI助手离线'
          })
        }
      }
    })
    
    // 监听网络状态变化
    wx.onNetworkStatusChange((res) => {
      if (res.isConnected) {
        this.setData({
          aiStatus: 'online',
          aiStatusText: 'AI助手在线'
        })
      } else {
        this.setData({
          aiStatus: 'offline',
          aiStatusText: 'AI助手离线'
        })
      }
    })
  },
  
  onShow: function() {
    // 自动聚焦输入框
    setTimeout(() => {
      this.setData({
        inputFocus: true
      })
    }, 300)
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

    // 按钮动画
    this.animation.scale(0.95).step()
    this.animation.scale(1).step()
    
    this.setData({
      animationData: this.animation.export()
    })
    
    // 震动反馈
    wx.vibrateShort({
      type: 'light'
    })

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
    // 显示AI正在输入状态
    this.setData({
      isAiTyping: true,
      aiStatus: 'thinking',
      aiStatusText: 'AI助手思考中...'
    })
    
    // 滚动到底部显示输入指示器
    this.scrollToBottom()

    // 使用API工具调用后端
    api.ai.sendChatMessage(message)
      .then(res => {
        // 隐藏AI正在输入状态
        this.setData({
          isAiTyping: false,
          aiStatus: 'online',
          aiStatusText: 'AI助手在线'
        })
        
        if (res.success) {
          // 添加AI回复消息
          this.addMessage('ai', res.data.content)
          
          // 更新建议问题
          if (res.data.suggestedQuestions && res.data.suggestedQuestions.length > 0) {
            this.setData({
              suggestedQuestions: res.data.suggestedQuestions
            })
          }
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
        // 隐藏AI正在输入状态
        this.setData({
          isAiTyping: false,
          aiStatus: 'online',
          aiStatusText: 'AI助手在线'
        })
        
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

    const messageId = Date.now()
    const message = {
      id: messageId,
      type: type,
      content: content,
      time: time
    }

    const messages = [...this.data.messages, message]
    this.setData({
      messages: messages,
      scrollToMessage: `msg-${messageId}`
    })

    // 滚动到底部
    this.scrollToBottom()
    
    // 如果是AI消息，添加震动反馈
    if (type === 'ai') {
      wx.vibrateShort({
        type: 'light'
      })
    }
  },

  // 模拟AI回复（作为备用方案）
  simulateAiReply: function () {
    // 显示AI正在输入状态
    this.setData({
      isAiTyping: true
    })
    
    // 滚动到底部显示输入指示器
    this.scrollToBottom()

    // 模拟思考时间
    const thinkingTime = Math.floor(Math.random() * 1000) + 1500
    
    setTimeout(() => {
      // 隐藏AI正在输入状态
      this.setData({
        isAiTyping: false
      })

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
    }, thinkingTime)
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

    // 震动反馈
    wx.vibrateShort({
      type: 'medium'
    })

    this.setData({
      isRecording: true,
      recordingDuration: 0
    })

    // 检查录音权限
    wx.authorize({
      scope: 'scope.record',
      success: () => {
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

        // 开始计时
        this.startRecordingTimer()
        
        // 60秒后自动停止录音
        setTimeout(() => {
          if (this.data.isRecording) {
            this.stopVoiceInput()
          }
        }, 60000)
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
  
  // 开始录音计时器
  startRecordingTimer: function() {
    // 清除可能存在的旧计时器
    if (this.data.recordingTimer) {
      clearInterval(this.data.recordingTimer)
    }
    
    // 创建新计时器
    const timer = setInterval(() => {
      this.setData({
        recordingDuration: this.data.recordingDuration + 1
      })
    }, 1000)
    
    this.setData({
      recordingTimer: timer
    })
  },

  // 处理语音文件
  processVoiceFile: function (filePath) {
    // 清除计时器
    if (this.data.recordingTimer) {
      clearInterval(this.data.recordingTimer)
    }
    
    // 如果录音时间太短，可能是误触
    if (this.data.recordingDuration < 1) {
      this.setData({
        isRecording: false,
        recordingDuration: 0
      })
      return
    }
    
    wx.showLoading({
      title: '识别中...',
    })
    
    setTimeout(() => {
      wx.hideLoading()
      
      // 模拟语音识别结果
      const recognizedText = '我想了解一下健康饮食'
      
      this.setData({
        inputValue: recognizedText,
        isRecording: false,
        recordingDuration: 0
      })
      
      // 自动发送识别结果
      setTimeout(() => {
        this.sendMessage()
      }, 500)
      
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
            isRecording: false,
            recordingDuration: 0
          })
          
          // 自动发送识别结果
          setTimeout(() => {
            this.sendMessage()
          }, 500)
        } else {
          this.setData({
            isRecording: false,
            recordingDuration: 0
          })
          wx.showToast({
            title: '语音识别失败',
            icon: 'none'
          })
        }
      },
      fail: () => {
        this.setData({
          isRecording: false,
          recordingDuration: 0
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
    // 震动反馈
    wx.vibrateShort({
      type: 'light'
    })
    
    this.setData({
      isRecording: false
    })
    
    wx.getRecorderManager().stop()
  },

  // 播放语音
  playVoice: function (e) {
    const messageId = e.currentTarget.dataset.id
    
    // 按钮动画
    this.animation.scale(0.95).step()
    this.animation.scale(1).step()
    
    this.setData({
      animationData: this.animation.export()
    })
    
    // 震动反馈
    wx.vibrateShort({
      type: 'light'
    })
    
    wx.showToast({
      title: '正在播放语音...',
      icon: 'none',
      duration: 2000
    })
    
    // 实际应用中的语音播放逻辑
    /*
    const innerAudioContext = wx.createInnerAudioContext()
    innerAudioContext.src = 'https://example.com/audio/' + messageId + '.mp3'
    innerAudioContext.play()
    */
  },
  
  // 复制消息内容
  copyMessage: function (e) {
    const content = e.currentTarget.dataset.content
    
    wx.setClipboardData({
      data: content,
      success: () => {
        wx.showToast({
          title: '复制成功',
          icon: 'success',
          duration: 1500
        })
      }
    })
  },
  
  // 使用建议问题
  useSuggestedQuestion: function (e) {
    const question = e.currentTarget.dataset.question
    
    this.setData({
      inputValue: question
    })
    
    // 自动发送
    setTimeout(() => {
      this.sendMessage()
    }, 200)
  },
  
  // 清空聊天记录
  clearChat: function () {
    wx.showModal({
      title: '清空聊天',
      content: '确定要清空所有聊天记录吗？',
      confirmText: '清空',
      confirmColor: '#f56565',
      success: (res) => {
        if (res.confirm) {
          // 保留初始欢迎消息
          const welcomeMessage = this.data.messages[0]
          
          this.setData({
            messages: [welcomeMessage],
            scrollToMessage: `msg-${welcomeMessage.id}`
          })
          
          wx.showToast({
            title: '聊天记录已清空',
            icon: 'success'
          })
        }
      }
    })
  },
  
  // 页面卸载时清理资源
  onUnload: function() {
    // 清除计时器
    if (this.data.recordingTimer) {
      clearInterval(this.data.recordingTimer)
    }
    
    // 停止可能正在进行的录音
    if (this.data.isRecording) {
      wx.getRecorderManager().stop()
    }
  },
  
  // 下拉刷新
  onPullDownRefresh: function() {
    // 加载更多历史消息
    setTimeout(() => {
      // 模拟加载历史消息
      const historyMessages = [
        {
          id: Date.now() - 10000,
          type: 'user',
          content: '我最近睡眠不太好，有什么建议吗？',
          time: '昨天 21:30'
        },
        {
          id: Date.now() - 9000,
          type: 'ai',
          content: '睡眠问题可能与多种因素有关。建议您保持规律的作息时间，睡前避免使用电子设备，创造舒适的睡眠环境，适当运动但避免睡前剧烈运动，减少咖啡因和酒精摄入。如果问题持续，建议咨询专业医生。',
          time: '昨天 21:32'
        }
      ]
      
      this.setData({
        messages: [...historyMessages, ...this.data.messages]
      })
      
      wx.stopPullDownRefresh()
    }, 1000)
  },
  
  // 分享
  onShareAppMessage: function () {
    return {
      title: 'AI心理健康助手 - 随时随地的心灵陪伴',
      path: '/pages/index/index',
      imageUrl: '/images/share-image.png'
    }
  }
})