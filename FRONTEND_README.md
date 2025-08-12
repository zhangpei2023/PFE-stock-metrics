# 辉瑞公司(PFE)股价监控 - 前端应用

基于React + Recharts构建的现代化股价监控前端应用，提供实时股价、财务指标分析和交互式图表展示。

## 🎯 功能特性

### 📊 核心功能
- **实时概览**: 当前股价、市盈率、市净率、ROE、股息率、分红率、市值
- **交互式图表**: 双轴显示股价和任意财务指标，支持hover查看详细数据
- **时间范围选择**: 5日/1月/3月/1年/5年/10年
- **指标对比**: 可切换显示股息率、市盈率、ROE、分红率
- **极值分析**: 近N年每年的最低/最高股价和PE及对应股息率
- **数据刷新**: 显示上次刷新时间，支持手动刷新
- **新闻链接**: 一键跳转Yahoo Finance新闻页面

### 🎨 用户体验
- **响应式设计**: 完美适配桌面、平板、手机
- **现代化UI**: 渐变背景、卡片设计、流畅动画
- **交互反馈**: 按钮hover效果、加载动画、错误提示
- **数据可视化**: 双轴图表、颜色编码、统计摘要
- **数据来源标注**: 清晰显示数据来源和缺失信息

## 🛠 技术栈

- **React 18**: 现代化前端框架
- **Recharts**: 强大的图表库
- **Axios**: HTTP客户端
- **Lucide React**: 现代图标库
- **CSS3**: 渐变、动画、响应式布局

## 🚀 快速开始

### 前置要求
- Node.js 16+ 
- npm 或 yarn
- 后端API服务运行在 http://localhost:8000

### 安装和运行

1. **安装依赖**
```bash
npm install
```

2. **启动开发服务器**
```bash
npm start
```

3. **使用启动脚本**
```bash
bash start-frontend.sh
```

4. **访问应用**
- 前端地址: http://localhost:3000
- 后端API: http://localhost:8000

### 构建生产版本
```bash
npm run build
```

## 📱 界面预览

### 桌面端
- **头部**: 标题、刷新按钮、新闻链接、服务状态
- **概览卡片**: 7个关键财务指标的渐变卡片展示
- **交互图表**: 双轴股价走势图，支持指标切换和时间范围选择
- **极值表格**: 历史极值数据表格，包含统计摘要

### 移动端
- **自适应布局**: 卡片堆叠、按钮重排
- **触摸友好**: 大按钮、易点击区域
- **横向滚动**: 表格支持横向滚动查看完整数据

## 🎛 功能详解

### 1. 概览卡片
```javascript
// 显示7个核心指标
- 当前股价: $24.58
- 市盈率 (PE): 13.01
- 市净率 (PB): 1.58
- ROE: 12.2%
- 股息率: 7.0%
- 分红率: 89.9%
- 市值: $139.8B
```

### 2. 交互式图表
```javascript
// 支持的时间范围
TIME_RANGES = ['5d', '1mo', '3mo', '1y', '5y', '10y']

// 支持的数据间隔
INTERVALS = ['1d', '1wk', '1mo']

// 可对比的指标
METRICS = ['pe_ratio', 'dividend_yield', 'roe', 'payout_ratio']
```

### 3. 极值分析
- **年度数据**: 每年的最高/最低价格
- **对应指标**: 极值点的PE和股息率
- **波动率**: 年度价格波动百分比
- **统计摘要**: 历史极值和平均波动率

### 4. 数据刷新
- **自动检测**: 显示上次刷新时间
- **手动刷新**: 一键刷新所有数据
- **状态反馈**: 刷新动画和成功提示

## 🔧 配置说明

### API配置
```javascript
// src/services/api.js
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
```

### 环境变量
```bash
# .env
REACT_APP_API_URL=http://localhost:8000
```

### 代理配置
```json
// package.json
"proxy": "http://localhost:8000"
```

## 📊 组件架构

```
src/
├── components/
│   ├── Header.js          # 头部组件
│   ├── OverviewCards.js   # 概览卡片
│   ├── StockChart.js      # 股价图表
│   └── ExtremesTable.js   # 极值表格
├── services/
│   └── api.js            # API服务和工具函数
├── App.js                # 主应用组件
├── App.css               # 应用样式
└── index.js              # 入口文件
```

## 🎨 样式特性

### 设计系统
- **颜色方案**: 蓝色主色调，渐变背景
- **卡片设计**: 圆角、阴影、毛玻璃效果
- **动画效果**: hover动画、加载动画、过渡效果
- **响应式**: 移动优先的响应式设计

### 主题色彩
```css
/* 主要颜色 */
--primary: #3498db
--success: #27ae60
--warning: #f39c12
--danger: #e74c3c

/* 渐变背景 */
background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)
```

## 📱 响应式断点

```css
/* 桌面端 */
@media (min-width: 1200px) { ... }

/* 平板端 */
@media (max-width: 768px) { ... }

/* 手机端 */
@media (max-width: 480px) { ... }
```

## 🔍 错误处理

### API错误
- **网络错误**: 显示连接失败提示
- **服务器错误**: 显示具体错误信息
- **数据缺失**: 标注缺失字段

### 用户反馈
- **加载状态**: 加载动画和文字提示
- **错误提示**: 红色错误卡片
- **成功反馈**: 绿色成功提示

## 🚀 性能优化

### 代码优化
- **组件懒加载**: React.lazy()
- **状态管理**: 最小化重渲染
- **API缓存**: 避免重复请求

### 用户体验
- **骨架屏**: 加载时显示占位内容
- **防抖处理**: 避免频繁API调用
- **错误边界**: 优雅处理组件错误

## 🧪 测试

### 功能测试
```bash
npm test
```

### 构建测试
```bash
npm run build
npm install -g serve
serve -s build
```

## 📦 部署

### 静态部署
```bash
npm run build
# 将build文件夹部署到静态服务器
```

### Docker部署
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔗 相关链接

- **后端API**: http://localhost:8000/docs
- **Yahoo Finance**: https://finance.yahoo.com/quote/PFE/
- **React文档**: https://reactjs.org/
- **Recharts文档**: https://recharts.org/

## 📝 开发说明

### 添加新指标
1. 在 `src/services/api.js` 中添加 METRICS 配置
2. 在 `StockChart.js` 中添加数据处理逻辑
3. 在 `OverviewCards.js` 中添加显示卡片

### 自定义样式
1. 修改 `src/App.css` 中的CSS变量
2. 调整组件内联样式
3. 添加响应式断点

### API集成
1. 修改 `src/services/api.js` 中的API_BASE_URL
2. 添加新的API方法
3. 更新错误处理逻辑

## 🎉 项目特色

- ✅ **现代化设计**: 渐变背景、毛玻璃效果、流畅动画
- ✅ **完全响应式**: 完美适配所有设备尺寸
- ✅ **交互丰富**: hover效果、点击反馈、状态动画
- ✅ **数据可视化**: 双轴图表、颜色编码、统计摘要
- ✅ **用户友好**: 清晰的错误提示、加载状态、数据来源
- ✅ **性能优化**: 组件懒加载、API缓存、防抖处理

这个前端应用展示了现代React开发的最佳实践，提供了优秀的用户体验和完整的功能覆盖。
