import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const LiveLineChart = ({ marketSummary }) => {
  // Transform data for chart
  const chartData = useMemo(() => {
    return marketSummary.map(stock => ({
      name: stock.symbol,
      price: stock.price,
      change: stock.changePercent
    }));
  }, [marketSummary]);

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div style={{
          backgroundColor: '#1f2937',
          border: '1px solid #374151',
          borderRadius: '8px',
          padding: '12px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)'
        }}>
          <p style={{ margin: '0 0 8px', fontWeight: '600', color: '#f9fafb' }}>
            {data.name}
          </p>
          <p style={{ margin: '0 0 4px', fontSize: '14px', color: '#e5e7eb' }}>
            Price: ${data.price.toFixed(2)}
          </p>
          <p style={{
            margin: 0,
            fontSize: '14px',
            color: data.change >= 0 ? '#10b981' : '#ef4444'
          }}>
            Change: {data.change >= 0 ? '+' : ''}{data.change}%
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
        Live Market Prices
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="name"
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ color: '#9ca3af' }} />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6', r: 4 }}
            activeDot={{ r: 6 }}
            animationDuration={300}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default React.memo(LiveLineChart);
