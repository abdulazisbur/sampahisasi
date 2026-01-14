import { useState, useEffect } from 'react';
import { api } from '../services/api';

const SystemStatus = () => {
    const [apiLatency, setApiLatency] = useState(null);

    useEffect(() => {
        const checkStatus = async () => {
            const start = Date.now();
            try {
                const response = await api.getSystemStatus();
                // Simulating latency check since real status isn't used
                const latency = Date.now() - start;
                setApiLatency(response.success ? latency : -1);
            } catch (error) {
                console.error('Failed to fetch system status:', error);
                setApiLatency(-1); // Error state
            }
        };
        checkStatus();
        // Check every 10 seconds
        const interval = setInterval(checkStatus, 10000);
        return () => clearInterval(interval);
    }, []);

    // Default status items with live API latency
    const statusItems = [
        {
            icon: 'hub',
            iconBg: 'bg-blue-100',
            iconColor: 'text-blue-600',
            title: 'Spark Cluster',
            subtitle: 'v3.4.1 Stable',
            status: 'Ready',
            showPing: false,
        },
        {
            icon: 'storage',
            iconBg: 'bg-purple-100',
            iconColor: 'text-purple-600',
            title: 'MySQL Database',
            subtitle: 'Connected',
            status: 'Active',
            showPing: true,
        },
        {
            icon: 'api',
            iconBg: 'bg-orange-100',
            iconColor: 'text-orange-600',
            title: 'Backend API',
            subtitle: 'Express.js',
            latency: apiLatency !== null ? (apiLatency === -1 ? 'Error' : `${apiLatency}ms`) : '...',
            isError: apiLatency === -1,
        },
    ];

    return (
        <div className="lg:col-span-1 rounded-xl border border-slate-100 bg-white p-6 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] flex flex-col">
            <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-800">System Status</h3>
                <p className="text-sm text-slate-500">Real-time infrastructure health</p>
            </div>
            <div className="flex flex-col gap-4 flex-1">
                {statusItems.map((item) => (
                    <div
                        key={item.title}
                        className="flex items-center justify-between rounded-lg bg-slate-50 p-4 border border-slate-100 hover:bg-slate-100 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <div
                                className={`flex h-8 w-8 items-center justify-center rounded-md ${item.iconBg} ${item.iconColor}`}
                            >
                                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-700">{item.title}</p>
                                <p className="text-xs text-slate-500">{item.subtitle}</p>
                            </div>
                        </div>
                        {item.latency ? (
                            <div className="text-right">
                                <p className={`text-xs font-bold ${item.isError ? 'text-red-600' : 'text-slate-800'}`}>
                                    {item.latency}
                                </p>
                                <p className="text-[10px] text-slate-500">Latency</p>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                {item.showPing ? (
                                    <span className="relative flex h-2.5 w-2.5">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                                    </span>
                                ) : (
                                    <span className="h-2 w-2 rounded-full bg-primary"></span>
                                )}
                                <span className="text-xs font-medium text-primary">{item.status}</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SystemStatus;
