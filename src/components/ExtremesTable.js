import React, { useState, useEffect } from 'react';
import { apiService, formatCurrency, formatPercent, formatNumber, formatDate } from '../services/api';

const ExtremesTable = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [years, setYears] = useState(10);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiService.getExtremes(years);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [years]);

  if (loading) {
    return (
      <div className="card">
        <div className="loading">加载极值数据中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">🎯 极值分析</h2>
        </div>
        <div className="error">加载极值数据失败: {error}</div>
        <button className="btn btn-primary" onClick={loadData}>
          重试
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">🎯 极值分析</h2>
        <div className="control-group">
          <span className="control-label">分析年数:</span>
          {[5, 10, 15, 20].map(year => (
            <button
              key={year}
              className={`btn btn-outline ${years === year ? 'active' : ''}`}
              onClick={() => setYears(year)}
            >
              {year}年
            </button>
          ))}
          <button className="btn btn-secondary" onClick={loadData}>
            刷新
          </button>
        </div>
      </div>

      {data && data.data && data.data.length > 0 ? (
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>年份</th>
                <th>最低价</th>
                <th>最低价日期</th>
                <th>最低价PE</th>
                <th>最低价股息率</th>
                <th>最高价</th>
                <th>最高价日期</th>
                <th>最高价PE</th>
                <th>最高价股息率</th>
                <th>年度波动</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((yearData) => {
                const lowPrice = yearData.lowest_price.price;
                const highPrice = yearData.highest_price.price;
                const volatility = lowPrice && highPrice ? ((highPrice - lowPrice) / lowPrice * 100) : 0;
                
                return (
                  <tr key={yearData.year}>
                    <td style={{ fontWeight: 'bold' }}>{yearData.year}</td>
                    
                    {/* 最低价信息 */}
                    <td style={{ color: '#e74c3c', fontWeight: 'bold' }}>
                      {formatCurrency(lowPrice)}
                    </td>
                    <td>{formatDate(yearData.lowest_price.date)}</td>
                    <td>{formatNumber(yearData.lowest_price.pe_ratio)}</td>
                    <td>{formatPercent(yearData.lowest_price.dividend_yield)}</td>
                    
                    {/* 最高价信息 */}
                    <td style={{ color: '#27ae60', fontWeight: 'bold' }}>
                      {formatCurrency(highPrice)}
                    </td>
                    <td>{formatDate(yearData.highest_price.date)}</td>
                    <td>{formatNumber(yearData.highest_price.pe_ratio)}</td>
                    <td>{formatPercent(yearData.highest_price.dividend_yield)}</td>
                    
                    {/* 波动率 */}
                    <td style={{ 
                      color: volatility > 50 ? '#e74c3c' : volatility > 25 ? '#f39c12' : '#27ae60',
                      fontWeight: 'bold'
                    }}>
                      {volatility.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          暂无极值数据
        </div>
      )}

      {/* 统计摘要 */}
      {data && data.data && data.data.length > 0 && (
        <div style={{ marginTop: '20px', padding: '16px', background: '#f8f9fa', borderRadius: '6px' }}>
          <h4 style={{ marginBottom: '12px', fontSize: '16px', color: '#555' }}>📊 统计摘要</h4>
          <div className="grid grid-3">
            <div>
              <div style={{ fontSize: '12px', color: '#666' }}>历史最低价</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#e74c3c' }}>
                {formatCurrency(Math.min(...data.data.map(d => d.lowest_price.price)))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#666' }}>历史最高价</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#27ae60' }}>
                {formatCurrency(Math.max(...data.data.map(d => d.highest_price.price)))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#666' }}>平均年度波动</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#3498db' }}>
                {(data.data.reduce((sum, d) => {
                  const volatility = ((d.highest_price.price - d.lowest_price.price) / d.lowest_price.price * 100);
                  return sum + volatility;
                }, 0) / data.data.length).toFixed(1)}%
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 数据来源信息 */}
      {data && (
        <div style={{ marginTop: '16px', fontSize: '12px', color: '#666' }}>
          <div>分析年数: {data.years}年 | 数据点: {data.data?.length || 0}个</div>
          <div>更新时间: {new Date(data.last_refresh).toLocaleString('zh-CN')}</div>
          {data.missing_data && data.missing_data.length > 0 && (
            <div style={{ color: '#e67e22', marginTop: '4px' }}>
              ⚠️ 缺失数据: {data.missing_data.join(', ')}
            </div>
          )}
          {data.data_sources && (
            <div style={{ marginTop: '8px' }}>
              <strong>数据来源:</strong> {Object.values(data.data_sources).join(', ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ExtremesTable;
