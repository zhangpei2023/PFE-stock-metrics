import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { apiService, TIME_RANGES, INTERVALS, METRICS, formatCurrency, formatPercent, formatNumber } from '../services/api';

const StockChart = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState('1mo');
  const [interval, setInterval] = useState('1d');
  const [selectedMetric, setSelectedMetric] = useState('pe_ratio');

  const loadData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiService.getHistory(timeRange, interval);
      
      // 处理数据，确保数值类型正确
      const processedData = result.data.map(item => ({
        ...item,
        close: parseFloat(item.close) || 0,
        pe_ratio: item.pe_ratio !== null ? parseFloat(item.pe_ratio) : null,
        dividend_yield: item.dividend_yield !== null ? parseFloat(item.dividend_yield) : null,
        roe: item.roe !== null ? parseFloat(item.roe) : null,
        payout_ratio: item.payout_ratio !== null ? parseFloat(item.payout_ratio) : null,
        volume: parseInt(item.volume) || 0,
        date: item.date,
      }));
      
      setData({
        ...result,
        data: processedData
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [timeRange, interval]);

  // 自定义Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const selectedMetricConfig = METRICS.find(m => m.value === selectedMetric);
      
      return (
        <div style={{
          background: 'white',
          padding: '12px',
          border: '1px solid #ddd',
          borderRadius: '6px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>{label}</p>
          <p style={{ margin: '4px 0', color: '#3498db' }}>
            股价: {formatCurrency(data.close)}
          </p>
          {data[selectedMetric] !== null && (
            <p style={{ margin: '4px 0', color: selectedMetricConfig?.color || '#666' }}>
              {selectedMetricConfig?.label}: {
                selectedMetric === 'pe_ratio' ? formatNumber(data[selectedMetric]) :
                formatPercent(data[selectedMetric])
              }
            </p>
          )}
          {data.volume > 0 && (
            <p style={{ margin: '4px 0', color: '#666', fontSize: '12px' }}>
              成交量: {data.volume.toLocaleString()}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="card">
        <div className="loading">加载图表数据中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">📈 股价走势图</h2>
        </div>
        <div className="error">加载图表数据失败: {error}</div>
        <button className="btn btn-primary" onClick={loadData}>
          重试
        </button>
      </div>
    );
  }

  const selectedMetricConfig = METRICS.find(m => m.value === selectedMetric);

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">📈 股价走势图</h2>
        <button className="btn btn-secondary" onClick={loadData}>
          刷新图表
        </button>
      </div>

      {/* 控制面板 */}
      <div className="controls">
        <div className="control-group">
          <span className="control-label">时间范围:</span>
          {TIME_RANGES.map(range => (
            <button
              key={range.value}
              className={`btn btn-outline ${timeRange === range.value ? 'active' : ''}`}
              onClick={() => setTimeRange(range.value)}
            >
              {range.label}
            </button>
          ))}
        </div>

        <div className="control-group">
          <span className="control-label">数据间隔:</span>
          {INTERVALS.map(int => (
            <button
              key={int.value}
              className={`btn btn-outline ${interval === int.value ? 'active' : ''}`}
              onClick={() => setInterval(int.value)}
            >
              {int.label}
            </button>
          ))}
        </div>

        <div className="control-group">
          <span className="control-label">对比指标:</span>
          {METRICS.map(metric => (
            <button
              key={metric.value}
              className={`btn btn-outline ${selectedMetric === metric.value ? 'active' : ''}`}
              onClick={() => setSelectedMetric(metric.value)}
              style={{
                borderColor: selectedMetric === metric.value ? metric.color : undefined,
                color: selectedMetric === metric.value ? metric.color : undefined
              }}
            >
              {metric.label}
            </button>
          ))}
        </div>
      </div>

      {/* 图表 */}
      {data && data.data && data.data.length > 0 ? (
        <div style={{ width: '100%', height: '400px' }}>
          <ResponsiveContainer>
            <LineChart data={data.data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                stroke="#666"
                fontSize={12}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return `${date.getMonth() + 1}/${date.getDate()}`;
                }}
              />
              <YAxis 
                yAxisId="price"
                orientation="left"
                stroke="#3498db"
                fontSize={12}
                tickFormatter={(value) => `$${value.toFixed(2)}`}
              />
              <YAxis 
                yAxisId="metric"
                orientation="right"
                stroke={selectedMetricConfig?.color || '#666'}
                fontSize={12}
                tickFormatter={(value) => 
                  selectedMetric === 'pe_ratio' ? value.toFixed(1) : `${(value * 100).toFixed(1)}%`
                }
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              <Line
                yAxisId="price"
                type="monotone"
                dataKey="close"
                stroke="#3498db"
                strokeWidth={2}
                dot={false}
                name="股价 ($)"
                connectNulls={false}
              />
              
              <Line
                yAxisId="metric"
                type="monotone"
                dataKey={selectedMetric}
                stroke={selectedMetricConfig?.color || '#666'}
                strokeWidth={2}
                dot={false}
                name={selectedMetricConfig?.label || '指标'}
                connectNulls={false}
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          暂无图表数据
        </div>
      )}

      {/* 数据信息 */}
      {data && (
        <div style={{ marginTop: '16px', fontSize: '12px', color: '#666' }}>
          <div>数据点: {data.data?.length || 0}个 | 时间范围: {data.range} | 间隔: {data.interval}</div>
          <div>更新时间: {new Date(data.last_refresh).toLocaleString('zh-CN')}</div>
          {data.missing_data && data.missing_data.length > 0 && (
            <div style={{ color: '#e67e22', marginTop: '4px' }}>
              ⚠️ 缺失数据: {data.missing_data.join(', ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StockChart;
