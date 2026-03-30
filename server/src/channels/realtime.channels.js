// Real-time channels configuration for Socket.io
const TradeSimulator = require('../simulators/tradeSimulator');

module.exports = function(app) {
  const tradeSimulator = new TradeSimulator();
  let tradeInterval = null;
  let marketInterval = null;

  // Handle new client connections
  app.on('connection', (connection) => {
    console.log('✅ New client connected:', connection.id);

    // Send initial market summary
    connection.emit('market-summary', tradeSimulator.getMarketSummary());

    // Start generating trades if not already running
    if (!tradeInterval) {
      console.log('🚀 Starting trade data stream...');

      // Generate new trade every 300-800ms (realistic fluctuation)
      tradeInterval = setInterval(() => {
        const trade = tradeSimulator.generateTrade();
        app.emit('new-trade', trade);
      }, Math.random() * 500 + 300);

      // Send market summary every 2 seconds
      marketInterval = setInterval(() => {
        app.emit('market-summary', tradeSimulator.getMarketSummary());
      }, 2000);
    }
  });

  // Handle disconnections
  app.on('disconnect', (connection) => {
    console.log('❌ Client disconnected:', connection.id);

    // Check if there are any clients still connected
    const clientCount = app.channel('anonymous').length;

    if (clientCount === 0) {
      console.log('🛑 No clients connected, stopping data stream...');
      if (tradeInterval) {
        clearInterval(tradeInterval);
        tradeInterval = null;
      }
      if (marketInterval) {
        clearInterval(marketInterval);
        marketInterval = null;
      }
    }
  });

  // Publish all events to all connected clients
  app.publish(() => {
    return app.channel('anonymous');
  });
};
