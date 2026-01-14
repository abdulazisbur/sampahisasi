import { useState, useEffect, useCallback, useRef } from 'react';
import { connectSocket, disconnectSocket } from '../services/socket';
import { wasteClassifier } from '../services/wasteClassifier';

export function useClassification() {
    const [isConnected, setIsConnected] = useState(false);
    const [lastResult, setLastResult] = useState(null);
    const [todayStats, setTodayStats] = useState({ total: 0, organic: 0, inorganic: 0 });
    const [isProcessing, setIsProcessing] = useState(false);
    const [detectionMode, setDetectionMode] = useState('manual'); // 'manual' | 'auto'
    const [autoDetectInterval, setAutoDetectInterval] = useState(2000); // ms

    const socketRef = useRef(null);
    const autoDetectTimerRef = useRef(null);
    const isLoopRunning = useRef(false);

    // Initialize socket and classifier
    useEffect(() => {
        const socket = connectSocket();
        socketRef.current = socket;

        // Preload model
        wasteClassifier.loadModel().catch(console.error);

        socket.on('connect', () => {
            console.log('[WebSocket] Connected');
            setIsConnected(true);
        });

        socket.on('disconnect', () => {
            console.log('[WebSocket] Disconnected');
            setIsConnected(false);
        });

        socket.on('classification', (result) => {
            // We rely on client-side classification mostly, but update stats from server
            console.log('[WebSocket] Sever confirmed result:', result);
            // Optional: consistency check or just ignore if we trust client
        });

        socket.on('stats_update', (stats) => {
            console.log('[WebSocket] Stats update:', stats);
            setTodayStats(stats);
        });

        socket.on('error', (error) => {
            console.error('[WebSocket] Error:', error);
            setIsProcessing(false);
        });

        return () => {
            stopAutoDetect();
            disconnectSocket();
        };
    }, []);

    // Handle Auto Mode Logic
    useEffect(() => {
        if (detectionMode === 'auto' && isConnected) {
            startAutoDetect();
        } else {
            stopAutoDetect();
        }
    }, [detectionMode, isConnected, autoDetectInterval]);

    const startAutoDetect = () => {
        if (isLoopRunning.current) return;
        isLoopRunning.current = true;
        console.log('[AutoDetect] Started');

        // Timer loop is handled by the page component calling captureFrame periodically
        // OR we can export a trigger function. 
        // Better approach: The Page owns the video stream/canvas, so it should drive the loop.
        // We just provide the state/mode.
    };

    const stopAutoDetect = () => {
        isLoopRunning.current = false;
        if (autoDetectTimerRef.current) {
            clearInterval(autoDetectTimerRef.current);
            autoDetectTimerRef.current = null;
        }
        console.log('[AutoDetect] Stopped');
    };

    const processFrame = useCallback(async (imageBase64, imageElement) => {
        if (isProcessing && detectionMode === 'manual') return; // Debounce manual clicks

        setIsProcessing(true);

        try {
            // 1. Client-side Classification
            let clientResult = null;
            if (imageElement) {
                clientResult = await wasteClassifier.classify(imageElement);
                setLastResult(clientResult);
            }

            // 2. Send to Backend (for history/stats)
            if (socketRef.current && socketRef.current.connected) {
                socketRef.current.emit('frame', {
                    image: imageBase64,
                    clientResult: clientResult, // Send our result so backend uses it
                    timestamp: Date.now()
                });
            }
        } catch (error) {
            console.error('Processing error:', error);
        } finally {
            setIsProcessing(false);
        }
    }, [isProcessing, detectionMode]);

    return {
        isConnected,
        isProcessing,
        lastResult,
        todayStats,
        detectionMode,
        setDetectionMode,
        autoDetectInterval,
        setAutoDetectInterval,
        processFrame,
    };
}
