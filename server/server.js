// 导入必要的模块
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path');

// 导入路由
const aiRoutes = require('./routes/ai');
const assessmentRoutes = require('./routes/assessment');

// 加载环境变量
dotenv.config();

// 创建Express应用
const app = express();

// 设置中间件
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// 设置静态文件目录
app.use(express.static(path.join(__dirname, 'public')));

// 设置路由
app.use('/api/ai', aiRoutes);
app.use('/api/assessment', assessmentRoutes);

// 根路由
app.get('/', (req, res) => {
  res.json({ message: '欢迎使用AI聊天后端API' });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: '服务器内部错误',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// 设置端口并启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});