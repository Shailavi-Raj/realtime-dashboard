import React from 'react';

const TradeRow = ({ trade, style }) => {
  const getTypeColor = (type) => {
    return type === 'BUY' ? '#10b981' : '#ef4444';
  };

  const getChangeColor = (changePercent) => {
    if (changePercent > 0) return '#10b981';
    if (changePercent < 0) return '#ef4444';
    return '#6b7280';
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  return (
    <div style={{
      ...style,
      display: 'flex',
      alignItems: 'center',
      padding: '12px 16px',
      backgroundColor: '#1f2937',
      borderBottom: '1px solid #374151',
      gap: '16px'
    }}>
      <div style={{ flex: '0 0 80px', fontWeight: '600', color: '#f9fafb' }}>
        {trade.symbol}
      </div>
      <div style={{
        flex: '0 0 60px',
        fontSize: '12px',
        fontWeight: '600',
        color: getTypeColor(trade.type),
        textTransform: 'uppercase'
      }}>
        {trade.type}
      </div>
      <div style={{ flex: '0 0 100px', fontFamily: 'monospace', color: '#e5e7eb' }}>
        ${trade.price.toFixed(2)}
      </div>
      <div style={{ flex: '0 0 80px', color: '#9ca3af', fontSize: '14px' }}>
        {trade.volume.toLocaleString()}
      </div>
      <div style={{
        flex: '0 0 80px',
        color: getChangeColor(trade.changePercent),
        fontWeight: '600',
        fontSize: '14px'
      }}>
        {trade.changePercent > 0 ? '+' : ''}{trade.changePercent}%
      </div>
      <div style={{ flex: '0 0 120px', fontFamily: 'monospace', color: '#9ca3af', fontSize: '13px' }}>
        ${trade.total.toLocaleString()}
      </div>
      <div style={{ flex: '1', color: '#6b7280', fontSize: '12px', textAlign: 'right' }}>
        {formatTime(trade.timestamp)}
      </div>
    </div>
  );
};

// Memoize TradeRow - only re-render if trade data changes
// This is CRITICAL for performance with high-frequency updates
export default React.memo(TradeRow, (prevProps, nextProps) => {
  return prevProps.trade.id === nextProps.trade.id;
});
