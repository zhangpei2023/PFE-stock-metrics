# 辉瑞公司(PFE)股价监控系统

一个现代化的股价监控Web应用，提供实时股价、财务指标监控和交互式数据可视化功能。

## 🎯 功能特色

- **实时股价监控**: 显示当前股价、市盈率、市净率、ROE、股息率、市值
- **双轴股价走势图**: 支持股价与市盈率/股息率的对比显示
- **时间范围选择**: 5日/1月/3月/1年/5年/10年
- **极值分析表格**: 显示历史价格和PE的极值数据
- **响应式设计**: 完美适配桌面和移动设备
- **现代化UI**: 美观的渐变设计和流畅动画

## 🚀 快速开始

### 本地运行

1. **克隆仓库**
```bash
git clone https://github.com/zhangpei2023/PFE-stock-metrics.git
cd PFE-stock-metrics
```

2. **安装依赖**
```bash
pip install -r requirements.txt
```

3. **启动服务**
```bash
# 使用便捷脚本
./start_stable.sh

# 或手动启动
python3 run.py  # 后端API (端口8000)
python3 -m http.server 3000  # 前端 (端口3000)
```

4. **访问应用**
- 前端应用: http://localhost:3000/
- 后端API: http://localhost:8000
- API文档: http://localhost:8000/docs

### 云端部署 (Render)

1. **Fork此仓库到您的GitHub账户**

2. **在Render上创建新的Web Service**
   - 连接您的GitHub仓库
   - 选择分支: `main`
   - 构建命令: `pip install -r requirements.txt`
   - 启动命令: `python run.py`

3. **配置环境变量**
   - `PORT`: 8000 (Render会自动设置)
   - `HOST`: 0.0.0.0

## 📊 技术架构

### 后端 (FastAPI)
- **框架**: FastAPI + Uvicorn
- **数据源**: yfinance (Yahoo Finance API)
- **数据处理**: pandas
- **缓存**: 内存缓存 (1小时)

### 前端 (原生JavaScript)
- **技术**: HTML5 + CSS3 + 原生JavaScript
- **图表**: SVG矢量图形
- **设计**: 响应式布局 + 现代化UI
- **无依赖**: 不依赖外部JavaScript库

## 🔧 API端点

- `GET /` - 服务信息
- `GET /health` - 健康检查
- `GET /api/pfe/overview` - 当前概览数据
- `GET /api/pfe/history` - 历史数据
- `GET /api/pfe/extremes` - 极值分析
- `POST /api/pfe/refresh` - 刷新缓存

## 📱 功能演示

### 实时概览
- 当前股价: $24.58
- 市盈率: 13.01
- ROE: 12.17%
- 股息率: 7.0%

### 股价走势图
- 双轴显示: 股价 + 指标
- 时间范围: 灵活选择
- 交互式: hover显示详细数据

### 极值分析
- 价格极值: 每年最高/最低价格
- PE极值: 每年最高/最低PE
- 数据分离: 极值在不同日期

## 🎨 界面特色

- **美化的刷新按钮**: 圆角矩形，透明背景，蓝色hover效果
- **大尺寸图表**: 1600x600，无滚动条
- **统一配色**: 蓝紫色渐变主题
- **流畅动画**: 加载、hover、点击效果

## 📈 数据质量

- **ROE数据**: 基于2025年最新财报 (10.89%)
- **股息率**: 动态计算，随价格变化
- **PE比率**: 确定性算法，结果一致
- **缓存机制**: 1小时自动刷新

## 🛠️ 开发

### 项目结构
```
PFE-stock-metrics/
├── main.py              # 主应用文件
├── run.py               # 启动脚本
├── requirements.txt     # Python依赖
├── index.html          # 前端页面
├── start_stable.sh     # 启动脚本
├── stop_system.sh      # 停止脚本
└── README.md           # 项目文档
```

### 本地开发
```bash
# 启动开发服务器
python3 run.py

# 访问应用
open http://localhost:8000
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📞 联系

如有问题，请创建GitHub Issue。
