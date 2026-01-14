import { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useClassification } from '../hooks/useClassification';

const LiveClassificationPage = () => {
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [cameraActive, setCameraActive] = useState(false);
    const [stream, setStream] = useState(null);
    const [lastCapture, setLastCapture] = useState(null);

    const {
        isConnected,
        isProcessing,
        lastResult,
        todayStats,
        processFrame,
        detectionMode,
        setDetectionMode,
        autoDetectInterval,
        setAutoDetectInterval
    } = useClassification();

    // Enable camera - get stream and set state
    const enableCamera = async () => {
        console.log('[Camera] Requesting camera access...');
        try {
            let mediaStream;
            try {
                mediaStream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment', width: 640, height: 480 }
                });
            } catch {
                console.log('[Camera] Fallback to simple constraints');
                mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
            }

            console.log('[Camera] Stream obtained:', mediaStream);
            setStream(mediaStream);
            setCameraActive(true);
        } catch (err) {
            console.error('[Camera] Access denied:', err);
            alert('Unable to access camera: ' + err.message);
        }
    };

    // Attach stream to video element
    useEffect(() => {
        if (stream && videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play().catch(console.error);
        }
    }, [stream, cameraActive]);

    // Capture frame and send
    const captureFrame = useCallback(() => {
        if (!videoRef.current || !canvasRef.current) return;

        const video = videoRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // Ensure canvas matches video dims
        if (video.videoWidth) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imageBase64 = canvas.toDataURL('image/jpeg', 0.8);
        setLastCapture(imageBase64);

        // Pass both base64 (for DB/Display) and video element (for efficient TF.js)
        processFrame(imageBase64, video);
    }, [processFrame]);

    // Auto-detection loop
    useEffect(() => {
        let intervalId;
        if (detectionMode === 'auto' && cameraActive && !isProcessing) {
            intervalId = setInterval(() => {
                captureFrame();
            }, autoDetectInterval);
        }
        return () => clearInterval(intervalId);
    }, [detectionMode, cameraActive, autoDetectInterval, captureFrame, isProcessing]);

    // Cleanup camera
    useEffect(() => {
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [stream]);

    return (
        <div className="bg-background-light text-text-main font-display min-h-screen flex flex-col overflow-x-hidden">
            <canvas ref={canvasRef} className="hidden" />

            {/* Header */}
            <header className="flex items-center justify-between border-b border-slate-200 px-6 py-3 bg-white z-20 sticky top-0">
                <div className="flex items-center gap-4 text-text-main">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-100 transition-colors text-slate-600"
                    >
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined !text-3xl text-primary">recycling</span>
                        <h2 className="text-xl font-bold">SampahIsasi</h2>
                    </div>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${isConnected ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    <div className={`size-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                    {isConnected ? 'Connected' : 'Disconnected'}
                </div>
            </header>

            <main className="flex-grow w-full max-w-[1200px] mx-auto px-4 py-8 flex flex-col gap-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-text-main">Live Classification</h1>
                        <p className="text-slate-500">Real-time waste detection powered by AI</p>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-4 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex bg-slate-100 p-1 rounded-lg">
                            <button
                                onClick={() => setDetectionMode('manual')}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${detectionMode === 'manual' ? 'bg-white shadow text-primary' : 'text-slate-500'}`}
                            >
                                Manual
                            </button>
                            <button
                                onClick={() => setDetectionMode('auto')}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${detectionMode === 'auto' ? 'bg-white shadow text-primary' : 'text-slate-500'}`}
                            >
                                Auto
                            </button>
                        </div>

                        {detectionMode === 'auto' && (
                            <div className="flex items-center gap-2 px-2">
                                <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Speed:</span>
                                <input
                                    type="range"
                                    min="500"
                                    max="5000"
                                    step="500"
                                    value={autoDetectInterval}
                                    onChange={(e) => setAutoDetectInterval(Number(e.target.value))}
                                    className="w-24 accent-primary"
                                />
                                <span className="text-xs text-slate-700 w-8 text-right">{(autoDetectInterval / 1000).toFixed(1)}s</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Camera Area */}
                <div className="w-full relative">
                    <div className="w-full aspect-video bg-slate-900 rounded-2xl border border-slate-700 flex flex-col items-center justify-center relative overflow-hidden shadow-xl">
                        {cameraActive ? (
                            <>
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    muted
                                    className="w-full h-full object-cover"
                                />
                                {detectionMode === 'auto' && (
                                    <div className="absolute top-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm flex items-center gap-2">
                                        <span className="size-2 bg-red-500 rounded-full animate-pulse"></span>
                                        Auto-Detecting
                                    </div>
                                )}

                                {/* Overlay for Bounding Box (future enhancement) */}
                                {lastResult?.bbox && (
                                    <div
                                        className="absolute border-2 border-primary bg-primary/20 transition-all duration-300 pointer-events-none"
                                        style={{
                                            left: lastResult.bbox[0],
                                            top: lastResult.bbox[1],
                                            width: lastResult.bbox[2],
                                            height: lastResult.bbox[3]
                                        }}
                                    >
                                        <span className="absolute -top-6 left-0 bg-primary text-white text-xs px-1 rounded">
                                            {lastResult.subClass} {lastResult.confidence}%
                                        </span>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="flex flex-col items-center gap-6 p-8 z-10">
                                <span className="material-symbols-outlined !text-6xl text-slate-600">videocam_off</span>
                                <div className="text-center">
                                    <p className="text-white text-xl font-bold">Camera Inactive</p>
                                    <p className="text-slate-400 text-sm mt-2">Enable camera to start waste classification</p>
                                </div>
                                <button
                                    onClick={enableCamera}
                                    className="bg-primary hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-bold shadow-lg shadow-emerald-900/20 flex items-center gap-2 transition-colors"
                                >
                                    <span className="material-symbols-outlined">videocam</span>
                                    Enable Camera
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Results Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Last Capture */}
                    <div className="lg:col-span-5 bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col h-full">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg text-text-main">Last Capture</h3>
                            {lastResult && <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">{lastResult.processingTime}ms</span>}
                        </div>
                        <div className="relative aspect-[4/3] bg-slate-100 rounded-lg overflow-hidden border border-slate-200 mb-4 flex-grow">
                            {lastCapture ? (
                                <img src={lastCapture} alt="Last capture" className="w-full h-full object-cover" />
                            ) : (
                                <div className="flex items-center justify-center h-full text-slate-400">
                                    <span className="material-symbols-outlined !text-4xl">image</span>
                                </div>
                            )}
                        </div>
                        <button
                            onClick={captureFrame}
                            disabled={!cameraActive || isProcessing || detectionMode === 'auto'}
                            className={`w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all shadow-md ${cameraActive && !isProcessing && detectionMode === 'manual' ? 'bg-primary hover:bg-emerald-700 shadow-emerald-200' : 'bg-slate-300 cursor-not-allowed'}`}
                        >
                            {isProcessing ? (
                                <><span className="material-symbols-outlined animate-spin">sync</span>Processing...</>
                            ) : detectionMode === 'auto' ? (
                                <><span className="material-symbols-outlined">auto_mode</span>Auto Mode Active</>
                            ) : (
                                <><span className="material-symbols-outlined">photo_camera</span>Capture Frame</>
                            )}
                        </button>
                    </div>

                    {/* Analysis Result */}
                    <div className="lg:col-span-7 bg-white rounded-xl p-6 border border-slate-200 shadow-sm h-full flex flex-col justify-center">
                        <div className="border-b border-slate-100 pb-4 mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">analytics</span>
                            <h3 className="font-bold text-lg text-text-main">Analysis Result</h3>
                        </div>

                        <div className="flex flex-col gap-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-slate-500 text-sm font-medium uppercase tracking-wider block mb-1">Detected Category</span>
                                    <span className={`text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${lastResult?.type === 'Organic' ? 'from-green-500 to-lime-500' : lastResult?.type === 'Inorganic' ? 'from-orange-500 to-red-500' : 'from-slate-400 to-slate-600'}`}>
                                        {lastResult?.type || '—'}
                                    </span>
                                </div>
                                <div className={`size-20 rounded-full border-4 flex items-center justify-center shadow-lg ${lastResult?.type === 'Organic' ? 'border-green-100 bg-green-50 text-green-500' : lastResult?.type === 'Inorganic' ? 'border-orange-100 bg-orange-50 text-orange-500' : 'border-slate-100 bg-slate-50 text-slate-300'}`}>
                                    <span className="material-symbols-outlined !text-4xl">
                                        {lastResult?.type === 'Organic' ? 'compost' : lastResult?.type === 'Inorganic' ? 'recycling' : 'question_mark'}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-end">
                                    <span className="text-slate-500 font-medium">Confidence Score</span>
                                    <span className="text-xl font-bold text-text-main">{lastResult?.confidence || 0}%</span>
                                </div>
                                <div className="h-4 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                                    <div
                                        className={`h-full transition-all duration-500 ease-out ${lastResult?.type === 'Organic' ? 'bg-green-500' : 'bg-orange-500'}`}
                                        style={{ width: `${lastResult?.confidence || 0}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 flex justify-between items-center">
                                <div>
                                    <span className="text-xs text-slate-500 block mb-1">Detected Object</span>
                                    <span className="text-lg font-bold text-text-main capitalize">{lastResult?.subClass || 'None'}</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs text-slate-500 block mb-1">Status</span>
                                    <span className="text-sm font-medium px-2 py-1 rounded bg-white border border-slate-200">
                                        {detectionMode === 'auto' ? 'Auto-Detecting' : 'Manual Capture'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Daily Status */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                    <div className="bg-green-50 border border-green-100 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                        <span className="text-3xl font-bold text-green-600">{todayStats?.organic || 0}</span>
                        <span className="text-xs font-medium text-green-800 uppercase tracking-wide mt-1">Organic</span>
                    </div>
                    <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                        <span className="text-3xl font-bold text-orange-600">{todayStats?.inorganic || 0}</span>
                        <span className="text-xs font-medium text-orange-800 uppercase tracking-wide mt-1">Inorganic</span>
                    </div>
                    <div className="col-span-2 bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between px-6">
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-text-main">{todayStats?.total || 0}</span>
                            <span className="text-xs text-slate-500 font-medium uppercase">Total Items</span>
                        </div>
                        <div className="size-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">data_usage</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LiveClassificationPage;
