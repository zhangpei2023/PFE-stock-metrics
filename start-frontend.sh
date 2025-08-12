#!/bin/bash

echo "🚀 启动辉瑞公司(PFE)股价监控前端应用..."

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到Node.js，请先安装Node.js"
    echo "📥 下载地址: https://nodejs.org/"
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ 错误: 未找到npm"
    exit 1
fi

echo "✅ Node.js版本: $(node --version)"
echo "✅ npm版本: $(npm --version)"

# 检查package.json是否存在
if [ ! -f "package.json" ]; then
    echo "❌ 错误: 未找到package.json文件"
    exit 1
fi

# 检查node_modules是否存在，如果不存在则安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖包..."
    npm install
    
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败"
        exit 1
    fi
    
    echo "✅ 依赖安装完成"
else
    echo "✅ 依赖已存在"
fi

# 检查后端API是否运行
echo "🔍 检查后端API服务..."
if curl -s http://localhost:8000/health > /dev/null; then
    echo "✅ 后端API服务运行正常"
else
    echo "⚠️  警告: 后端API服务未运行"
    echo "📝 请先启动后端服务: python3 run.py"
    echo "🔗 后端服务地址: http://localhost:8000"
    echo ""
    echo "是否继续启动前端? (y/n)"
    read -r response
    if [[ ! "$response" =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo ""
echo "🌐 启动React开发服务器..."
echo "📱 前端地址: http://localhost:3000"
echo "🔗 后端API: http://localhost:8000"
echo ""
echo "按 Ctrl+C 停止服务"
echo ""

# 启动React开发服务器
npm start
