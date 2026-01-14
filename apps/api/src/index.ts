import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import 'dotenv/config';

// Ensure critical secrets are set in the environment before starting
const JWT_SECRET = process.env.JWT_SECRET || process.env.BETTER_AUTH_SECRET;
if (!JWT_SECRET) {
    console.error('ERROR: Missing JWT secret. Set the JWT_SECRET environment variable.');
    process.exit(1);
}

import { classificationsRouter, statisticsRouter, systemRouter, authRouter } from './routes/index.js';
import { setupWebSocket } from './websocket/index.js';

const app = express();
const httpServer = createServer(app);
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Allow larger payloads for images

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRouter);
app.use('/api/classifications', classificationsRouter);
app.use('/api/statistics', statisticsRouter);
app.use('/api/system', systemRouter);

// WebSocket setup for live classification
const io = setupWebSocket(httpServer);

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('[Error]', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
});

// Start server
httpServer.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🌿 SampahIsasi API Server                               ║
║                                                           ║
║   REST API:    http://localhost:${PORT}                      ║
║   WebSocket:   ws://localhost:${PORT}                        ║
║                                                           ║
║   Endpoints:                                              ║
║   - GET  /health                                          ║
║   - GET  /api/classifications                             ║
║   - POST /api/classifications                             ║
║   - GET  /api/statistics/summary                          ║
║   - GET  /api/statistics/weekly                           ║
║   - GET  /api/system/status                               ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);
});

export { app, httpServer, io };
