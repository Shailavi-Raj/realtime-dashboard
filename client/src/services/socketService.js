import io from 'socket.io-client';
import feathers from '@feathersjs/client';

class SocketService {
  constructor() {
    this.socket = null;
    this.app = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 10;
    this.reconnectDelay = 1000;
    this.listeners = new Map();
    this.connectionStatus = 'disconnected';
    this.statusCallbacks = [];
  }

  // Initialize Socket.io connection with reconnection logic
  connect(url = 'http://localhost:3030') {
    if (this.socket && this.socket.connected) {
      console.log('Already connected');
      return this.app;
    }

    this.socket = io(url, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: this.reconnectDelay,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: this.maxReconnectAttempts
    });

    // Create Feathers client
    this.app = feathers();
    this.app.configure(feathers.socketio(this.socket));

    // Connection event handlers
    this.socket.on('connect', () => {
      console.log('✅ Connected to server');
      this.reconnectAttempts = 0;
      this.updateStatus('connected');
    });

    this.socket.on('disconnect', (reason) => {
      console.log('❌ Disconnected:', reason);
      this.updateStatus('disconnected');
    });

    this.socket.on('reconnect_attempt', (attemptNumber) => {
      console.log(`🔄 Reconnection attempt ${attemptNumber}...`);
      this.reconnectAttempts = attemptNumber;
      this.updateStatus('reconnecting');
    });

    this.socket.on('reconnect', (attemptNumber) => {
      console.log(`✅ Reconnected after ${attemptNumber} attempts`);
      this.reconnectAttempts = 0;
      this.updateStatus('connected');
    });

    this.socket.on('reconnect_error', (error) => {
      console.error('❌ Reconnection error:', error.message);
    });

    this.socket.on('reconnect_failed', () => {
      console.error('❌ Reconnection failed after max attempts');
      this.updateStatus('failed');
    });

    this.socket.on('connect_error', (error) => {
      console.error('❌ Connection error:', error.message);
      this.updateStatus('error');
    });

    return this.app;
  }

  // Update connection status and notify callbacks
  updateStatus(status) {
    this.connectionStatus = status;
    this.statusCallbacks.forEach(callback => callback(status));
  }

  // Subscribe to connection status changes
  onStatusChange(callback) {
    this.statusCallbacks.push(callback);
    // Immediately call with current status
    callback(this.connectionStatus);

    // Return unsubscribe function
    return () => {
      this.statusCallbacks = this.statusCallbacks.filter(cb => cb !== callback);
    };
  }

  // Listen to specific events
  on(event, callback) {
    if (!this.socket) {
      console.error('Socket not initialized. Call connect() first.');
      return;
    }

    // Store listener reference for cleanup
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);

    this.socket.on(event, callback);
  }

  // Remove event listener
  off(event, callback) {
    if (!this.socket) return;

    this.socket.off(event, callback);

    // Clean up listener reference
    if (this.listeners.has(event)) {
      const listeners = this.listeners.get(event).filter(cb => cb !== callback);
      if (listeners.length === 0) {
        this.listeners.delete(event);
      } else {
        this.listeners.set(event, listeners);
      }
    }
  }

  // Emit events to server
  emit(event, data) {
    if (!this.socket || !this.socket.connected) {
      console.warn('Cannot emit - socket not connected');
      return;
    }
    this.socket.emit(event, data);
  }

  // Get connection status
  getStatus() {
    return this.connectionStatus;
  }

  // Check if connected
  isConnected() {
    return this.socket && this.socket.connected;
  }

  // Disconnect
  disconnect() {
    if (this.socket) {
      // Clean up all listeners
      this.listeners.forEach((callbacks, event) => {
        callbacks.forEach(callback => {
          this.socket.off(event, callback);
        });
      });
      this.listeners.clear();

      this.socket.disconnect();
      this.socket = null;
      this.app = null;
      this.updateStatus('disconnected');
    }
  }
}

// Export singleton instance
export default new SocketService();
