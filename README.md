# 辉瑞公司(PFE)股价监控API

基于FastAPI和yfinance构建的辉瑞公司股价和财务指标监控后端服务。

## 功能特性

- 🔄 **自动缓存**: 每小时自动刷新数据，提高响应速度
- 📊 **实时数据**: 获取当前股价、市盈率、ROE等关键指标
- 📈 **历史分析**: 支持多种时间范围和间隔的历史数据查询
- 🎯 **极值分析**: 分析近N年的价格和估值极值
- 🚀 **高性能**: 基于FastAPI，支持异步处理
- 📝 **完整文档**: 自动生成的API文档

## 快速开始

### 1. 安装依赖

```bash
pip install -r requirements.txt
```

### 2. 启动服务

```bash
python run.py
```

服务将在 `http://localhost:8000` 启动

### 3. 查看API文档

访问 `http://localhost:8000/docs` 查看交互式API文档

## API端点

### 1. 概览数据
```
GET /api/pfe/overview
```

返回辉瑞公司当前的关键财务指标：
- 当前股价
- 市盈率 (PE)
- 市净率 (PB) 
- ROE (净资产收益率)
- 股息率
- 分红率
- 市值
- 数据来源说明

**响应示例**:
```json
{
  "current_price": 35.42,
  "pe_ratio": 15.8,
  "pb_ratio": 1.2,
  "roe": 0.076,
  "dividend_yield": 0.058,
  "payout_ratio": 0.92,
  "market_cap": 198450000000,
  "last_refresh": "2024-01-15T10:30:00",
  "data_sources": {
    "current_price": "yfinance.info.currentPrice",
    "pe_ratio": "yfinance.info.trailingPE"
  },
  "missing_data": []
}
```

### 2. 历史数据
```
GET /api/pfe/history?range={5d|1mo|3mo|1y|5y|10y}&interval={1d|1wk|1mo}
```

获取指定时间范围的历史股价和估值数据。

**参数**:
- `range`: 时间范围 (5d, 1mo, 3mo, 1y, 5y, 10y)
- `interval`: 数据间隔 (1d, 1wk, 1mo)

**响应示例**:
```json
{
  "symbol": "PFE",
  "range": "1mo",
  "interval": "1d",
  "data": [
    {
      "date": "2024-01-01",
      "close": 35.42,
      "pe_ratio": 15.8,
      "dividend_yield": 0.058,
      "volume": 25000000
    }
  ],
  "last_refresh": "2024-01-15T10:30:00",
  "data_sources": {
    "price": "yfinance.history",
    "pe_ratio": "estimated from current PE"
  },
  "missing_data": []
}
```

### 3. 极值分析
```
GET /api/pfe/extremes?years=10
```

分析近N年每年的价格和估值极值。

**参数**:
- `years`: 分析年数 (1-20)

**响应示例**:
```json
{
  "symbol": "PFE",
  "years": 10,
  "data": [
    {
      "year": 2024,
      "lowest_price": {
        "date": "2024-03-15",
        "price": 28.50,
        "pe_ratio": 12.5,
        "dividend_yield": 0.065
      },
      "highest_price": {
        "date": "2024-08-20",
        "price": 42.30,
        "pe_ratio": 18.6,
        "dividend_yield": 0.048
      },
      "lowest_pe": {
        "date": "2024-03-15",
        "price": 28.50,
        "pe_ratio": 12.5,
        "dividend_yield": 0.065
      },
      "highest_pe": {
        "date": "2024-08-20",
        "price": 42.30,
        "pe_ratio": 18.6,
        "dividend_yield": 0.048
      }
    }
  ],
  "last_refresh": "2024-01-15T10:30:00",
  "data_sources": {
    "price": "yfinance.history",
    "pe_ratio": "estimated from current PE ratio"
  },
  "missing_data": []
}
```

### 4. 刷新缓存
```
POST /api/pfe/refresh
```

手动刷新所有缓存数据。

### 5. 健康检查
```
GET /health
```

检查服务状态和数据源连接。

## 数据说明

### 数据来源
- **股价数据**: Yahoo Finance API (通过yfinance)
- **财务指标**: Yahoo Finance API
- **估算数据**: 基于当前财务比率的简化估算

### 缺失数据处理
- 当yfinance无法提供某些数据时，会在`missing_data`字段中标注
- 部分指标会尝试基于可用数据进行估算
- 所有数据来源都在`data_sources`字段中说明

### 缓存机制
- 数据缓存1小时，减少API调用频率
- 每小时自动刷新缓存
- 支持手动刷新缓存

## 测试

运行测试脚本验证API功能：

```bash
python test_api.py
```

## 项目结构

```
.
├── main.py              # 主应用文件
├── run.py               # 启动脚本
├── test_api.py          # 测试脚本
├── requirements.txt     # 依赖包
├── README.md           # 项目文档
└── pfe_monitor.log     # 日志文件 (运行时生成)
```

## 技术栈

- **FastAPI**: 现代、快速的Web框架
- **yfinance**: Yahoo Finance数据获取
- **pandas**: 数据处理和分析
- **uvicorn**: ASGI服务器
- **pydantic**: 数据验证和序列化

## 注意事项

1. **数据准确性**: 本服务依赖Yahoo Finance数据，仅供参考，不构成投资建议
2. **使用限制**: 遵守Yahoo Finance的使用条款，仅用于个人研究和教育目的
3. **网络依赖**: 需要稳定的网络连接访问Yahoo Finance API
4. **估算数据**: 部分历史PE等指标为简化估算，实际分析请使用专业数据源

## 许可证

本项目仅供学习和研究使用。使用Yahoo Finance数据请遵守其相关条款。
