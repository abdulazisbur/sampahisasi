import { useState, useEffect } from 'react';
import { api } from '../services/api';

const StatCards = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.getSummary();
                if (response.success) {
                    setStats(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
        // Refresh every 30 seconds
        const interval = setInterval(fetchStats, 30000);
        return () => clearInterval(interval);
    }, []);

    const totalItems = stats?.allTime?.total || 0;
    const organicPct = stats?.organicPercentage || '0';
    const inorganicPct = stats?.inorganicPercentage || '0';
    const todayTotal = stats?.today?.total || 0;

    if (loading) {
        return (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="rounded-xl border border-slate-100 bg-white p-6 animate-pulse">
                        <div className="h-4 bg-slate-200 rounded w-1/2 mb-4"></div>
                        <div className="h-8 bg-slate-200 rounded w-1/3"></div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {/* Total Waste */}
            <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-white p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] hover:shadow-[0_8px_30px_-4px_rgba(6,81,237,0.1)] transition-shadow">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total Waste</p>
                        <h3 className="mt-2 text-3xl font-bold text-slate-800">
                            {totalItems} <span className="text-base font-normal text-slate-400">items</span>
                        </h3>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <span className="material-symbols-outlined">delete</span>
                    </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm">
                    <span className="flex items-center text-primary font-medium">
                        <span className="material-symbols-outlined text-[16px]">today</span>
                        {todayTotal}
                    </span>
                    <span className="text-slate-500">today</span>
                </div>
            </div>

            {/* Organic Waste */}
            <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-white p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] hover:shadow-[0_8px_30px_-4px_rgba(6,81,237,0.1)] transition-shadow">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">Organic Waste</p>
                        <h3 className="mt-2 text-3xl font-bold text-slate-800">{organicPct}%</h3>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 text-green-600">
                        <span className="material-symbols-outlined">compost</span>
                    </div>
                </div>
                <div className="mt-4 h-2 w-full rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-green-500" style={{ width: `${organicPct}%` }}></div>
                </div>
            </div>

            {/* Inorganic Waste */}
            <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-white p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] hover:shadow-[0_8px_30px_-4px_rgba(6,81,237,0.1)] transition-shadow">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500">Inorganic Waste</p>
                        <h3 className="mt-2 text-3xl font-bold text-slate-800">{inorganicPct}%</h3>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
                        <span className="material-symbols-outlined">category</span>
                    </div>
                </div>
                <div className="mt-4 h-2 w-full rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-secondary" style={{ width: `${inorganicPct}%` }}></div>
                </div>
            </div>

            {/* Today's Count */}
            <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-white p-6 shadow-[0_2px_10px_-3px_rgba(16,185,129,0.15)]">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-sm font-medium text-primary">Today's Classifications</p>
                        <h3 className="mt-2 text-3xl font-bold text-slate-800">{todayTotal}</h3>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <span className="material-symbols-outlined">schedule</span>
                    </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                    <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-bold text-primary">
                        LIVE
                    </span>
                    <span className="text-xs text-slate-500">Real-time data</span>
                </div>
            </div>
        </div>
    );
};

export default StatCards;
