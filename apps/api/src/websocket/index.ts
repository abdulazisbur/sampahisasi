import { Server as SocketServer } from 'socket.io';
import { Server as HttpServer } from 'http';
import { classificationService } from '../services/classification.service.js';

interface FrameData {
    image: string; // Base64 encoded image
    timestamp?: number;
}

interface ClassificationResult {
    type: 'Organic' | 'Inorganic';
    subClass: string;
    confidence: number;
    processingTime: number;
}

// Mock AI classifier (replace with actual TensorFlow.js or API call)
async function classifyImage(imageBase64: string): Promise<ClassificationResult> {
    // Simulate AI processing time
    const startTime = Date.now();
    await new Promise((resolve) => setTimeout(resolve, 50 + Math.random() * 100));

    // Mock classification (replace with actual AI model)
    const types: Array<'Organic' | 'Inorganic'> = ['Organic', 'Inorganic'];
    const organicItems = ['Banana Peel', 'Apple Core', 'Leaf', 'Food Waste'];
    const inorganicItems = ['Plastic Bottle', 'Soda Can', 'Glass', 'Metal'];

    const type = types[Math.floor(Math.random() * 2)];
    const items = type === 'Organic' ? organicItems : inorganicItems;
    const subClass = items[Math.floor(Math.random() * items.length)];
    const confidence = 85 + Math.random() * 15;

    return {
        type,
        subClass,
        confidence: Math.round(confidence * 100) / 100,
        processingTime: Date.now() - startTime,
    };
}

export function setupWebSocket(httpServer: HttpServer) {
    const io = new SocketServer(httpServer, {
        cors: {
            origin: '*',
            methods: ['GET', 'POST'],
        },
    });

    io.on('connection', (socket) => {
        console.log(`[WebSocket] Client connected: ${socket.id}`);

        // Handle incoming frames for classification
        socket.on('frame', async (data: any) => {
            try {
                let result;

                // Use client-side result if provided, otherwise mock it
                if (data.clientResult) {
                    result = data.clientResult;
                    // Ensure processingTime is set
                    if (!result.processingTime) result.processingTime = 0;
                } else {
                    result = await classifyImage(data.image);
                }

                // Save to database
                await classificationService.create({
                    itemName: result.subClass,
                    wasteType: result.type,
                    confidence: result.confidence,
                    imageUrl: data.image.substring(0, 100) + '...', // Truncate for storage
                    processingTimeMs: result.processingTime,
                });

                // Send result back to client
                socket.emit('classification', result);

                // Get updated stats and broadcast to all clients
                const summary = await classificationService.getTodaySummary();
                io.emit('stats_update', summary);
            } catch (error) {
                console.error('[WebSocket] Error processing frame:', error);
                socket.emit('error', { message: 'Failed to process frame', code: 'PROCESSING_ERROR' });
            }
        });

        // Handle disconnect
        socket.on('disconnect', () => {
            console.log(`[WebSocket] Client disconnected: ${socket.id}`);
        });
    });

    console.log('[WebSocket] Server initialized');
    return io;
}
