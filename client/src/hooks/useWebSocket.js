import { useEffect, useState } from 'react';
import socketService from '../services/socketService';

/**
 * Custom hook for managing WebSocket connection
 * Handles connection status, reconnection, and cleanup
 */
export const useWebSocket = () => {
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Connect to server
    socketService.connect();

    // Subscribe to status changes
    const unsubscribe = socketService.onStatusChange((status) => {
      setConnectionStatus(status);
      setIsConnected(status === 'connected');
    });

    // Cleanup on unmount
    return () => {
      unsubscribe();
    };
  }, []);

  return {
    connectionStatus,
    isConnected,
    socket: socketService
  };
};
