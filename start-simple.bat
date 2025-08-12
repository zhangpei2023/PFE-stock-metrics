@echo off
echo 🚀 启动辉瑞公司(PFE)股价监控系统...

REM 检查Python是否安装
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误: 未找到Python，请先安装Python
    pause
    exit /b 1
)

REM 检查后端API是否运行
echo 🔍 检查后端API服务...
curl -s http://localhost:8000/health >nul 2>&1
if errorlevel 1 (
    echo ⚠️  后端API服务未运行，正在启动...
    echo 📝 启动后端服务: python run.py
    start /b python run.py
    echo ⏳ 等待后端服务启动...
    timeout /t 5 /nobreak >nul
    
    REM 再次检查
    curl -s http://localhost:8000/health >nul 2>&1
    if errorlevel 1 (
        echo ❌ 后端API服务启动失败
        pause
        exit /b 1
    ) else (
        echo ✅ 后端API服务启动成功
    )
) else (
    echo ✅ 后端API服务运行正常
)

echo.
echo 🌐 启动前端HTTP服务器...
echo 📱 前端地址: http://localhost:3000/simple-frontend.html
echo 🔗 后端API: http://localhost:8000
echo 📚 API文档: http://localhost:8000/docs
echo.
echo 按 Ctrl+C 停止服务
echo.

REM 启动简单HTTP服务器
python -m http.server 3000
