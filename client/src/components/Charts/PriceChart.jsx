import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

const PriceChart = ({ marketSummary }) => {
  // Transform data for chart
  const chartData = useMemo(() => {
    return marketSummary.map(stock => ({
      name: stock.symbol,
      changePercent: stock.changePercent
    }));
  }, [marketSummary]);

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div style={{
          backgroundColor: '#1f2937',
          border: '1px solid #374151',
          borderRadius: '8px',
          padding: '12px'
        }}>
          <p style={{ margin: '0 0 4px', fontWeight: '600', color: '#f9fafb' }}>
            {data.payload.name}
          </p>
          <p style={{
            margin: 0,
            fontSize: '14px',
            color: data.value >= 0 ? '#10b981' : '#ef4444',
            fontWeight: '600'
          }}>
            {data.value >= 0 ? '+' : ''}{data.value.toFixed(2)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{
      backgroundColor: '#1f2937',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid #374151'
    }}>
      <h3 style={{
        margin: '0 0 20px',
        fontSize: '16px',
        fontWeight: '600',
        color: '#f9fafb'
      }}>
        Price Change %
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="name"
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="changePercent" radius={[8, 8, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.changePercent >= 0 ? '#10b981' : '#ef4444'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default React.memo(PriceChart);
