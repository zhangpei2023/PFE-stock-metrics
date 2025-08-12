#!/bin/bash

echo "🚀 启动辉瑞公司(PFE)股价监控系统..."

# 检查后端API是否运行
echo "🔍 检查后端API服务..."
if curl -s http://localhost:8000/health > /dev/null; then
    echo "✅ 后端API服务运行正常"
else
    echo "⚠️  后端API服务未运行，正在启动..."
    echo "📝 启动后端服务: python3 run.py"
    
    # 检查Python3是否可用
    if ! command -v python3 &> /dev/null; then
        echo "❌ 错误: 未找到python3命令"
        exit 1
    fi
    
    # 后台启动后端服务
    nohup python3 run.py > backend.log 2>&1 &
    echo "⏳ 等待后端服务启动..."
    sleep 5
    
    # 再次检查
    if curl -s http://localhost:8000/health > /dev/null; then
        echo "✅ 后端API服务启动成功"
    else
        echo "❌ 后端API服务启动失败，请检查 backend.log"
        exit 1
    fi
fi

# 检查端口3000是否被占用
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  端口3000已被占用，尝试使用端口3001..."
    PORT=3001
else
    PORT=3000
fi

echo ""
echo "🌐 启动前端HTTP服务器..."
echo "📱 前端地址: http://localhost:$PORT/simple-frontend.html"
echo "🔗 后端API: http://localhost:8000"
echo "📚 API文档: http://localhost:8000/docs"
echo ""
echo "按 Ctrl+C 停止服务"
echo ""

# 启动简单HTTP服务器
python3 -m http.server $PORT
