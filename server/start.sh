#!/bin/bash

echo "正在启动AI聊天后端服务..."
echo

# 检查是否安装了Node.js
if ! command -v node &> /dev/null; then
  echo "错误: 未找到Node.js，请先安装Node.js"
  echo "您可以从 https://nodejs.org/ 下载并安装"
  exit 1
fi

# 检查是否安装了依赖
if [ ! -d "node_modules" ]; then
  echo "正在安装依赖..."
  npm install
  if [ $? -ne 0 ]; then
    echo "错误: 安装依赖失败"
    exit 1
  fi
fi

# 启动服务器
echo "启动服务器..."
echo "按Ctrl+C可以停止服务器"
echo
npm run dev