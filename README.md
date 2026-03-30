# 📊 Real-Time Trading Dashboard

A high-performance, production-ready dashboard for monitoring live trading data with WebSocket streaming. Built with React.js, Feathers.js, and Socket.io.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.2-blue)
![Node](https://img.shields.io/badge/Node-16%2B-green)

## 🎯 Overview

This project demonstrates enterprise-level real-time data streaming with advanced performance optimizations. It simulates a live trading environment where data updates every 300-800ms, showcasing WebSocket reliability, React performance patterns, and scalable architecture.

## ✨ Key Features

### 🚀 Real-Time Capabilities
- **Live Data Streaming**: WebSocket-based real-time trade updates
- **Auto-Reconnection**: Exponential backoff retry logic for connection failures
- **Connection Status**: Visual indicators for connection health
- **Heartbeat Monitoring**: Automatic ping/pong for connection validation

### ⚡ Performance Optimizations
- **React.memo()**: Preventing unnecessary re-renders of components
- **useMemo() & useCallback()**: Memoizing expensive calculations
- **Virtualized Lists**: Using react-window for 1000+ trades
- **Throttling**: Controlled update frequency for high-velocity data
- **Efficient State Management**: Refs for non-render-critical data

### 📈 Rich Visualizations
- **Live Line Chart**: Real-time price movements across symbols
- **Change Percentage Chart**: Visual representation of gainers/losers
- **Trade List**: Virtualized scrolling with color-coded buy/sell indicators
- **Stats Dashboard**: Aggregated metrics (volume, avg price, trade count)

### 🎨 User Experience
- **Symbol Filtering**: Filter trades by specific stock symbols
- **Dark Theme**: Modern, eye-friendly interface
- **Responsive Design**: Works on desktop and tablet
- **Clear UI Feedback**: Loading states, errors, and status indicators

## 🏗 Architecture

```
realtime-dashboard/
├── client/                    # React Frontend (Vite)
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Dashboard/    # Main dashboard & stats
│   │   │   ├── Charts/       # Recharts visualizations
│   │   │   ├── Filters/      # Symbol filtering
│   │   │   └── TradeList/    # Virtualized trade list
│   │   ├── hooks/            # Custom React hooks
│   │   │   ├── useWebSocket.js        # WebSocket connection management
│   │   │   ├── useRealtimeData.js     # Real-time data handling
│   │   │   └── useThrottle.js         # Performance throttling
│   │   └── services/
│   │       └── socketService.js       # Socket.io client with reconnection
│   └── package.json
│
└── server/                    # Node.js Backend (Feathers.js)
    ├── src/
    │   ├── simulators/       # Trade data generation
    │   ├── channels/         # Socket.io event handling
    │   ├── app.js           # Feathers app configuration
    │   └── index.js         # Server entry point
    └── package.json
```

## 🛠 Tech Stack

### Frontend
- **React 18.2** - UI framework with hooks
- **Vite** - Fast build tool and dev server
- **Socket.io Client** - WebSocket communication
- **Feathers Client** - REST/WebSocket client
- **Recharts** - Data visualization library
- **react-window** - Virtualized list rendering

### Backend
- **Node.js** - JavaScript runtime
- **Feathers.js** - Real-time framework
- **Socket.io** - WebSocket server
- **Express** - HTTP server
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Modern web browser

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Shailavi-Raj/realtime-dashboard.git
cd realtime-dashboard
```

2. **Install server dependencies**
```bash
cd server
npm install
```

3. **Install client dependencies**
```bash
cd ../client
npm install
```

### Running the Application

1. **Start the backend server** (in `server/` directory)
```bash
npm run dev
```
Server will run on `http://localhost:3030`

2. **Start the frontend** (in `client/` directory, new terminal)
```bash
npm run dev
```
Client will run on `http://localhost:3000`

3. **Open your browser**
Navigate to `http://localhost:3000`

You should see live trading data streaming immediately!

## 📊 How It Works

### Data Flow

```
TradeSimulator → Feathers.js → Socket.io → React Client → UI Update
     (300-800ms)    (Emit)      (Broadcast)  (useEffect)   (Memoized)
```

1. **Server-Side**: TradeSimulator generates realistic trade data every 300-800ms
2. **Broadcasting**: Feathers channels emit events to all connected clients
3. **Client Reception**: socketService receives and queues data
4. **State Update**: Custom hooks update React state efficiently
5. **Optimized Rendering**: Memoized components re-render only when necessary

### Performance Techniques

#### 1. Component Memoization
```javascript
export default React.memo(TradeRow, (prevProps, nextProps) => {
  return prevProps.trade.id === nextProps.trade.id;
});
```

#### 2. Hook Optimization
```javascript
const handleNewTrade = useCallback((trade) => {
  setTrades(prev => [trade, ...prev].slice(0, 100));
}, []);
```

#### 3. Virtualized Rendering
```javascript
<FixedSizeList
  height={400}
  itemCount={trades.length}
  itemSize={50}
>
  {Row}
</FixedSizeList>
```

## 🔒 WebSocket Reliability

### Auto-Reconnection Strategy
- Automatic reconnection attempts with exponential backoff
- Maximum 10 retry attempts
- Delay increases: 1s → 2s → 4s → 5s (max)
- Visual status indicators for connection state

### Connection States
- **Connected**: Green indicator, data flowing
- **Reconnecting**: Orange indicator, attempting reconnect
- **Disconnected**: Red indicator, no connection
- **Error**: Red indicator, connection failed

## 📈 Simulated Data

The dashboard simulates 8 major stocks:
- **AAPL** (Apple)
- **GOOGL** (Google)
- **MSFT** (Microsoft)
- **AMZN** (Amazon)
- **TSLA** (Tesla)
- **META** (Meta)
- **NVDA** (NVIDIA)
- **AMD** (AMD)

Prices fluctuate ±0.5% per update, creating realistic market movement.

## 🎨 UI Features

- **Stats Cards**: Real-time aggregated metrics
- **Live Charts**: Visualize price movements and changes
- **Trade List**: Scrollable history with virtualization
- **Symbol Filter**: Focus on specific stocks
- **Connection Status**: Always visible WebSocket state
- **Dark Theme**: Optimized for extended viewing

## 🔧 Configuration

### Server Port
Change in `server/src/index.js`:
```javascript
const port = process.env.PORT || 3030;
```

### Client WebSocket URL
Change in `client/src/services/socketService.js`:
```javascript
connect(url = 'http://localhost:3030')
```

### Data Update Frequency
Change in `server/src/channels/realtime.channels.js`:
```javascript
setInterval(() => {
  const trade = tradeSimulator.generateTrade();
  app.emit('new-trade', trade);
}, 500); // Update every 500ms
```

## 🚀 Production Deployment

### Build for Production

**Frontend**:
```bash
cd client
npm run build
```

**Backend**:
```bash
cd server
npm start
```

### Environment Variables
- `PORT`: Server port (default: 3030)
- `NODE_ENV`: Environment (development/production)

## 🧪 Testing

### Test WebSocket Connection
Open browser console and check for:
```
✅ Connected to server
```

### Monitor Performance
Use React DevTools Profiler to verify:
- Minimal re-renders
- Fast update cycles
- Efficient memory usage

## 📚 Learning Outcomes

This project demonstrates:
- ✅ Real-time WebSocket implementation
- ✅ React performance optimization patterns
- ✅ Feathers.js real-time channels
- ✅ Scalable frontend architecture
- ✅ Error handling and reconnection logic
- ✅ Production-ready code structure

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

MIT License - feel free to use this project for learning and portfolio purposes.

## 👨‍💻 Author

**Shailavi Raj**
- Tech Lead specializing in React.js and real-time systems
- GitHub: [@Shailavi-Raj](https://github.com/Shailavi-Raj)
- LinkedIn: [Shailavi Raj](https://www.linkedin.com/in/shailavi-r-96a542212/)

---

⭐ **If you found this project helpful, please consider giving it a star!**

Built with ❤️ using React, Feathers.js, and Socket.io
