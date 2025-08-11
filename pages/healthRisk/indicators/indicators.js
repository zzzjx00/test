// pages/healthRisk/indicators/indicators.js
const app = getApp()

Page({
  data: {
    imagePath: '',
    isLoading: true,
    indicators: [
      {
        name: '总胆固醇',
        value: '5.8',
        unit: 'mmol/L',
        reference: '3.1-5.2',
        status: 'warning'
      },
      {
        name: '甘油三酯',
        value: '1.8',
        unit: 'mmol/L',
        reference: '0.56-1.7',
        status: 'warning'
      },
      {
        name: '高密度脂蛋白',
        value: '1.2',
        unit: 'mmol/L',
        reference: '1.0-1.6',
        status: 'normal'
      },
      {
        name: '低密度脂蛋白',
        value: '3.5',
        unit: 'mmol/L',
        reference: '2.07-3.1',
        status: 'warning'
      },
      {
        name: '空腹血糖',
        value: '5.2',
        unit: 'mmol/L',
        reference: '3.9-6.1',
        status: 'normal'
      },
      {
        name: '血压',
        value: '125/80',
        unit: 'mmHg',
        reference: '90-140/60-90',
        status: 'normal'
      }
    ],
    editMode: false
  },

  onLoad: function (options) {
    // 获取上传的图片路径
    if (options.imagePath) {
      this.setData({
        imagePath: options.imagePath
      })
    }
    
    // 模拟从图片中提取指标的过程
    setTimeout(() => {
      this.setData({
        isLoading: false
      })
    }, 1500)
  },
  
  // 切换编辑模式
  toggleEditMode: function() {
    this.setData({
      editMode: !this.data.editMode
    })
  },
  
  // 修改指标值
  updateIndicatorValue: function(e) {
    const index = e.currentTarget.dataset.index
    const value = e.detail.value
    
    const indicators = [...this.data.indicators]
    indicators[index].value = value
    
    // 根据参考范围判断状态
    const indicator = indicators[index]
    if (indicator.name === '血压') {
      // 血压特殊处理
      const parts = value.split('/')
      const systolic = parseFloat(parts[0])
      const diastolic = parts.length > 1 ? parseFloat(parts[1]) : 0
      
      const refParts = indicator.reference.split('/')
      const sysRange = refParts[0].split('-').map(v => parseFloat(v))
      const diaRange = refParts[1].split('-').map(v => parseFloat(v))
      
      if (systolic < sysRange[0] || diastolic < diaRange[0]) {
        indicator.status = 'low'
      } else if (systolic > sysRange[1] || diastolic > diaRange[1]) {
        indicator.status = 'warning'
        if (systolic > sysRange[1] + 20 || diastolic > diaRange[1] + 10) {
          indicator.status = 'danger'
        }
      } else {
        indicator.status = 'normal'
      }
    } else {
      // 一般指标处理
      const numValue = parseFloat(value)
      const range = indicator.reference.split('-').map(v => parseFloat(v))
      
      if (numValue < range[0]) {
        indicator.status = 'low'
      } else if (numValue > range[1]) {
        indicator.status = range[1] * 1.2 < numValue ? 'danger' : 'warning'
      } else {
        indicator.status = 'normal'
      }
    }
    
    this.setData({
      indicators: indicators
    })
  },
  
  // 确认指标并生成报告
  confirmIndicators: function() {
    // 保存指标数据到全局状态
    app.globalData.healthIndicators = this.data.indicators
    
    // 跳转到分析报告页面
    wx.navigateTo({
      url: '/pages/healthRisk/analysis/analysis'
    })
  },
  
  // 重新上传
  reupload: function() {
    wx.navigateBack()
  }
})