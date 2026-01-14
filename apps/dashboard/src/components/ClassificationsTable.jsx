import { useState, useEffect } from 'react';
import { api } from '../services/api';

const ClassificationsTable = () => {
    const [classifications, setClassifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClassifications = async () => {
            try {
                const response = await api.getClassifications(10);
                if (response.success) {
                    setClassifications(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch classifications:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchClassifications();
        // Refresh every 15 seconds
        const interval = setInterval(fetchClassifications, 15000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} mins ago`;
        if (diffMins < 1440) return `${Math.floor(diffMins / 60)} hours ago`;
        return date.toLocaleDateString();
    };

    if (loading) {
        return (
            <div className="rounded-xl border border-slate-100 bg-white shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100">
                    <div className="h-6 bg-slate-200 rounded w-1/4 animate-pulse"></div>
                </div>
                <div className="p-6">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-12 bg-slate-100 rounded mb-2 animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }

    if (classifications.length === 0) {
        return (
            <div className="rounded-xl border border-slate-100 bg-white shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-white">
                    <h3 className="text-lg font-bold text-slate-800">Recent Classifications</h3>
                </div>
                <div className="p-12 text-center">
                    <span className="material-symbols-outlined text-5xl text-slate-300 mb-4">inbox</span>
                    <p className="text-slate-500">No classifications yet</p>
                    <p className="text-sm text-slate-400">Go to Live Classify to start detecting waste</p>
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-slate-100 bg-white shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-white">
                <h3 className="text-lg font-bold text-slate-800">Recent Classifications</h3>
                <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors">
                    View All History
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                        <tr>
                            <th className="px-6 py-3 font-semibold" scope="col">ID</th>
                            <th className="px-6 py-3 font-semibold" scope="col">Waste Item</th>
                            <th className="px-6 py-3 font-semibold" scope="col">Type</th>
                            <th className="px-6 py-3 font-semibold" scope="col">Confidence</th>
                            <th className="px-6 py-3 font-semibold" scope="col">Timestamp</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {classifications.map((item, index) => (
                            <tr
                                key={item.id}
                                className={`hover:bg-slate-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-surface-accent/30'}`}
                            >
                                <td className="px-6 py-4 font-mono text-xs text-slate-400">#{item.id}</td>
                                <td className="px-6 py-4 font-medium text-slate-800">
                                    {item.itemName || item.item_name}
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${(item.wasteType || item.waste_type) === 'Organic'
                                                ? 'bg-green-100 text-green-700 ring-green-600/20'
                                                : 'bg-orange-100 text-orange-700 ring-orange-600/20'
                                            }`}
                                    >
                                        {item.wasteType || item.waste_type}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="h-1.5 w-16 rounded-full bg-slate-200">
                                            <div
                                                className={`h-1.5 rounded-full ${(item.wasteType || item.waste_type) === 'Organic' ? 'bg-primary' : 'bg-secondary'
                                                    }`}
                                                style={{ width: `${item.confidence}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-xs font-medium text-slate-700">
                                            {parseFloat(item.confidence).toFixed(1)}%
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-xs">
                                    {formatTime(item.classifiedAt || item.classified_at)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ClassificationsTable;
