#!/bin/bash

echo "🚀 启动辉瑞公司(PFE)股价监控系统 - 稳定版"
echo "=" * 60

# 检查是否在正确的目录
if [ ! -f "main.py" ] || [ ! -f "index.html" ]; then
    echo "❌ 错误: 请在项目根目录运行此脚本"
    exit 1
fi

# 检查Python3是否可用
if ! command -v python3 &> /dev/null; then
    echo "❌ 错误: 未找到python3命令"
    exit 1
fi

# 停止可能存在的旧进程
echo "🧹 清理旧进程..."
pkill -f "python3 run.py" 2>/dev/null || true
pkill -f "python3 -m http.server 3000" 2>/dev/null || true
sleep 2

echo "🔍 启动服务..."

# 启动后端API服务
echo "🚀 启动后端API服务..."
nohup python3 run.py > backend.log 2>&1 &
BACKEND_PID=$!
echo "后端PID: $BACKEND_PID"

# 等待后端启动
echo "⏳ 等待后端服务启动..."
for i in {1..10}; do
    if curl -s http://localhost:8000/health > /dev/null 2>&1; then
        echo "✅ 后端API服务启动成功"
        break
    fi
    if [ $i -eq 10 ]; then
        echo "❌ 后端API服务启动失败，请检查 backend.log"
        exit 1
    fi
    sleep 1
done

# 启动前端HTTP服务
echo "🌐 启动前端HTTP服务..."
nohup python3 -m http.server 3000 > frontend.log 2>&1 &
FRONTEND_PID=$!
echo "前端PID: $FRONTEND_PID"

# 等待前端启动
echo "⏳ 等待前端服务启动..."
for i in {1..5}; do
    if curl -s -I http://localhost:3000/ > /dev/null 2>&1; then
        echo "✅ 前端HTTP服务启动成功"
        break
    fi
    if [ $i -eq 5 ]; then
        echo "❌ 前端HTTP服务启动失败，请检查 frontend.log"
        exit 1
    fi
    sleep 1
done

# 保存PID到文件
echo $BACKEND_PID > backend.pid
echo $FRONTEND_PID > frontend.pid

echo ""
echo "🎉 系统启动完成！"
echo ""
echo "📊 服务信息:"
echo "   后端API: http://localhost:8000 (PID: $BACKEND_PID)"
echo "   前端应用: http://localhost:3000 (PID: $FRONTEND_PID)"
echo "   API文档: http://localhost:8000/docs"
echo ""
echo "🔧 最新功能:"
echo "   ✅ 美化的刷新按钮 (圆角矩形，透明背景)"
echo "   ✅ ROE数据修复 (12.17%，2025年最新数据)"
echo "   ✅ 股息率修复 (7%，真实计算)"
echo "   ✅ 极值分析优化 (数据一致性)"
echo "   ✅ 大尺寸图表 (1600x600，无滚动条)"
echo ""
echo "📱 推荐测试:"
echo "   - 点击美化后的刷新按钮"
echo "   - 验证ROE和股息率数据"
echo "   - 查看极值分析表格"
echo "   - 测试图表交互功能"
echo ""
echo "🛑 停止服务:"
echo "   ./stop_system.sh"
echo "   或手动: kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "📋 日志文件:"
echo "   后端日志: backend.log"
echo "   前端日志: frontend.log"
echo ""
echo "💡 提示: 服务已在后台运行，可以关闭此终端"
