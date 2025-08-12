import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import OverviewCards from './components/OverviewCards';
import StockChart from './components/StockChart';
import ExtremesTable from './components/ExtremesTable';
import { apiService } from './services/api';
import './App.css';

function App() {
  const [overviewData, setOverviewData] = useState(null);
  const [overviewLoading, setOverviewLoading] = useState(true);
  const [overviewError, setOverviewError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // 加载概览数据
  const loadOverviewData = async () => {
    setOverviewLoading(true);
    setOverviewError(null);
    
    try {
      const data = await apiService.getOverview();
      setOverviewData(data);
    } catch (error) {
      setOverviewError(error.message);
    } finally {
      setOverviewLoading(false);
    }
  };

  // 刷新所有数据
  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
    loadOverviewData();
  };

  // 初始加载
  useEffect(() => {
    loadOverviewData();
  }, []);

  return (
    <div className="App">
      <div className="container">
        {/* 头部 */}
        <Header onRefresh={handleRefresh} />

        {/* 概览卡片 */}
        <OverviewCards 
          data={overviewData}
          loading={overviewLoading}
          error={overviewError}
        />

        {/* 股价图表 */}
        <StockChart key={`chart-${refreshKey}`} />

        {/* 极值分析表格 */}
        <ExtremesTable key={`extremes-${refreshKey}`} />

        {/* 页脚 */}
        <div className="card" style={{ textAlign: 'center', marginTop: '40px' }}>
          <div style={{ color: '#666', fontSize: '14px' }}>
            <p style={{ margin: '8px 0' }}>
              📊 辉瑞公司(PFE)股价监控系统 | 
              🔗 数据来源: <a href="https://finance.yahoo.com" target="_blank" rel="noopener noreferrer">Yahoo Finance</a>
            </p>
            <p style={{ margin: '8px 0', fontSize: '12px' }}>
              ⚠️ 本系统仅供参考，不构成投资建议。投资有风险，入市需谨慎。
            </p>
            <p style={{ margin: '8px 0', fontSize: '12px' }}>
              🛠️ 技术栈: React + Recharts + FastAPI + yfinance
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
