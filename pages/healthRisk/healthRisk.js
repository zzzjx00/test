// pages/healthRisk/healthRisk.js
const app = getApp()

Page({
  data: {
    uploadedFiles: [],
    historyList: [
      {
        id: 1,
        title: '健康风险评估报告',
        date: '2023-06-10',
        riskLevel: 'low',
        riskText: '低风险'
      }
    ]
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
    }
  },

  // 选择文件上传
  chooseFile: function () {
    wx.showActionSheet({
      itemList: ['拍照', '从相册选择'],
      success: (res) => {
        if (res.tapIndex === 0) {
          // 拍照
          this.chooseImage('camera');
        } else if (res.tapIndex === 1) {
          // 从相册选择
          this.chooseImage('album');
        }
      }
    })
  },

  // 选择图片
  chooseImage: function (sourceType) {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: [sourceType],
      success: (res) => {
        this.processUploadedFile(res);
      }
    })
  },

  // 处理上传的文件
  processUploadedFile: function (res) {
    const tempFilePath = res.tempFiles[0].tempFilePath
    const fileName = tempFilePath.substring(tempFilePath.lastIndexOf('/') + 1)
    
    // 添加到上传文件列表
    const fileSize = res.tempFiles[0].size;
    const fileSizeKB = (fileSize / 1024).toFixed(2);
    
    const uploadedFiles = [...this.data.uploadedFiles, {
      id: Date.now(),
      name: fileName,
      path: tempFilePath,
      size: fileSize,
      sizeKB: fileSizeKB,
      uploading: true,
      progress: 0
    }]
    
    this.setData({
      uploadedFiles: uploadedFiles
    })
    
    // 模拟上传进度
    this.simulateUploadProgress(uploadedFiles.length - 1)
  },

  // 模拟上传进度
  simulateUploadProgress: function (index) {
    let progress = 0
    const timer = setInterval(() => {
      progress += 10
      
      if (progress > 100) {
        clearInterval(timer)
        
        // 更新上传状态
        const uploadedFiles = [...this.data.uploadedFiles]
        uploadedFiles[index].uploading = false
        uploadedFiles[index].progress = 100
        
        this.setData({
          uploadedFiles: uploadedFiles
        })
        
        // 显示分析中提示
        wx.showLoading({
          title: '正在分析报告...',
        })
        
        // 模拟分析完成
        setTimeout(() => {
          wx.hideLoading()
          
          // 跳转到指标页面
          wx.navigateTo({
            url: `/pages/healthRisk/indicators/indicators?imagePath=${uploadedFiles[index].path}`
          })
          
          // 添加到历史记录
          const now = new Date()
          const year = now.getFullYear()
          const month = (now.getMonth() + 1).toString().padStart(2, '0')
          const day = now.getDate().toString().padStart(2, '0')
          const dateStr = `${year}-${month}-${day}`
          
          const historyList = [{
            id: Date.now(),
            title: '健康风险评估报告',
            date: dateStr,
            riskLevel: 'medium',
            riskText: '中等风险'
          }, ...this.data.historyList]
          
          this.setData({
            historyList: historyList
          })
        }, 2000)
      } else {
        // 更新上传进度
        const uploadedFiles = [...this.data.uploadedFiles]
        uploadedFiles[index].progress = progress
        
        this.setData({
          uploadedFiles: uploadedFiles
        })
      }
    }, 200)
  },

  // 删除上传文件
  deleteFile: function (e) {
    const fileId = e.currentTarget.dataset.id
    const uploadedFiles = this.data.uploadedFiles.filter(file => file.id !== fileId)
    
    this.setData({
      uploadedFiles: uploadedFiles
    })
  },

  // 查看评估详情
  viewAssessmentDetail: function (e) {
    const historyId = e.currentTarget.dataset.id
    
    wx.navigateTo({
      url: `/pages/healthRisk/detail/detail?id=${historyId}`
    })
  },

  // 预览图片
  previewImage: function (e) {
    const filePath = e.currentTarget.dataset.path
    
    wx.previewImage({
      urls: [filePath]
    })
  }
})