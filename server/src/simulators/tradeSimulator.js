// Trade Simulator - Generates realistic trading data
class TradeSimulator {
  constructor() {
    this.symbols = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'AMD'];
    this.basePrice = {
      AAPL: 175.50,
      GOOGL: 140.30,
      MSFT: 380.20,
      AMZN: 155.80,
      TSLA: 245.60,
      META: 485.90,
      NVDA: 875.40,
      AMD: 165.30
    };
    this.currentPrices = { ...this.basePrice };
  }

  // Generate a single realistic trade
  generateTrade() {
    const symbol = this.symbols[Math.floor(Math.random() * this.symbols.length)];
    const currentPrice = this.currentPrices[symbol];

    // Simulate price movement (±0.5%)
    const priceChange = (Math.random() - 0.5) * currentPrice * 0.01;
    const newPrice = parseFloat((currentPrice + priceChange).toFixed(2));
    this.currentPrices[symbol] = newPrice;

    // Generate volume between 100-10000 shares
    const volume = Math.floor(Math.random() * 9900) + 100;

    // Random trade type (buy/sell weighted 50/50)
    const type = Math.random() > 0.5 ? 'BUY' : 'SELL';

    // Calculate change percentage
    const changePercent = parseFloat((((newPrice - this.basePrice[symbol]) / this.basePrice[symbol]) * 100).toFixed(2));

    return {
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      symbol,
      price: newPrice,
      volume,
      type,
      timestamp: Date.now(),
      changePercent,
      total: parseFloat((newPrice * volume).toFixed(2))
    };
  }

  // Generate market summary data
  getMarketSummary() {
    return this.symbols.map(symbol => {
      const currentPrice = this.currentPrices[symbol];
      const basePrice = this.basePrice[symbol];
      const changePercent = parseFloat((((currentPrice - basePrice) / basePrice) * 100).toFixed(2));

      return {
        symbol,
        price: currentPrice,
        change: parseFloat((currentPrice - basePrice).toFixed(2)),
        changePercent,
        volume: Math.floor(Math.random() * 1000000) + 100000,
        high: parseFloat((currentPrice * 1.02).toFixed(2)),
        low: parseFloat((currentPrice * 0.98).toFixed(2))
      };
    });
  }

  // Reset prices to base
  reset() {
    this.currentPrices = { ...this.basePrice };
  }
}

module.exports = TradeSimulator;
