// pages/basicInfo/basicInfo.js
const app = getApp()

Page({
  data: {
    userInfo: {
      nickName: '张三',
      avatarUrl: '/images/avatar.png',
      gender: '男',
      age: 65,
      phone: '138****1234',
      emergencyContact: '李四',
      emergencyPhone: '139****5678',
      community: '阳光社区',
      address: '阳光社区1号楼2单元303室'
    },
    isEditing: false
  },

  onLoad: function (options) {
    // 检查登录状态
    if (!app.globalData.isLoggedIn) {
      wx.redirectTo({
        url: '/pages/login/login'
      })
      return
    }
    
    // 如果有全局用户信息，则更新
    if (app.globalData.userInfo) {
      this.setData({
        'userInfo.nickName': app.globalData.userInfo.nickName,
        'userInfo.avatarUrl': app.globalData.userInfo.avatarUrl
      })
    }
    
    // 如果有全局社区信息，则更新
    if (app.globalData.community) {
      this.setData({
        'userInfo.community': app.globalData.community
      })
    }
  },

  // 切换编辑模式
  toggleEditMode: function () {
    this.setData({
      isEditing: !this.data.isEditing
    })
  },

  // 保存个人信息
  saveUserInfo: function (e) {
    const formData = e.detail.value
    
    // 验证数据
    if (!formData.nickName || !formData.age || !formData.phone) {
      wx.showToast({
        title: '请填写必要的个人信息',
        icon: 'none'
      })
      return
    }
    
    // 更新用户信息
    this.setData({
      userInfo: {
        ...this.data.userInfo,
        nickName: formData.nickName,
        gender: formData.gender,
        age: formData.age,
        phone: formData.phone,
        emergencyContact: formData.emergencyContact,
        emergencyPhone: formData.emergencyPhone,
        community: formData.community,
        address: formData.address
      },
      isEditing: false
    })
    
    // 更新全局用户信息
    app.globalData.userInfo = {
      ...app.globalData.userInfo,
      nickName: formData.nickName
    }
    
    wx.showToast({
      title: '保存成功',
      icon: 'success'
    })
  }
})