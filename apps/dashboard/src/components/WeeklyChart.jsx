import { useState, useEffect } from 'react';
import { api } from '../services/api';

const WeeklyChart = () => {
    const [weeklyData, setWeeklyData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWeeklyData = async () => {
            try {
                const response = await api.getWeeklyTrend();
                if (response.success) {
                    setWeeklyData(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch weekly data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchWeeklyData();
    }, []);

    // Create SVG path from data
    const createPath = () => {
        if (weeklyData.length === 0) {
            return { linePath: 'M0,45 L100,45', areaPath: 'M0,45 L100,45 V50 H0 Z' };
        }

        const maxTotal = Math.max(...weeklyData.map(d => d.total), 1);
        const points = weeklyData.map((d, i) => {
            const x = (i / Math.max(weeklyData.length - 1, 1)) * 100;
            const y = 50 - (d.total / maxTotal) * 40;
            return { x, y };
        });

        if (points.length === 1) {
            return {
                linePath: `M0,${points[0].y} L100,${points[0].y}`,
                areaPath: `M0,${points[0].y} L100,${points[0].y} V50 H0 Z`
            };
        }

        const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
        const areaPath = `${linePath} V50 H0 Z`;

        return { linePath, areaPath };
    };

    const { linePath, areaPath } = createPath();
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return (
        <div className="lg:col-span-2 rounded-xl border border-slate-100 bg-white p-6 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)]">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Weekly Classification Trend</h3>
                    <p className="text-sm text-slate-500">
                        Overview of waste items processed over the last 7 days
                    </p>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-slate-100 p-1">
                    <button className="rounded-md bg-white px-3 py-1 text-xs font-medium text-primary shadow-sm border border-slate-200">
                        Week
                    </button>
                    <button className="rounded-md px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-700">
                        Month
                    </button>
                </div>
            </div>
            <div className="relative h-[250px] w-full pt-4">
                {loading ? (
                    <div className="flex items-center justify-center h-full">
                        <span className="material-symbols-outlined animate-spin text-slate-400">sync</span>
                    </div>
                ) : (
                    <>
                        <svg
                            className="h-full w-full overflow-visible"
                            preserveAspectRatio="none"
                            viewBox="0 0 100 50"
                        >
                            {/* Grid lines */}
                            <line stroke="rgba(0,0,0,0.05)" strokeWidth="0.5" x1="0" x2="100" y1="10" y2="10" />
                            <line stroke="rgba(0,0,0,0.05)" strokeWidth="0.5" x1="0" x2="100" y1="20" y2="20" />
                            <line stroke="rgba(0,0,0,0.05)" strokeWidth="0.5" x1="0" x2="100" y1="30" y2="30" />
                            <line stroke="rgba(0,0,0,0.05)" strokeWidth="0.5" x1="0" x2="100" y1="40" y2="40" />

                            {/* Gradient definition */}
                            <defs>
                                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                                </linearGradient>
                            </defs>

                            {/* Area fill */}
                            <path d={areaPath} fill="url(#chartGradient)" />

                            {/* Line */}
                            <path
                                d={linePath}
                                fill="none"
                                stroke="#10b981"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.5"
                            />

                            {/* Data points */}
                            {weeklyData.length > 0 && weeklyData.map((d, i) => {
                                const maxTotal = Math.max(...weeklyData.map(item => item.total), 1);
                                const x = (i / Math.max(weeklyData.length - 1, 1)) * 100;
                                const y = 50 - (d.total / maxTotal) * 40;
                                return (
                                    <circle key={i} cx={x} cy={y} fill="#fff" r="1.5" stroke="#10b981" strokeWidth="1" />
                                );
                            })}
                        </svg>
                        <div className="mt-2 flex justify-between text-xs font-medium text-slate-400">
                            {weeklyData.length > 0
                                ? weeklyData.map((d, i) => {
                                    const date = new Date(d.date);
                                    return <span key={i}>{days[date.getDay()]}</span>;
                                })
                                : days.map((d, i) => <span key={i}>{d}</span>)
                            }
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default WeeklyChart;
