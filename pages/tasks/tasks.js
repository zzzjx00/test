// pages/tasks/tasks.js
const app = getApp()

Page({
  data: {
    currentFilter: 'all', // all, pending, completed
    tasks: [
      {
        id: 1,
        title: '完成每日情绪记录',
        description: '记录今天的情绪状态和活动',
        deadline: '今天 23:59',
        completed: false
      },
      {
        id: 2,
        title: '参加线上心理健康讲座',
        description: '主题: 如何保持积极心态',
        deadline: '2023-06-20 10:00',
        completed: false
      },
      {
        id: 3,
        title: '完成心理健康自测',
        description: '老年抑郁量表 (GDS)',
        deadline: '2023-06-15',
        completed: true,
        completedDate: '2023-06-15'
      }
    ],
    filteredTasks: []
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
      return
    }
    
    // 初始化过滤后的任务列表
    this.filterTasks('all')
  },

  // 过滤任务
  filterTasks: function (filter) {
    let filteredTasks = []
    
    switch (filter) {
      case 'all':
        filteredTasks = this.data.tasks
        break
      case 'pending':
        filteredTasks = this.data.tasks.filter(task => !task.completed)
        break
      case 'completed':
        filteredTasks = this.data.tasks.filter(task => task.completed)
        break
    }
    
    this.setData({
      currentFilter: filter,
      filteredTasks: filteredTasks
    })
  },

  // 切换过滤器
  changeFilter: function (e) {
    const filter = e.currentTarget.dataset.filter
    this.filterTasks(filter)
  },

  // 完成任务
  completeTask: function (e) {
    const taskId = e.currentTarget.dataset.id
    const tasks = [...this.data.tasks]
    const taskIndex = tasks.findIndex(task => task.id === taskId)
    
    if (taskIndex !== -1) {
      // 更新任务状态
      tasks[taskIndex].completed = true
      
      // 设置完成日期
      const now = new Date()
      const year = now.getFullYear()
      const month = (now.getMonth() + 1).toString().padStart(2, '0')
      const day = now.getDate().toString().padStart(2, '0')
      tasks[taskIndex].completedDate = `${year}-${month}-${day}`
      
      this.setData({
        tasks: tasks
      })
      
      // 重新过滤任务
      this.filterTasks(this.data.currentFilter)
      
      wx.showToast({
        title: '任务已完成',
        icon: 'success'
      })
    }
  },

  // 查看任务详情
  viewTaskDetail: function (e) {
    const taskId = e.currentTarget.dataset.id
    
    wx.navigateTo({
      url: `/pages/tasks/detail/detail?id=${taskId}`
    })
  }
})