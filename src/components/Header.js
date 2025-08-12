import React, { useState } from 'react';
import { RefreshCw, ExternalLink, Activity, TrendingUp } from 'lucide-react';
import { apiService } from '../services/api';

const Header = ({ onRefresh }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(null);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await apiService.refreshCache();
      setLastRefresh(new Date());
      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      console.error('刷新失败:', error);
      alert('刷新失败: ' + error.message);
    } finally {
      setRefreshing(false);
    }
  };

  const openNews = () => {
    window.open('https://finance.yahoo.com/quote/PFE/news/', '_blank');
  };

  return (
    <div className="card">
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        {/* 标题区域 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '8px',
            borderRadius: '8px',
            color: 'white'
          }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <h1 style={{ 
              margin: 0, 
              fontSize: '24px', 
              fontWeight: 'bold',
              color: '#2c3e50'
            }}>
              辉瑞公司 (PFE) 股价监控
            </h1>
            <p style={{ 
              margin: '4px 0 0 0', 
              fontSize: '14px', 
              color: '#666'
            }}>
              实时股价和财务指标分析
            </p>
          </div>
        </div>

        {/* 操作按钮区域 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          {/* 刷新时间显示 */}
          {lastRefresh && (
            <div style={{ 
              fontSize: '12px', 
              color: '#666',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <Activity size={14} />
              上次刷新: {lastRefresh.toLocaleTimeString('zh-CN')}
            </div>
          )}

          {/* 刷新按钮 */}
          <button
            className="btn btn-primary"
            onClick={handleRefresh}
            disabled={refreshing}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              opacity: refreshing ? 0.7 : 1
            }}
          >
            <RefreshCw 
              size={16} 
              style={{ 
                animation: refreshing ? 'spin 1s linear infinite' : 'none'
              }} 
            />
            {refreshing ? '刷新中...' : '刷新数据'}
          </button>

          {/* 新闻按钮 */}
          <button
            className="btn btn-success"
            onClick={openNews}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <ExternalLink size={16} />
            相关新闻
          </button>
        </div>
      </div>

      {/* 服务状态指示器 */}
      <div style={{ 
        marginTop: '16px', 
        padding: '8px 12px', 
        background: '#f0f9f4', 
        borderRadius: '6px',
        border: '1px solid #d4edda',
        fontSize: '12px',
        color: '#155724',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        <div style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: '#28a745',
          animation: 'pulse 2s infinite'
        }}></div>
        API服务运行正常 | 数据来源: Yahoo Finance | 缓存时长: 1小时
      </div>

      {/* 添加旋转动画的CSS */}
      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
        
        @media (max-width: 768px) {
          .card h1 {
            font-size: 20px !important;
          }
          
          .btn {
            padding: 6px 12px !important;
            font-size: 12px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Header;
