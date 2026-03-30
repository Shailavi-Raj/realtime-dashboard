import { useEffect, useState, useCallback, useRef } from 'react';
import socketService from '../services/socketService';

/**
 * Custom hook for managing real-time trade data
 * Implements performance optimizations and efficient state updates
 */
export const useRealtimeData = () => {
  const [trades, setTrades] = useState([]);
  const [marketSummary, setMarketSummary] = useState([]);
  const [stats, setStats] = useState({
    totalTrades: 0,
    totalVolume: 0,
    avgPrice: 0
  });

  // Use ref to track trades without causing re-renders
  const tradesRef = useRef([]);
  const MAX_TRADES = 100; // Keep only last 100 trades for performance

  // Handle new trade - optimized with useCallback
  const handleNewTrade = useCallback((trade) => {
    setTrades(prevTrades => {
      const newTrades = [trade, ...prevTrades].slice(0, MAX_TRADES);
      tradesRef.current = newTrades;

      // Update stats
      const totalVolume = newTrades.reduce((sum, t) => sum + t.volume, 0);
      const avgPrice = newTrades.reduce((sum, t) => sum + t.price, 0) / newTrades.length;

      setStats({
        totalTrades: newTrades.length,
        totalVolume,
        avgPrice: parseFloat(avgPrice.toFixed(2))
      });

      return newTrades;
    });
  }, []);

  // Handle market summary update
  const handleMarketSummary = useCallback((summary) => {
    setMarketSummary(summary);
  }, []);

  useEffect(() => {
    // Subscribe to real-time events
    socketService.on('new-trade', handleNewTrade);
    socketService.on('market-summary', handleMarketSummary);

    // Cleanup on unmount
    return () => {
      socketService.off('new-trade', handleNewTrade);
      socketService.off('market-summary', handleMarketSummary);
    };
  }, [handleNewTrade, handleMarketSummary]);

  // Clear all trades
  const clearTrades = useCallback(() => {
    setTrades([]);
    tradesRef.current = [];
    setStats({
      totalTrades: 0,
      totalVolume: 0,
      avgPrice: 0
    });
  }, []);

  return {
    trades,
    marketSummary,
    stats,
    clearTrades
  };
};
