const app = require('./app');
const port = process.env.PORT || 3030;

// Start the server
const server = app.listen(port);

server.on('listening', () => {
  console.log('');
  console.log('🚀 Real-Time Trading Dashboard Server');
  console.log('=====================================');
  console.log(`📡 Server running on http://localhost:${port}`);
  console.log(`🔌 Socket.io endpoint: ws://localhost:${port}`);
  console.log(`💚 Health check: http://localhost:${port}/health`);
  console.log('');
  console.log('Waiting for client connections...');
  console.log('');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});
