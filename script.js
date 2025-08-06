// DOM 元素
const navToggle = document.getElementById('navToggle');
const sideNav = document.getElementById('sideNav');
const navItems = document.querySelectorAll('.nav-item');
const actionCards = document.querySelectorAll('.action-card');
const pages = document.querySelectorAll('.page');
const loginBtn = document.getElementById('loginBtn');
const wechatLoginBtn = document.getElementById('wechatLoginBtn');
const getCodeBtn = document.getElementById('getCodeBtn');
const sendMessageBtn = document.getElementById('sendMessageBtn');
const messageInput = document.getElementById('messageInput');
const chatMessages = document.getElementById('chatMessages');
const currentDateEl = document.getElementById('currentDate');
const uploadBtn = document.getElementById('uploadBtn');
const fileUpload = document.getElementById('fileUpload');
const uploadArea = document.getElementById('uploadArea');
const logoutBtn = document.getElementById('logoutBtn');

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 显示登录页面
    showPage('login-page');
    
    // 设置当前日期
    if (currentDateEl) {
        const now = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
        currentDateEl.textContent = now.toLocaleDateString('zh-CN', options);
    }
    
    // 初始化事件监听器
    initEventListeners();
});

// 初始化事件监听器
function initEventListeners() {
    // 导航菜单切换
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            sideNav.classList.toggle('active');
        });
    }
    
    // 导航项点击
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // 移除所有导航项的活动状态
            navItems.forEach(navItem => navItem.classList.remove('active'));
            
            // 添加当前项的活动状态
            item.classList.add('active');
            
            // 显示对应页面
            const pageId = item.getAttribute('data-page') + '-page';
            showPage(pageId);
            
            // 在移动设备上关闭侧边导航
            if (window.innerWidth <= 768) {
                sideNav.classList.remove('active');
            }
        });
    });
    
    // 快速操作卡片点击
    actionCards.forEach(card => {
        card.addEventListener('click', () => {
            const pageId = card.getAttribute('data-page') + '-page';
            showPage(pageId);
            
            // 更新导航项的活动状态
            navItems.forEach(item => {
                if (item.getAttribute('data-page') === card.getAttribute('data-page')) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        });
    });
    
    // 登录按钮点击
    if (loginBtn) {
        loginBtn.addEventListener('click', handleLogin);
    }
    
    // 微信登录按钮点击
    if (wechatLoginBtn) {
        wechatLoginBtn.addEventListener('click', handleWechatLogin);
    }
    
    // 获取验证码按钮点击
    if (getCodeBtn) {
        getCodeBtn.addEventListener('click', handleGetVerificationCode);
    }
    
    // 发送消息按钮点击
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', handleSendMessage);
    }
    
    // 消息输入框回车发送
    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSendMessage();
            }
        });
    }
    
    // 上传按钮点击
    if (uploadBtn && fileUpload) {
        uploadBtn.addEventListener('click', () => {
            fileUpload.click();
        });
    }
    
    // 文件上传区域点击
    if (uploadArea && fileUpload) {
        uploadArea.addEventListener('click', () => {
            fileUpload.click();
        });
    }
    
    // 文件选择变化
    if (fileUpload) {
        fileUpload.addEventListener('change', handleFileUpload);
    }
    
    // 上传区域拖放功能
    if (uploadArea) {
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#667eea';
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.borderColor = '#ddd';
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#ddd';
            
            if (e.dataTransfer.files.length > 0) {
                handleFileUpload({ target: { files: e.dataTransfer.files } });
            }
        });
    }
    
    // 退出登录按钮点击
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // 播放语音按钮点击
    document.querySelectorAll('.btn-play-voice').forEach(btn => {
        btn.addEventListener('click', handlePlayVoice);
    });
    
    // 开始测评按钮点击
    document.querySelectorAll('.btn-start-assessment').forEach(btn => {
        btn.addEventListener('click', handleStartAssessment);
    });
    
    // 查看详情按钮点击
    document.querySelectorAll('.btn-view-detail').forEach(btn => {
        btn.addEventListener('click', handleViewDetail);
    });
    
    // 完成任务按钮点击
    document.querySelectorAll('.btn-complete-task').forEach(btn => {
        btn.addEventListener('click', handleCompleteTask);
    });
    
    // 保存个人资料按钮点击
    const saveProfileBtn = document.querySelector('.btn-save-profile');
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', handleSaveProfile);
    }
    
    // 任务过滤按钮点击
    document.querySelectorAll('.tasks-filter .filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // 移除所有过滤按钮的活动状态
            document.querySelectorAll('.tasks-filter .filter-btn').forEach(filterBtn => {
                filterBtn.classList.remove('active');
            });
            
            // 添加当前按钮的活动状态
            btn.classList.add('active');
            
            // 过滤任务
            const filter = btn.getAttribute('data-filter');
            filterTasks(filter);
        });
    });
    
    // 消息过滤按钮点击
    document.querySelectorAll('.messages-filter .filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // 移除所有过滤按钮的活动状态
            document.querySelectorAll('.messages-filter .filter-btn').forEach(filterBtn => {
                filterBtn.classList.remove('active');
            });
            
            // 添加当前按钮的活动状态
            btn.classList.add('active');
            
            // 过滤消息
            const filter = btn.getAttribute('data-filter');
            filterMessages(filter);
        });
    });
}

