#!/bin/bash

echo "启动辉瑞公司(PFE)股价监控API服务..."

# 检查Python3是否可用
if ! command -v python3 &> /dev/null; then
    echo "错误: 未找到python3命令"
    exit 1
fi

# 检查依赖是否安装
echo "检查依赖..."
python3 -c "import fastapi, yfinance, pandas, uvicorn" 2>/dev/null
if [ $? -ne 0 ]; then
    echo "安装依赖包..."
    python3 -m pip install -r requirements.txt
fi

# 启动服务
echo "启动服务在 http://localhost:8000"
python3 run.py
