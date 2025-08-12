import axios from 'axios';

// API基础配置
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    console.log(`API请求: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API请求错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    console.log(`API响应: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API响应错误:', error);
    
    if (error.response) {
      // 服务器响应错误
      const { status, data } = error.response;
      console.error(`HTTP ${status}:`, data);
      
      switch (status) {
        case 404:
          throw new Error('数据未找到');
        case 500:
          throw new Error('服务器内部错误');
        case 502:
          throw new Error('服务暂时不可用');
        case 503:
          throw new Error('服务维护中');
        default:
          throw new Error(data?.detail || `HTTP错误 ${status}`);
      }
    } else if (error.request) {
      // 网络错误
      throw new Error('网络连接失败，请检查网络或API服务是否启动');
    } else {
      // 其他错误
      throw new Error(error.message || '未知错误');
    }
  }
);

// API服务类
class ApiService {
  // 获取服务信息
  async getServiceInfo() {
    const response = await api.get('/');
    return response.data;
  }

  // 健康检查
  async healthCheck() {
    const response = await api.get('/health');
    return response.data;
  }

  // 获取概览数据
  async getOverview() {
    const response = await api.get('/api/pfe/overview');
    return response.data;
  }

  // 获取历史数据
  async getHistory(range = '1mo', interval = '1d') {
    const response = await api.get('/api/pfe/history', {
      params: { range, interval }
    });
    return response.data;
  }

  // 获取极值数据
  async getExtremes(years = 10) {
    const response = await api.get('/api/pfe/extremes', {
      params: { years }
    });
    return response.data;
  }

  // 刷新缓存
  async refreshCache() {
    const response = await api.post('/api/pfe/refresh');
    return response.data;
  }
}

// 导出单例实例
export const apiService = new ApiService();

// 工具函数
export const formatCurrency = (value) => {
  if (value === null || value === undefined) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatPercent = (value) => {
  if (value === null || value === undefined) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value / 100);
};

export const formatNumber = (value, decimals = 2) => {
  if (value === null || value === undefined) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
};

export const formatMarketCap = (value) => {
  if (value === null || value === undefined) return 'N/A';
  
  if (value >= 1e12) {
    return `$${(value / 1e12).toFixed(1)}T`;
  } else if (value >= 1e9) {
    return `$${(value / 1e9).toFixed(1)}B`;
  } else if (value >= 1e6) {
    return `$${(value / 1e6).toFixed(1)}M`;
  } else {
    return formatCurrency(value);
  }
};

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  } catch (error) {
    return dateString;
  }
};

export const formatDateTime = (dateString) => {
  if (!dateString) return 'N/A';
  
  try {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch (error) {
    return dateString;
  }
};

// 时间范围配置
export const TIME_RANGES = [
  { value: '5d', label: '5天' },
  { value: '1mo', label: '1月' },
  { value: '3mo', label: '3月' },
  { value: '1y', label: '1年' },
  { value: '5y', label: '5年' },
  { value: '10y', label: '10年' },
];

// 数据间隔配置
export const INTERVALS = [
  { value: '1d', label: '日线' },
  { value: '1wk', label: '周线' },
  { value: '1mo', label: '月线' },
];

// 指标配置
export const METRICS = [
  { value: 'pe_ratio', label: '市盈率', color: '#e74c3c' },
  { value: 'dividend_yield', label: '股息率', color: '#27ae60' },
  { value: 'roe', label: 'ROE', color: '#f39c12' },
  { value: 'payout_ratio', label: '分红率', color: '#9b59b6' },
];

export default api;
