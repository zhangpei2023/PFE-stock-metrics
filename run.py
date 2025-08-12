#!/usr/bin/env python3
"""
辉瑞公司(PFE)股价监控API服务启动脚本
"""

import uvicorn
import logging
from main import app

if __name__ == "__main__":
    # 配置日志
    logging.basicConfig(
        level=logging.INFO,
        format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
        handlers=[
            logging.FileHandler('pfe_monitor.log'),
            logging.StreamHandler()
        ]
    )
    
    # 启动服务（Render 会注入 PORT 环境变量）
    import os
    port = int(os.environ.get("PORT", "8000"))
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=port,
        reload=False,  # 生产环境建议设为False
        access_log=True
    )
