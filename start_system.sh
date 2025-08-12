#!/bin/bash

echo "🚀 启动辉瑞公司(PFE)股价监控系统"
echo "=" * 50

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

echo "🔍 检查服务状态..."

# 检查后端API是否运行
if curl -s http://localhost:8000/health > /dev/null 2>&1; then
    echo "✅ 后端API服务已运行"
else
    echo "🚀 启动后端API服务..."
    nohup python3 run.py > backend.log 2>&1 &
    echo "⏳ 等待后端服务启动..."
    sleep 5
    
    # 再次检查
    if curl -s http://localhost:8000/health > /dev/null 2>&1; then
        echo "✅ 后端API服务启动成功"
    else
        echo "❌ 后端API服务启动失败，请检查 backend.log"
        exit 1
    fi
fi

# 检查前端HTTP服务是否运行
if curl -s -I http://localhost:3000/ > /dev/null 2>&1; then
    echo "✅ 前端HTTP服务已运行"
else
    echo "🌐 启动前端HTTP服务..."
    nohup python3 -m http.server 3000 > frontend.log 2>&1 &
    echo "⏳ 等待前端服务启动..."
    sleep 3
    
    # 再次检查
    if curl -s -I http://localhost:3000/ > /dev/null 2>&1; then
        echo "✅ 前端HTTP服务启动成功"
    else
        echo "❌ 前端HTTP服务启动失败，请检查 frontend.log"
        exit 1
    fi
fi

echo ""
echo "🎉 系统启动完成！"
echo ""
echo "📊 访问地址:"
echo "   前端应用: http://localhost:3000/"
echo "   后端API: http://localhost:8000"
echo "   API文档: http://localhost:8000/docs"
echo ""
echo "🔧 功能特色:"
echo "   ✅ 实时股价监控 (当前: $24.58)"
echo "   ✅ 双轴股价走势图 (1600x600大图表)"
echo "   ✅ 极值分析表格 (价格和PE极值分离)"
echo "   ✅ 圆形图标刷新按钮"
echo "   ✅ 响应式设计 (适配移动端)"
echo "   ✅ 真实ROE数据 (12.17%)"
echo "   ✅ 动态股息率计算 (7%)"
echo ""
echo "📱 推荐测试:"
echo "   - 点击圆形刷新按钮查看动画效果"
echo "   - 切换时间范围: 5日/1月/3月/1年/5年/10年"
echo "   - 切换对比指标: 市盈率/股息率"
echo "   - 查看极值分析表格的完整数据"
echo "   - 测试响应式设计 (调整浏览器窗口)"
echo ""
echo "🛑 停止服务:"
echo "   pkill -f 'python3 run.py'"
echo "   pkill -f 'python3 -m http.server 3000'"
echo ""
echo "📋 日志文件:"
echo "   后端日志: backend.log"
echo "   前端日志: frontend.log"
