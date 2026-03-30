import React, { useMemo } from 'react';
import { FixedSizeList as List } from 'react-window';
import TradeRow from './TradeRow';

const TradeList = ({ trades, filter }) => {
  // Filter trades based on selected symbol
  const filteredTrades = useMemo(() => {
    if (!filter || filter === 'ALL') {
      return trades;
    }
    return trades.filter(trade => trade.symbol === filter);
  }, [trades, filter]);

  // Render function for react-window virtualized list
  const Row = ({ index, style }) => {
    const trade = filteredTrades[index];
    return <TradeRow trade={trade} style={style} />;
  };

  return (
    <div style={{
      backgroundColor: '#111827',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid #374151'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '16px',
        backgroundColor: '#1f2937',
        borderBottom: '1px solid #374151',
        gap: '16px',
        fontSize: '12px',
        fontWeight: '600',
        color: '#9ca3af',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        <div style={{ flex: '0 0 80px' }}>Symbol</div>
        <div style={{ flex: '0 0 60px' }}>Type</div>
        <div style={{ flex: '0 0 100px' }}>Price</div>
        <div style={{ flex: '0 0 80px' }}>Volume</div>
        <div style={{ flex: '0 0 80px' }}>Change</div>
        <div style={{ flex: '0 0 120px' }}>Total</div>
        <div style={{ flex: '1', textAlign: 'right' }}>Time</div>
      </div>

      {filteredTrades.length === 0 ? (
        <div style={{
          padding: '40px',
          textAlign: 'center',
          color: '#6b7280',
          fontSize: '14px'
        }}>
          No trades yet. Waiting for data...
        </div>
      ) : (
        <List
          height={400}
          itemCount={filteredTrades.length}
          itemSize={50}
          width="100%"
        >
          {Row}
        </List>
      )}
    </div>
  );
};

export default React.memo(TradeList);
