#!/bin/bash

echo "🛑 停止辉瑞公司(PFE)股价监控系统"
echo "=" * 50

# 从PID文件读取进程ID并停止
if [ -f "backend.pid" ]; then
    BACKEND_PID=$(cat backend.pid)
    if kill -0 $BACKEND_PID 2>/dev/null; then
        echo "🔴 停止后端服务 (PID: $BACKEND_PID)"
        kill $BACKEND_PID
    else
        echo "⚠️  后端服务已停止"
    fi
    rm -f backend.pid
else
    echo "🔍 查找并停止后端服务..."
    pkill -f "python3 run.py" && echo "✅ 后端服务已停止" || echo "⚠️  未找到后端服务"
fi

if [ -f "frontend.pid" ]; then
    FRONTEND_PID=$(cat frontend.pid)
    if kill -0 $FRONTEND_PID 2>/dev/null; then
        echo "🔴 停止前端服务 (PID: $FRONTEND_PID)"
        kill $FRONTEND_PID
    else
        echo "⚠️  前端服务已停止"
    fi
    rm -f frontend.pid
else
    echo "🔍 查找并停止前端服务..."
    pkill -f "python3 -m http.server 3000" && echo "✅ 前端服务已停止" || echo "⚠️  未找到前端服务"
fi

echo ""
echo "✅ 系统已完全停止"
echo ""
echo "📋 清理完成:"
echo "   - 后端API服务已停止"
echo "   - 前端HTTP服务已停止"
echo "   - PID文件已清理"
echo ""
echo "🚀 重新启动: ./start_stable.sh"