// 显示指定页面
function showPage(pageId) {
    pages.forEach(page => {
        if (page.id === pageId) {
            page.classList.remove('hidden');
        } else {
            page.classList.add('hidden');
        }
    });
}

// 处理登录
function handleLogin() {
    const phone = document.getElementById('phone').value;
    const verificationCode = document.getElementById('verificationCode').value;
    
    if (!phone) {
        alert('请输入手机号码');
        return;
    }
    
    if (!verificationCode) {
        alert('请输入验证码');
        return;
    }
    
    // 模拟登录成功
    loginSuccess({
        name: '张三',
        phone: phone,
        avatar: 'https://via.placeholder.com/80'
    });
}

// 处理微信登录
function handleWechatLogin() {
    // 模拟微信登录
    alert('微信登录功能正在开发中...');
    
    // 模拟登录成功
    loginSuccess({
        name: '微信用户',
        phone: '未绑定',
        avatar: 'https://via.placeholder.com/80'
    });
}

// 登录成功处理
function loginSuccess(user) {
    // 更新用户信息
    document.querySelector('.username').textContent = user.name;
    document.getElementById('userName').textContent = user.name;
    document.getElementById('profileName').textContent = user.name;
    
    // 显示首页
    showPage('home-page');
}

// 处理获取验证码
function handleGetVerificationCode() {
    const phone = document.getElementById('phone').value;
    
    if (!phone) {
        alert('请输入手机号码');
        return;
    }
    
    // 模拟发送验证码
    alert(`验证码已发送至 ${phone}`);
    
    // 倒计时
    let countdown = 60;
    getCodeBtn.disabled = true;
    getCodeBtn.textContent = `${countdown}秒后重新获取`;
    
    const timer = setInterval(() => {
        countdown--;
        getCodeBtn.textContent = `${countdown}秒后重新获取`;
        
        if (countdown <= 0) {
            clearInterval(timer);
            getCodeBtn.disabled = false;
            getCodeBtn.textContent = '获取验证码';
        }
    }, 1000);
}

// 处理发送消息
function handleSendMessage() {
    const message = messageInput.value.trim();
    
    if (!message) {
        return;
    }
    
    // 添加用户消息
    addMessage('user', message);
    
    // 清空输入框
    messageInput.value = '';
    
    // 模拟AI回复
    setTimeout(() => {
        const aiResponses = [
            '您好！很高兴能和您聊天。',
            '这是个好问题，让我来回答您。',
            '感谢您的分享，继续说下去吧。',
            '我理解您的感受，请告诉我更多。',
            '您的健康对我们很重要，请保持良好的生活习惯。'
        ];
        
        const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
        addMessage('ai', randomResponse);
    }, 1000);
}

