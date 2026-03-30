import React from 'react';

const SymbolFilter = ({ selectedSymbol, onSymbolChange, symbols }) => {
  return (
    <div style={{
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
      alignItems: 'center'
    }}>
      <span style={{
        fontSize: '14px',
        fontWeight: '500',
        color: '#9ca3af',
        marginRight: '8px'
      }}>
        Filter by:
      </span>
      <button
        onClick={() => onSymbolChange('ALL')}
        style={{
          padding: '8px 16px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: selectedSymbol === 'ALL' ? '#3b82f6' : '#374151',
          color: '#f9fafb',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}
      >
        ALL
      </button>
      {symbols.map(symbol => (
        <button
          key={symbol}
          onClick={() => onSymbolChange(symbol)}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: selectedSymbol === symbol ? '#3b82f6' : '#374151',
            color: '#f9fafb',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          {symbol}
        </button>
      ))}
    </div>
  );
};

export default React.memo(SymbolFilter);
