// pages/healthRisk/analysis/analysis.js
const app = getApp()

Page({
  data: {
    isLoading: true,
    indicators: [],
    hasAbnormalIndicators: false,
    analysis: {
      overallRisk: 'medium',
      overallScore: 68,
      recommendations: [
        {
          title: '控制饮食中的脂肪摄入',
          content: '减少高脂肪、高胆固醇食物的摄入，增加蔬菜水果和全谷物的比例。',
          priority: 'high'
        },
        {
          title: '增加有氧运动',
          content: '每周进行至少150分钟的中等强度有氧运动，如快走、慢跑、游泳等。',
          priority: 'medium'
        },
        {
          title: '定期监测血脂指标',
          content: '建议每3-6个月复查一次血脂指标，跟踪改善情况。',
          priority: 'medium'
        },
        {
          title: '保持良好的作息习惯',
          content: '规律作息，保证充足睡眠，减少熬夜，有助于维持健康的代谢水平。',
          priority: 'low'
        }
      ],
      riskFactors: [
        {
          name: '心血管疾病风险',
          level: 'medium',
          description: '您的总胆固醇和低密度脂蛋白水平偏高，增加了心血管疾病的风险。'
        },
        {
          name: '代谢综合征风险',
          level: 'low',
          description: '您的血糖水平正常，但甘油三酯偏高，需要关注代谢健康。'
        },
        {
          name: '脂肪肝风险',
          level: 'medium',
          description: '血脂异常可能增加脂肪肝的风险，建议进一步检查肝功能。'
        }
      ]
    }
  },

  onLoad: function (options) {
    // 获取全局保存的健康指标数据
    if (app.globalData.healthIndicators) {
      // 检查是否有异常指标
      const indicators = app.globalData.healthIndicators;
      let hasAbnormal = false;
      
      for (let i = 0; i < indicators.length; i++) {
        if (indicators[i].status !== 'normal') {
          hasAbnormal = true;
          break;
        }
      }
      
      this.setData({
        indicators: indicators,
        hasAbnormalIndicators: hasAbnormal
      });
    }
    
    // 模拟生成分析报告
    setTimeout(() => {
      this.setData({
        isLoading: false
      })
    }, 2000)
  },
  
  // 查看详细建议
  viewDetailedRecommendation: function(e) {
    const index = e.currentTarget.dataset.index
    const recommendation = this.data.analysis.recommendations[index]
    
    wx.showModal({
      title: recommendation.title,
      content: recommendation.content,
      showCancel: false
    })
  },
  
  // 返回首页
  goToHome: function() {
    wx.switchTab({
      url: '/pages/aiChat/aiChat'
    })
  },
  
  // 咨询专家
  consultExpert: function() {
    wx.showModal({
      title: '咨询专家',
      content: '是否立即连接在线健康顾问？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '正在连接专家...',
            icon: 'loading',
            duration: 2000
          })
          
          // 这里可以添加实际的专家咨询功能
          setTimeout(() => {
            wx.showToast({
              title: '暂无专家在线',
              icon: 'error'
            })
          }, 2000)
        }
      }
    })
  },
  
  // 分享报告
  onShareAppMessage: function() {
    return {
      title: '我的健康风险分析报告',
      path: '/pages/index/index',
      imageUrl: '/images/share-health.png'
    }
  }
})