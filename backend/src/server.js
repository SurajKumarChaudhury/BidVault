import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import itemsRouter from './routes/items.js';
import { setupBidHandlers } from './socket/bidHandler.js';

const app = express();
const httpServer = createServer(app);

// Configure CORS for both Express and Socket.io
const corsOptions = {
    origin: process.env.FRONTEND_URL || ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
    methods: ['GET', 'POST'],
    credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());

// Initialize Socket.io with CORS
const io = new Server(httpServer, {
    cors: corsOptions,
    pingTimeout: 60000,
    pingInterval: 25000
});

// REST API Routes
app.use('/api/items', itemsRouter);

/**
 * GET /api/time
 * Returns current server time for client synchronization
 * This is critical for preventing client-side timer manipulation
 */
app.get('/api/time', (req, res) => {
    res.json({
        serverTime: Date.now(),
        serverTimeISO: new Date().toISOString()
    });
});

/**
 * GET /api/health
 * Health check endpoint for monitoring
 */
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        uptime: process.uptime(),
        timestamp: Date.now()
    });
});

// Socket.io Connection Handler
io.on('connection', (socket) => {
    console.log(`[Socket] New client connected: ${socket.id}`);

    // Send server time immediately on connection
    socket.emit('SERVER_TIME', {
        serverTime: Date.now()
    });

    // Setup bid handlers for this socket
    setupBidHandlers(io, socket);
});

// Start server
const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
    console.log(`
  ╔══════════════════════════════════════════════════════════╗
  ║                                                          ║
  ║   🔨 Live Bidding Platform - Backend Server              ║
  ║                                                          ║
  ║   REST API:    http://localhost:${PORT}/api               ║
  ║   Socket.io:   ws://localhost:${PORT}                     ║
  ║                                                          ║
  ║   Endpoints:                                             ║
  ║   • GET /api/items     - List all auction items          ║
  ║   • GET /api/items/:id - Get single item                 ║
  ║   • GET /api/time      - Server time sync                ║
  ║   • GET /api/health    - Health check                    ║
  ║                                                          ║
  ║   Socket Events:                                         ║
  ║   • BID_PLACED   - Client places a bid                   ║
  ║   • UPDATE_BID   - Server broadcasts new highest bid     ║
  ║   • BID_SUCCESS  - Confirms successful bid               ║
  ║   • BID_ERROR    - Returns error (outbid, ended, etc.)   ║
  ║                                                          ║
  ╚══════════════════════════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('[Server] SIGTERM received, shutting down gracefully...');
    io.close(() => {
        console.log('[Socket.io] All connections closed');
        httpServer.close(() => {
            console.log('[Server] HTTP server closed');
            process.exit(0);
        });
    });
});

export { app, io, httpServer };
