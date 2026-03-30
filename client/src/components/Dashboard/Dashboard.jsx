import React, { useState, useCallback } from 'react';
import { useWebSocket } from '../../hooks/useWebSocket';
import { useRealtimeData } from '../../hooks/useRealtimeData';
import ConnectionStatus from './ConnectionStatus';
import StatsCard from './StatsCard';
import LiveLineChart from '../Charts/LiveLineChart';
import PriceChart from '../Charts/PriceChart';
import TradeList from '../TradeList/TradeList';
import SymbolFilter from '../Filters/SymbolFilter';

const SYMBOLS = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'AMD'];

const Dashboard = () => {
  const { connectionStatus, isConnected } = useWebSocket();
  const { trades, marketSummary, stats, clearTrades } = useRealtimeData();
  const [selectedSymbol, setSelectedSymbol] = useState('ALL');

  const handleSymbolChange = useCallback((symbol) => {
    setSelectedSymbol(symbol);
  }, []);

  const handleClearTrades = useCallback(() => {
    if (window.confirm('Are you sure you want to clear all trades?')) {
      clearTrades();
    }
  }, [clearTrades]);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#111827',
      padding: '24px',
      color: '#f9fafb'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '32px',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h1 style={{
            margin: '0 0 8px',
            fontSize: '32px',
            fontWeight: '700',
            background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Real-Time Trading Dashboard
          </h1>
          <p style={{
            margin: 0,
            fontSize: '14px',
            color: '#9ca3af'
          }}>
            Live market data with WebSocket streaming
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button
            onClick={handleClearTrades}
            disabled={!isConnected || trades.length === 0}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#374151',
              color: '#f9fafb',
              fontSize: '14px',
              fontWeight: '500',
              cursor: isConnected && trades.length > 0 ? 'pointer' : 'not-allowed',
              opacity: isConnected && trades.length > 0 ? 1 : 0.5,
              transition: 'all 0.2s'
            }}
          >
            Clear Trades
          </button>
          <ConnectionStatus status={connectionStatus} />
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'flex',
        gap: '16px',
        marginBottom: '24px',
        flexWrap: 'wrap'
      }}>
        <StatsCard
          title="Total Trades"
          value={stats.totalTrades}
          subtitle="Live updates"
          icon="📊"
        />
        <StatsCard
          title="Total Volume"
          value={stats.totalVolume.toLocaleString()}
          subtitle="Shares traded"
          icon="📈"
        />
        <StatsCard
          title="Avg Price"
          value={`$${stats.avgPrice}`}
          subtitle="Across all trades"
          icon="💰"
        />
        <StatsCard
          title="Active Symbols"
          value={SYMBOLS.length}
          subtitle="Tracked stocks"
          icon="🎯"
        />
      </div>

      {/* Charts */}
      {marketSummary.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
          gap: '24px',
          marginBottom: '24px'
        }}>
          <LiveLineChart marketSummary={marketSummary} />
          <PriceChart marketSummary={marketSummary} />
        </div>
      )}

      {/* Trade List */}
      <div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <h2 style={{
            margin: 0,
            fontSize: '20px',
            fontWeight: '600'
          }}>
            Live Trades
          </h2>
          <SymbolFilter
            selectedSymbol={selectedSymbol}
            onSymbolChange={handleSymbolChange}
            symbols={SYMBOLS}
          />
        </div>
        <TradeList trades={trades} filter={selectedSymbol} />
      </div>

      {/* Footer */}
      <div style={{
        marginTop: '32px',
        padding: '16px',
        textAlign: 'center',
        color: '#6b7280',
        fontSize: '14px',
        borderTop: '1px solid #374151'
      }}>
        Built with React + Feathers.js + Socket.io | Real-time WebSocket Connection
      </div>

      {/* CSS for pulse animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
