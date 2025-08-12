import React from 'react';
import { formatCurrency, formatPercent, formatNumber, formatMarketCap } from '../services/api';

const OverviewCards = ({ data, loading, error }) => {
  if (loading) {
    return (
      <div className="card">
        <div className="loading">加载概览数据中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="error">加载概览数据失败: {error}</div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  const metrics = [
    {
      label: '当前股价',
      value: formatCurrency(data.current_price),
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      label: '市盈率 (PE)',
      value: formatNumber(data.pe_ratio),
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      label: '市净率 (PB)',
      value: formatNumber(data.pb_ratio),
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      label: 'ROE',
      value: formatPercent(data.roe),
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    },
    {
      label: '股息率',
      value: formatPercent(data.dividend_yield),
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    },
    {
      label: '分红率',
      value: formatPercent(data.payout_ratio),
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    },
    {
      label: '市值',
      value: formatMarketCap(data.market_cap),
      gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">📊 当前概览</h2>
        <div style={{ fontSize: '12px', color: '#666' }}>
          更新时间: {new Date(data.last_refresh).toLocaleString('zh-CN')}
        </div>
      </div>
      
      <div className="grid grid-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="metric-card"
            style={{ background: metric.gradient }}
          >
            <div className="metric-label">{metric.label}</div>
            <div className="metric-value">{metric.value}</div>
          </div>
        ))}
      </div>

      {/* 数据来源信息 */}
      {data.data_sources && (
        <div style={{ marginTop: '20px', padding: '12px', background: '#f8f9fa', borderRadius: '6px' }}>
          <h4 style={{ marginBottom: '8px', fontSize: '14px', color: '#555' }}>数据来源:</h4>
          <div style={{ fontSize: '12px', color: '#666' }}>
            {Object.entries(data.data_sources).map(([key, source]) => (
              <div key={key} style={{ marginBottom: '2px' }}>
                <strong>{key}:</strong> {source}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 缺失数据警告 */}
      {data.missing_data && data.missing_data.length > 0 && (
        <div style={{ marginTop: '12px', padding: '8px', background: '#fff3cd', borderRadius: '4px', border: '1px solid #ffeaa7' }}>
          <div style={{ fontSize: '12px', color: '#856404' }}>
            ⚠️ 缺失数据: {data.missing_data.join(', ')}
          </div>
        </div>
      )}
    </div>
  );
};

export default OverviewCards;