// 添加消息到聊天区域
function addMessage(type, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    
    const avatarImg = document.createElement('img');
    avatarImg.src = type === 'user' ? 'https://via.placeholder.com/40' : 'https://via.placeholder.com/40';
    avatarImg.alt = type === 'user' ? '用户头像' : 'AI头像';
    
    avatarDiv.appendChild(avatarImg);
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';
    
    const contentP = document.createElement('p');
    contentP.textContent = content;
    
    bubbleDiv.appendChild(contentP);
    
    // 为AI消息添加语音播放按钮
    if (type === 'ai') {
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'message-actions';
        
        const playButton = document.createElement('button');
        playButton.className = 'btn-play-voice';
        playButton.innerHTML = '<span class="icon">🔊</span> 播放语音';
        playButton.addEventListener('click', handlePlayVoice);
        
        actionsDiv.appendChild(playButton);
        bubbleDiv.appendChild(actionsDiv);
    }
    
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(bubbleDiv);
    
    chatMessages.appendChild(messageDiv);
    
    // 滚动到底部
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 处理播放语音
function handlePlayVoice(e) {
    // 模拟语音播放
    alert('正在播放语音...');
}

// 处理文件上传
function handleFileUpload(e) {
    const files = e.target.files;
    
    if (files.length === 0) {
        return;
    }
    
    const file = files[0];
    
    // 检查文件类型
    const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
    if (!validTypes.includes(file.type)) {
        alert('请上传PDF、JPG或PNG格式的文件');
        return;
    }
    
    // 模拟上传
    alert(`文件 "${file.name}" 上传成功，正在分析...`);
    
    // 模拟分析结果
    setTimeout(() => {
        alert('分析完成，您的健康状况良好，无明显风险。');
    }, 2000);
}

// 处理开始测评
function handleStartAssessment(e) {
    const assessmentTitle = e.target.parentElement.querySelector('h4').textContent;
    alert(`开始测评: ${assessmentTitle}`);
    // 这里可以跳转到具体的测评页面
}

// 处理查看详情
function handleViewDetail(e) {
    alert('查看详情功能正在开发中...');
}

// 处理完成任务
function handleCompleteTask(e) {
    const taskItem = e.target.parentElement;
    const taskTitle = taskItem.querySelector('h4').textContent;
    
    alert(`任务 "${taskTitle}" 已完成`);
    
    // 更新任务状态
    taskItem.querySelector('.task-status').classList.add('completed');
    e.target.textContent = '查看';
    e.target.classList.remove('btn-complete-task');
    e.target.classList.add('btn-view-detail');
    
    // 更改事件监听器
    e.target.removeEventListener('click', handleCompleteTask);
    e.target.addEventListener('click', handleViewDetail);
}

// 处理保存个人资料
function handleSaveProfile() {
    // 获取表单数据
    const fullName = document.getElementById('profileFullName').value;
    const gender = document.getElementById('profileGender').value;
    const age = document.getElementById('profileAge').value;
    const phone = document.getElementById('profilePhone').value;
    const emergencyContact = document.getElementById('profileEmergencyContact').value;
    const emergencyPhone = document.getElementById('profileEmergencyPhone').value;
    const community = document.getElementById('profileCommunity').value;
    const address = document.getElementById('profileAddress').value;
    
    // 验证数据
    if (!fullName || !gender || !age || !phone) {
        alert('请填写必要的个人信息');
        return;
    }
    
    // 模拟保存
    alert('个人资料保存成功');
    
    // 更新显示的用户名
    document.querySelector('.username').textContent = fullName;
    document.getElementById('userName').textContent = fullName;
    document.getElementById('profileName').textContent = fullName;
}

// 处理退出登录
function handleLogout() {
    if (confirm('确定要退出登录吗？')) {
        // 清除用户信息
        document.querySelector('.username').textContent = '未登录';
        
        // 返回登录页面
        showPage('login-page');
    }
}

// 过滤任务
function filterTasks(filter) {
    const tasks = document.querySelectorAll('.task-item');
    
    tasks.forEach(task => {
        if (filter === 'all') {
            task.style.display = 'flex';
        } else if (filter === 'pending' && !task.querySelector('.task-status').classList.contains('completed')) {
            task.style.display = 'flex';
        } else if (filter === 'completed' && task.querySelector('.task-status').classList.contains('completed')) {
            task.style.display = 'flex';
        } else {
            task.style.display = 'none';
        }
    });
}

// 过滤消息
function filterMessages(filter) {
    const messages = document.querySelectorAll('.messages-list .message-item');
    
    messages.forEach(message => {
        if (filter === 'all') {
            message.style.display = 'flex';
        } else if (message.classList.contains(filter)) {
            message.style.display = 'flex';
        } else {
            message.style.display = 'none';
        }
    });
}

// 模拟AI语音交互
document.querySelector('.btn-voice-input').addEventListener('click', () => {
    alert('语音输入功能正在开发中...');
    
    // 模拟语音输入
    setTimeout(() => {
        messageInput.value = '今天天气怎么样？';
    }, 1000);
});
