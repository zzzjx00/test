// pages/assessment/questionnaire/questionnaire.js
const app = getApp()
const api = require('../../../utils/api')

Page({
  data: {
    assessmentId: null,
    title: '',
    assessment: null,
    currentQuestionIndex: 0,
    answers: [],
    loading: true,
    submitting: false,
    progress: 0,
    startTime: null,
    questionStartTime: null,
    timeSpent: [],
    showInstructions: true,
    canGoBack: true,
    autoNext: true
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
      return
    }

    const { id, title } = options
    
    if (!id) {
      wx.showToast({
        title: '参数错误',
        icon: 'none'
      })
      wx.navigateBack()
      return
    }

    this.setData({
      assessmentId: parseInt(id),
      title: decodeURIComponent(title || '心理测评')
    })

    // 加载测评详情
    this.loadAssessment()
  },

  // 加载测评详情
  loadAssessment: function() {
    wx.showLoading({
      title: '加载中...',
    })

    api.assessment.getAssessmentDetail(this.data.assessmentId)
      .then(res => {
        console.log('测评详情响应:', res);
        // 云函数返回的数据结构可能与HTTP API不同
        const assessmentData = res.data || res;
        
        // 如果没有测评数据，使用本地模拟数据
        if (!assessmentData || !assessmentData.questions) {
          // 根据测评ID选择不同的模拟数据
          let mockAssessment;
          
          switch(this.data.assessmentId) {
            case 1: // PHQ-9
              mockAssessment = {
                id: 1,
                title: 'PHQ-9 抑郁量表',
                description: '用于评估抑郁症状的严重程度',
                instructions: '在过去的两周内，您有多少次受到以下任何问题的困扰？',
                questions: [
                  {
                    id: 1,
                    text: '做事时提不起劲或没有兴趣',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 2,
                    text: '感到心情低落、沮丧或绝望',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 3,
                    text: '入睡困难、睡不安稳或睡眠过多',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 4,
                    text: '感到疲倦或没有活力',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 5,
                    text: '食欲不振或吃太多',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 6,
                    text: '觉得自己很糟或觉得自己很失败，或让自己或家人失望',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 7,
                    text: '对事物专注有困难，例如阅读报纸或看电视时',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 8,
                    text: '动作或说话速度缓慢到别人已经察觉，或正好相反，烦躁或坐立不安、动来动去的情况更胜于平常',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 9,
                    text: '有不如死掉或用某种方式伤害自己的念头',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  }
                ]
              };
              break;
              
            case 2: // GAD-7
              mockAssessment = {
                id: 2,
                title: 'GAD-7 焦虑量表',
                description: '用于评估焦虑症状的严重程度',
                instructions: '在过去的两周内，您有多少次受到以下任何问题的困扰？',
                questions: [
                  {
                    id: 1,
                    text: '感到紧张、焦虑或心烦意乱',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 2,
                    text: '无法停止或控制担忧',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 3,
                    text: '对各种各样的事情担忧过多',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 4,
                    text: '很难放松下来',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 5,
                    text: '由于不安而无法静坐',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 6,
                    text: '变得容易烦恼或易怒',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  },
                  {
                    id: 7,
                    text: '感到害怕，好像可怕的事情会发生',
                    options: [
                      { text: '完全没有', score: 0 },
                      { text: '有几天', score: 1 },
                      { text: '一半以上时间', score: 2 },
                      { text: '几乎每天', score: 3 }
                    ]
                  }
                ]
              };
              break;
              
            case 3: // PSS-10
              mockAssessment = {
                id: 3,
                title: 'PSS-10 压力感知量表',
                description: '用于评估个体感知到的压力水平',
                instructions: '以下问题是关于您在过去一个月的感受和想法。请指出在过去一个月中，您有多频繁地有以下感受。',
                questions: [
                  {
                    id: 1,
                    text: '您有多经常因为发生了意外而感到心烦意乱？',
                    options: [
                      { text: '从不', score: 0 },
                      { text: '几乎不', score: 1 },
                      { text: '有时', score: 2 },
                      { text: '相当频繁', score: 3 },
                      { text: '非常频繁', score: 4 }
                    ]
                  },
                  {
                    id: 2,
                    text: '您有多经常感到无法控制生活中的重要事情？',
                    options: [
                      { text: '从不', score: 0 },
                      { text: '几乎不', score: 1 },
                      { text: '有时', score: 2 },
                      { text: '相当频繁', score: 3 },
                      { text: '非常频繁', score: 4 }
                    ]
                  },
                  {
                    id: 3,
                    text: '您有多经常感到紧张和压力？',
                    options: [
                      { text: '从不', score: 0 },
                      { text: '几乎不', score: 1 },
                      { text: '有时', score: 2 },
                      { text: '相当频繁', score: 3 },
                      { text: '非常频繁', score: 4 }
                    ]
                  },
                  {
                    id: 4,
                    text: '您有多经常成功地处理生活中令人烦恼的事情？',
                    options: [
                      { text: '从不', score: 4 },
                      { text: '几乎不', score: 3 },
                      { text: '有时', score: 2 },
                      { text: '相当频繁', score: 1 },
                      { text: '非常频繁', score: 0 }
                    ]
                  },
                  {
                    id: 5,
                    text: '您有多经常感到自己能有效地应对生活中的重要变化？',
                    options: [
                      { text: '从不', score: 4 },
                      { text: '几乎不', score: 3 },
                      { text: '有时', score: 2 },
                      { text: '相当频繁', score: 1 },
                      { text: '非常频繁', score: 0 }
                    ]
                  },
                  {
                    id: 6,
                    text: '您有多经常对自己处理个人问题的能力感到自信？',
                    options: [
                      { text: '从不', score: 4 },
                      { text: '几乎不', score: 3 },
                      { text: '有时', score: 2 },
                      { text: '相当频繁', score: 1 },
                      { text: '非常频繁', score: 0 }
                    ]
                  },
                  {
                    id: 7,
                    text: '您有多经常感到事情在朝着对您有利的方向发展？',
                    options: [
                      { text: '从不', score: 4 },
                      { text: '几乎不', score: 3 },
                      { text: '有时', score: 2 },
                      { text: '相当频繁', score: 1 },
                      { text: '非常频繁', score: 0 }
                    ]
                  },
                  {
                    id: 8,
                    text: '您有多经常发现自己无法应付所有必须做的事情？',
                    options: [
                      { text: '从不', score: 0 },
                      { text: '几乎不', score: 1 },
                      { text: '有时', score: 2 },
                      { text: '相当频繁', score: 3 },
                      { text: '非常频繁', score: 4 }
                    ]
                  },
                  {
                    id: 9,
                    text: '您有多经常能够控制生活中的烦恼？',
                    options: [
                      { text: '从不', score: 4 },
                      { text: '几乎不', score: 3 },
                      { text: '有时', score: 2 },
                      { text: '相当频繁', score: 1 },
                      { text: '非常频繁', score: 0 }
                    ]
                  },
                  {
                    id: 10,
                    text: '您有多经常感到自己掌控了局面？',
                    options: [
                      { text: '从不', score: 4 },
                      { text: '几乎不', score: 3 },
                      { text: '有时', score: 2 },
                      { text: '相当频繁', score: 1 },
                      { text: '非常频繁', score: 0 }
                    ]
                  }
                ]
              };
              break;
              
            case 4: // WHOQOL-BREF
              mockAssessment = {
                id: 4,
                title: 'WHOQOL-BREF 生活质量量表',
                description: '评估个体的生活质量和健康状况',
                instructions: '这些问题是关于您在过去两周内的生活质量、健康状况或其他方面的感受。请选择最适合您的答案。',
                questions: [
                  {
                    id: 1,
                    text: '您如何评价您的生活质量？',
                    options: [
                      { text: '非常差', score: 1 },
                      { text: '差', score: 2 },
                      { text: '一般', score: 3 },
                      { text: '好', score: 4 },
                      { text: '非常好', score: 5 }
                    ]
                  },
                  {
                    id: 2,
                    text: '您对自己的健康状况满意吗？',
                    options: [
                      { text: '非常不满意', score: 1 },
                      { text: '不满意', score: 2 },
                      { text: '一般', score: 3 },
                      { text: '满意', score: 4 },
                      { text: '非常满意', score: 5 }
                    ]
                  },
                  {
                    id: 3,
                    text: '您认为身体疼痛在多大程度上妨碍您做需要做的事情？',
                    options: [
                      { text: '一点也不', score: 5 },
                      { text: '有一点', score: 4 },
                      { text: '中等程度', score: 3 },
                      { text: '很大程度', score: 2 },
                      { text: '极其严重', score: 1 }
                    ]
                  },
                  {
                    id: 4,
                    text: '您在日常生活中需要多少医疗照顾？',
                    options: [
                      { text: '一点也不', score: 5 },
                      { text: '有一点', score: 4 },
                      { text: '中等程度', score: 3 },
                      { text: '很大程度', score: 2 },
                      { text: '极其严重', score: 1 }
                    ]
                  },
                  {
                    id: 5,
                    text: '您享受生活吗？',
                    options: [
                      { text: '一点也不', score: 1 },
                      { text: '有一点', score: 2 },
                      { text: '中等程度', score: 3 },
                      { text: '很大程度', score: 4 },
                      { text: '极其严重', score: 5 }
                    ]
                  }
                  // 注：WHOQOL-BREF实际有26个问题，这里为简化只列出5个
                ]
              };
              break;
              
            default:
              mockAssessment = {
                id: this.data.assessmentId,
                title: this.data.title,
                description: '心理健康评估',
                instructions: '请根据您的实际情况回答以下问题',
                questions: [
                  {
                    id: 1,
                    text: '您的心情如何？',
                    options: [
                      { text: '非常糟糕', score: 1 },
                      { text: '不太好', score: 2 },
                      { text: '一般', score: 3 },
                      { text: '还不错', score: 4 },
                      { text: '非常好', score: 5 }
                    ]
                  },
                  {
                    id: 2,
                    text: '您的睡眠质量如何？',
                    options: [
                      { text: '非常差', score: 1 },
                      { text: '较差', score: 2 },
                      { text: '一般', score: 3 },
                      { text: '良好', score: 4 },
                      { text: '非常好', score: 5 }
                    ]
                  },
                  {
                    id: 3,
                    text: '您的压力水平如何？',
                    options: [
                      { text: '极度压力', score: 1 },
                      { text: '较大压力', score: 2 },
                      { text: '中等压力', score: 3 },
                      { text: '轻微压力', score: 4 },
                      { text: '无压力', score: 5 }
                    ]
                  }
                ]
              };
          }
          
          // 初始化答案数组和时间记录
          const answers = new Array(mockAssessment.questions.length).fill(null);
          const timeSpent = new Array(mockAssessment.questions.length).fill(0);
          
          this.setData({
            assessment: mockAssessment,
            answers: answers,
            timeSpent: timeSpent,
            loading: false,
            startTime: Date.now(),
            questionStartTime: Date.now()
          });
          
          wx.showToast({
            title: '使用离线数据',
            icon: 'none'
          });
        } else {
          // 初始化答案数组和时间记录
          const answers = new Array(assessmentData.questions.length).fill(null);
          const timeSpent = new Array(assessmentData.questions.length).fill(0);
          
          this.setData({
            assessment: assessmentData,
            answers: answers,
            timeSpent: timeSpent,
            loading: false,
            startTime: Date.now(),
            questionStartTime: Date.now()
          });
        }
      })
      .catch(err => {
        console.error('获取测评详情错误:', err);
        
        // 使用本地模拟数据
        // 根据测评ID选择不同的模拟数据
        let mockAssessment;
        
        switch(this.data.assessmentId) {
          case 1: // PHQ-9
            mockAssessment = {
              id: 1,
              title: 'PHQ-9 抑郁量表',
              description: '用于评估抑郁症状的严重程度',
              instructions: '在过去的两周内，您有多少次受到以下任何问题的困扰？',
              questions: [
                {
                  id: 1,
                  text: '做事时提不起劲或没有兴趣',
                  options: [
                    { text: '完全没有', score: 0 },
                    { text: '有几天', score: 1 },
                    { text: '一半以上时间', score: 2 },
                    { text: '几乎每天', score: 3 }
                  ]
                },
                {
                  id: 2,
                  text: '感到心情低落、沮丧或绝望',
                  options: [
                    { text: '完全没有', score: 0 },
                    { text: '有几天', score: 1 },
                    { text: '一半以上时间', score: 2 },
                    { text: '几乎每天', score: 3 }
                  ]
                },
                // 简化版本，实际PHQ-9有9个问题
                {
                  id: 3,
                  text: '入睡困难、睡不安稳或睡眠过多',
                  options: [
                    { text: '完全没有', score: 0 },
                    { text: '有几天', score: 1 },
                    { text: '一半以上时间', score: 2 },
                    { text: '几乎每天', score: 3 }
                  ]
                }
              ]
            };
            break;
            
          default:
            mockAssessment = {
              id: this.data.assessmentId,
              title: this.data.title,
              description: '心理健康评估',
              instructions: '请根据您的实际情况回答以下问题',
              questions: [
                {
                  id: 1,
                  text: '您的心情如何？',
                  options: [
                    { text: '非常糟糕', score: 1 },
                    { text: '不太好', score: 2 },
                    { text: '一般', score: 3 },
                    { text: '还不错', score: 4 },
                    { text: '非常好', score: 5 }
                  ]
                },
                {
                  id: 2,
                  text: '您的睡眠质量如何？',
                  options: [
                    { text: '非常差', score: 1 },
                    { text: '较差', score: 2 },
                    { text: '一般', score: 3 },
                    { text: '良好', score: 4 },
                    { text: '非常好', score: 5 }
                  ]
                },
                {
                  id: 3,
                  text: '您的压力水平如何？',
                  options: [
                    { text: '极度压力', score: 1 },
                    { text: '较大压力', score: 2 },
                    { text: '中等压力', score: 3 },
                    { text: '轻微压力', score: 4 },
                    { text: '无压力', score: 5 }
                  ]
                }
              ]
            };
        }
        
        // 初始化答案数组和时间记录
        const answers = new Array(mockAssessment.questions.length).fill(null);
        const timeSpent = new Array(mockAssessment.questions.length).fill(0);
        
        this.setData({
          assessment: mockAssessment,
          answers: answers,
          timeSpent: timeSpent,
          loading: false,
          startTime: Date.now(),
          questionStartTime: Date.now()
        });
        
        wx.showToast({
          title: '使用离线数据',
          icon: 'none'
        });
      })
      .finally(() => {
        wx.hideLoading();
      });
  },

  // 开始答题（隐藏说明）
  startQuestionnaire: function() {
    this.setData({
      showInstructions: false,
      questionStartTime: Date.now()
    })
  },

  // 选择答案
  selectAnswer: function(e) {
    const { value, score } = e.currentTarget.dataset
    const { currentQuestionIndex, answers, assessment, timeSpent, questionStartTime, autoNext } = this.data
    
    // 记录答题时间
    const currentTime = Date.now()
    const questionTime = Math.round((currentTime - questionStartTime) / 1000)
    const newTimeSpent = [...timeSpent]
    newTimeSpent[currentQuestionIndex] = questionTime
    
    // 更新答案
    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = {
      questionId: currentQuestionIndex + 1,
      optionIndex: parseInt(value),
      score: parseInt(score || value),
      timeSpent: questionTime
    }
    
    // 计算进度
    const answeredCount = newAnswers.filter(answer => answer !== null).length
    const progress = Math.round((answeredCount / assessment.questions.length) * 100)
    
    this.setData({
      answers: newAnswers,
      timeSpent: newTimeSpent,
      progress: progress,
      questionStartTime: currentTime
    })
    
    // 触觉反馈
    wx.vibrateShort({
      type: 'light'
    })
    
    // 自动进入下一题（如果开启了自动下一题功能）
    if (autoNext && currentQuestionIndex < assessment.questions.length - 1) {
      setTimeout(() => {
        this.nextQuestion()
      }, 500)
    }
  },

  // 上一题
  prevQuestion: function() {
    if (this.data.currentQuestionIndex > 0) {
      this.setData({
        currentQuestionIndex: this.data.currentQuestionIndex - 1,
        questionStartTime: Date.now()
      })
    }
  },

  // 下一题
  nextQuestion: function() {
    const { currentQuestionIndex, answers, assessment, showInstructions } = this.data
    
    // 如果正在显示说明，隐藏说明开始答题
    if (showInstructions) {
      this.startQuestionnaire()
      return
    }
    
    // 检查当前问题是否已回答
    if (answers[currentQuestionIndex] === null) {
      wx.showToast({
        title: '请先回答当前问题',
        icon: 'none'
      })
      return
    }
    
    // 如果还有下一题，前进到下一题
    if (currentQuestionIndex < assessment.questions.length - 1) {
      this.setData({
        currentQuestionIndex: currentQuestionIndex + 1,
        questionStartTime: Date.now()
      })
    } 
    // 如果是最后一题，提交测评
    else {
      this.submitAssessment()
    }
  },

  // 跳转到指定题目
  goToQuestion: function(e) {
    const questionIndex = e.currentTarget.dataset.index
    this.setData({
      currentQuestionIndex: questionIndex,
      questionStartTime: Date.now()
    })
  },

  // 切换自动下一题
  toggleAutoNext: function() {
    this.setData({
      autoNext: !this.data.autoNext
    })
  },

  // 显示答题进度
  showProgress: function() {
    const { answers, assessment } = this.data
    const answeredCount = answers.filter(answer => answer !== null).length
    const totalCount = assessment.questions.length
    
    wx.showModal({
      title: '答题进度',
      content: `已完成 ${answeredCount}/${totalCount} 题`,
      showCancel: false,
      confirmText: '知道了'
    })
  },

  // 提交测评
  submitAssessment: function() {
    const { assessmentId, answers, startTime, timeSpent } = this.data
    
    // 检查是否所有问题都已回答
    if (answers.includes(null)) {
      wx.showModal({
        title: '提示',
        content: '还有题目未完成，是否继续提交？',
        success: (res) => {
          if (res.confirm) {
            this.doSubmit()
          }
        }
      })
      return
    }
    
    this.doSubmit()
  },

  // 执行提交
  doSubmit: function() {
    const { assessmentId, answers, startTime, assessment } = this.data
    
    this.setData({ submitting: true })
    
    wx.showLoading({
      title: '提交中...',
    })
    
    // 计算总用时
    const totalTime = Math.round((Date.now() - startTime) / 1000)
    
    // 假设用户ID存储在全局数据中
    const userId = app.globalData.userId || 'user123'
    
    const submitData = {
      assessmentId: assessmentId,
      userId: userId,
      answers: answers.filter(answer => answer !== null),
      totalTime: totalTime,
      completedAt: new Date().toISOString()
    }
    
    // 计算总分
    let totalScore = 0;
    answers.forEach(answer => {
      if (answer && typeof answer.score === 'number') {
        totalScore += answer.score;
      }
    });
    
    // 根据测评类型和总分确定结果
    let result = '';
    
    if (assessmentId === 1) { // PHQ-9
      if (totalScore >= 0 && totalScore <= 4) {
        result = '无抑郁症状';
      } else if (totalScore >= 5 && totalScore <= 9) {
        result = '轻度抑郁';
      } else if (totalScore >= 10 && totalScore <= 14) {
        result = '中度抑郁';
      } else if (totalScore >= 15 && totalScore <= 19) {
        result = '中重度抑郁';
      } else if (totalScore >= 20) {
        result = '重度抑郁';
      }
    } else if (assessmentId === 2) { // GAD-7
      if (totalScore >= 0 && totalScore <= 4) {
        result = '无焦虑症状';
      } else if (totalScore >= 5 && totalScore <= 9) {
        result = '轻度焦虑';
      } else if (totalScore >= 10 && totalScore <= 14) {
        result = '中度焦虑';
      } else if (totalScore >= 15) {
        result = '重度焦虑';
      }
    } else if (assessmentId === 3) { // PSS-10
      if (totalScore >= 0 && totalScore <= 13) {
        result = '压力水平低';
      } else if (totalScore >= 14 && totalScore <= 26) {
        result = '压力水平中等';
      } else if (totalScore >= 27) {
        result = '压力水平高';
      }
    } else if (assessmentId === 4) { // WHOQOL-BREF
      if (totalScore <= assessment.questions.length * 2) {
        result = '生活质量较差';
      } else if (totalScore <= assessment.questions.length * 3.5) {
        result = '生活质量一般';
      } else {
        result = '生活质量良好';
      }
    } else {
      result = '测评完成';
    }
    
    // 添加结果和总分到提交数据
    submitData.result = result;
    submitData.score = totalScore;
    
    api.assessment.submitResult(submitData)
      .then(res => {
        // 云函数返回的数据结构可能与HTTP API不同
        const resultData = res.data || res;
        const resultId = resultData.id || Date.now(); // 如果没有ID，使用时间戳作为ID
        
        // 保存结果到本地存储，以便在结果页面显示
        wx.setStorageSync(`assessment_result_${resultId}`, {
          id: resultId,
          assessmentId: assessmentId,
          title: assessment.title,
          result: result,
          score: totalScore,
          maxScore: assessment.questions.reduce((max, q) => {
            const maxOptionScore = Math.max(...q.options.map(o => o.score));
            return max + maxOptionScore;
          }, 0),
          completedAt: new Date().toISOString(),
          answers: submitData.answers
        });
        
        // 跳转到结果页面
        wx.redirectTo({
          url: `/pages/assessment/result/result?id=${resultId}`
        });
      })
      .catch(err => {
        console.error('提交测评错误:', err);
        
        // 即使网络请求失败，也生成本地结果
        const resultId = Date.now(); // 使用时间戳作为ID
        
        // 保存结果到本地存储
        wx.setStorageSync(`assessment_result_${resultId}`, {
          id: resultId,
          assessmentId: assessmentId,
          title: assessment.title,
          result: result,
          score: totalScore,
          maxScore: assessment.questions.reduce((max, q) => {
            const maxOptionScore = Math.max(...q.options.map(o => o.score));
            return max + maxOptionScore;
          }, 0),
          completedAt: new Date().toISOString(),
          answers: submitData.answers
        });
        
        wx.showToast({
          title: '已保存本地结果',
          icon: 'none'
        });
        
        // 跳转到结果页面
        wx.redirectTo({
          url: `/pages/assessment/result/result?id=${resultId}`
        });
      })
      .finally(() => {
        wx.hideLoading();
        this.setData({ submitting: false });
      });
  },

  // 保存草稿
  saveDraft: function() {
    const { assessmentId, answers, currentQuestionIndex } = this.data
    const userId = app.globalData.userId || 'user123'
    
    const draftData = {
      assessmentId: assessmentId,
      userId: userId,
      answers: answers,
      currentQuestionIndex: currentQuestionIndex,
      savedAt: new Date().toISOString()
    }
    
    // 保存到本地存储
    wx.setStorageSync(`draft_${assessmentId}_${userId}`, draftData)
    
    wx.showToast({
      title: '草稿已保存',
      icon: 'success'
    })
  },

  // 加载草稿
  loadDraft: function() {
    const { assessmentId } = this.data
    const userId = app.globalData.userId || 'user123'
    
    try {
      const draftData = wx.getStorageSync(`draft_${assessmentId}_${userId}`)
      if (draftData) {
        wx.showModal({
          title: '发现草稿',
          content: '检测到未完成的测评，是否继续？',
          success: (res) => {
            if (res.confirm) {
              this.setData({
                answers: draftData.answers,
                currentQuestionIndex: draftData.currentQuestionIndex,
                showInstructions: false
              })
              
              // 重新计算进度
              const answeredCount = draftData.answers.filter(answer => answer !== null).length
              const progress = Math.round((answeredCount / this.data.assessment.questions.length) * 100)
              this.setData({ progress: progress })
            }
          }
        })
      }
    } catch (err) {
      console.error('加载草稿失败:', err)
    }
  },

  // 页面显示时检查草稿
  onShow: function() {
    if (this.data.assessment && !this.data.showInstructions) {
      this.loadDraft()
    }
  },

  // 页面隐藏时自动保存草稿
  onHide: function() {
    if (this.data.answers.some(answer => answer !== null)) {
      this.saveDraft()
    }
  },

  // 分享功能
  onShareAppMessage: function() {
    return {
      title: `${this.data.title} - 心理健康测评`,
      path: `/pages/assessment/questionnaire/questionnaire?id=${this.data.assessmentId}&title=${encodeURIComponent(this.data.title)}`,
      imageUrl: '/images/share-assessment.png'
    }
  }
})