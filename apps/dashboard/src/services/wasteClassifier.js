import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';

// Map COCO-SSD classes to Waste Type
const WASTE_CATEGORIES = {
    // Organic (Food, Plants)
    'banana': 'Organic',
    'apple': 'Organic',
    'sandwich': 'Organic',
    'orange': 'Organic',
    'broccoli': 'Organic',
    'carrot': 'Organic',
    'hot dog': 'Organic',
    'pizza': 'Organic',
    'donut': 'Organic',
    'cake': 'Organic',
    'potted plant': 'Organic',

    // Inorganic (Plastic, Glass, Metal, Electronics)
    'bottle': 'Inorganic',
    'cup': 'Inorganic',
    'wine glass': 'Inorganic',
    'fork': 'Inorganic',
    'knife': 'Inorganic',
    'spoon': 'Inorganic',
    'bowl': 'Inorganic',
    'can': 'Inorganic', // Note: 'can' isn't a standard COCO class but often misidentified or similar to cup/bottle
    'cell phone': 'Inorganic',
    'mouse': 'Inorganic',
    'remote': 'Inorganic',
    'keyboard': 'Inorganic',
    'laptop': 'Inorganic',
    'scissors': 'Inorganic',
    'toothbrush': 'Inorganic',
    'book': 'Inorganic',
    'vase': 'Inorganic',
    'clock': 'Inorganic'
};

class WasteClassifier {
    constructor() {
        this.model = null;
        this.isLoading = false;
        this.isReady = false;
    }

    async loadModel() {
        if (this.model || this.isLoading) return;

        try {
            console.log('[Classifier] Loading COCO-SSD model...');
            this.isLoading = true;

            // Set backend to WebGL for better performance
            await tf.setBackend('webgl');
            await tf.ready();

            this.model = await cocoSsd.load();
            this.isReady = true;
            console.log('[Classifier] Model loaded successfully');
        } catch (error) {
            console.error('[Classifier] Failed to load model:', error);
            // Fallback to CPU if WebGL fails
            if (tf.getBackend() !== 'cpu') {
                console.log('[Classifier] Retrying with CPU backend...');
                await tf.setBackend('cpu');
                await this.loadModel();
            }
        } finally {
            this.isLoading = false;
        }
    }

    async classify(imageElement) {
        if (!this.model) {
            if (!this.isLoading) await this.loadModel();
            if (!this.model) throw new Error('Model not loaded');
        }

        const funcStartTime = performance.now();

        // Detect objects
        const predictions = await this.model.detect(imageElement);
        const processingTime = Math.round(performance.now() - funcStartTime);

        console.log('[Classifier] Detections:', predictions);

        if (!predictions || predictions.length === 0) {
            return {
                type: 'Unsure',
                subClass: 'Unknown',
                confidence: 0,
                processingTime
            };
        }

        // Get the prediction with highest confidence
        const bestPrediction = predictions.reduce((prev, current) =>
            (current.score > prev.score) ? current : prev
        );

        const subClass = bestPrediction.class;
        const confidence = Math.round(bestPrediction.score * 100);

        // Determine waste type
        let type = WASTE_CATEGORIES[subClass.toLowerCase()];

        // Default logic if not in our specific map
        if (!type) {
            // General heuristics based on standard COCO classes
            if (['person', 'cat', 'dog', 'bird', 'horse', 'sheep', 'cow', 'elephant', 'bear', 'zebra', 'giraffe'].includes(subClass)) {
                type = 'Organic'; // Living things
            } else {
                type = 'Inorganic'; // Most other manufactured objects
            }
        }

        return {
            type,
            subClass: subClass.charAt(0).toUpperCase() + subClass.slice(1),
            confidence,
            processingTime,
            bbox: bestPrediction.bbox // [x, y, width, height]
        };
    }
}

export const wasteClassifier = new WasteClassifier();
