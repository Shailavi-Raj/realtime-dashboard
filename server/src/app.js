const feathers = require('@feathersjs/feathers');
const express = require('@feathersjs/express');
const socketio = require('@feathersjs/socketio');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');

// Create Express app
const app = express(feathers());

// Middleware
app.use(helmet({
  contentSecurityPolicy: false
}));
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure Socket.io with CORS
app.configure(socketio({
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
}));

// Configure Express to use REST API
app.configure(express.rest());

// Configure channels for real-time events
app.configure(require('./channels/realtime.channels'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use(express.notFound());
app.use(express.errorHandler({
  logger: console
}));

// Socket.io connection handler
app.on('connection', connection => {
  // Add connection to anonymous channel (no auth required)
  app.channel('anonymous').join(connection);
});

module.exports = app;
