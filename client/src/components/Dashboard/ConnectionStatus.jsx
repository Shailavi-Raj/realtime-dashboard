import React from 'react';

const ConnectionStatus = ({ status }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'connected':
        return '#10b981'; // green
      case 'reconnecting':
        return '#f59e0b'; // orange
      case 'disconnected':
      case 'error':
      case 'failed':
        return '#ef4444'; // red
      default:
        return '#6b7280'; // gray
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'connected':
        return 'Connected';
      case 'reconnecting':
        return 'Reconnecting...';
      case 'disconnected':
        return 'Disconnected';
      case 'error':
        return 'Connection Error';
      case 'failed':
        return 'Connection Failed';
      default:
        return 'Unknown';
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 16px',
      backgroundColor: '#1f2937',
      borderRadius: '8px',
      border: '1px solid #374151'
    }}>
      <div style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: getStatusColor(),
        animation: status === 'reconnecting' ? 'pulse 2s infinite' : 'none'
      }} />
      <span style={{
        fontSize: '14px',
        color: '#e5e7eb',
        fontWeight: '500'
      }}>
        {getStatusText()}
      </span>
    </div>
  );
};

export default React.memo(ConnectionStatus);
