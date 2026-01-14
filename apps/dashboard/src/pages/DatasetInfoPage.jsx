import { useNavigate, useLocation } from 'react-router-dom';

const DatasetInfoPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        { icon: 'home', label: 'Home', path: '/dashboard' },
        { icon: 'center_focus_weak', label: 'Classification', path: '/live-classification' },
        { icon: 'dataset', label: 'Dataset Info', path: '/dataset' },
        { icon: 'settings', label: 'Settings', path: '/settings' },
    ];

    return (
        <div className="bg-slate-50 text-slate-800 antialiased selection:bg-primary selection:text-white">
            <div className="relative flex h-screen w-full bg-slate-50 overflow-hidden">
                {/* Sidebar */}
                <div className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-full">
                    <div className="p-6">
                        <div className="flex flex-col gap-1">
                            <h1 className="text-slate-900 text-xl font-bold tracking-tight">SampahIsasi</h1>
                            <p className="text-slate-500 text-xs font-normal">Admin Dashboard</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 px-4">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <button
                                    key={item.label}
                                    onClick={() => navigate(item.path)}
                                    className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors group text-left ${isActive
                                            ? 'bg-green-50 text-primary border border-green-100'
                                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                        }`}
                                >
                                    <span className={`material-symbols-outlined text-[20px] ${isActive ? 'text-primary' : 'group-hover:scale-110 transition-transform'}`}>
                                        {item.icon}
                                    </span>
                                    <span className="text-sm font-medium">{item.label}</span>
                                </button>
                            );
                        })}
                    </div>
                    <div className="mt-auto p-6">
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-primary font-bold text-xs shadow-sm">A</div>
                            <div>
                                <p className="text-slate-900 text-xs font-medium">Admin User</p>
                                <p className="text-slate-500 text-[10px]">admin@sampahisasi.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col h-full overflow-hidden relative">
                    {/* Header */}
                    <header className="w-full h-16 border-b border-slate-200 bg-white flex items-center justify-between px-8 shrink-0 z-10">
                        <div className="flex items-center gap-2">
                            <button onClick={() => navigate(-1)} className="text-slate-500 hover:text-slate-900 transition-colors mr-2">
                                <span className="material-symbols-outlined">arrow_back</span>
                            </button>
                            <a onClick={() => navigate('/dashboard')} className="text-slate-500 text-sm font-medium hover:text-slate-900 transition-colors cursor-pointer">Home</a>
                            <span className="text-slate-300 text-sm font-medium">/</span>
                            <span className="text-slate-900 text-sm font-medium">Dataset Info</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-200">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-xs font-medium text-green-700">Model Active</span>
                            </div>
                            <button className="text-slate-400 hover:text-slate-600 transition-colors">
                                <span className="material-symbols-outlined">notifications</span>
                            </button>
                        </div>
                    </header>

                    {/* Main */}
                    <main className="flex-1 overflow-y-auto p-8 bg-slate-50">
                        <div className="max-w-[1200px] mx-auto flex flex-col gap-8 pb-24">
                            {/* Title */}
                            <div className="flex flex-wrap items-end justify-between gap-4">
                                <div className="flex flex-col gap-1">
                                    <h2 className="text-slate-900 text-3xl font-bold tracking-tight">AI Model Metadata</h2>
                                    <p className="text-slate-500 text-sm">Review performance metrics and dataset distribution for CNN v2.3.1</p>
                                </div>
                                <div className="flex gap-3">
                                    <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-sm font-bold transition-colors border border-slate-200 shadow-sm">
                                        <span className="material-symbols-outlined text-[18px]">download</span>
                                        <span>Export Logs</span>
                                    </button>
                                    <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-primary hover:bg-emerald-700 text-white text-sm font-bold transition-colors shadow-lg shadow-green-200">
                                        <span className="material-symbols-outlined text-[18px] animate-spin" style={{ animationDuration: '3s' }}>refresh</span>
                                        <span>Refresh Data</span>
                                    </button>
                                </div>
                            </div>

                            {/* Stat Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Model Version */}
                                <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-3 relative overflow-hidden group shadow-sm">
                                    <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <span className="material-symbols-outlined text-6xl text-slate-900">memory</span>
                                    </div>
                                    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Model Version</p>
                                    <p className="text-slate-900 text-3xl font-bold">CNN v2.3.1</p>
                                    <div className="h-1 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
                                        <div className="h-full bg-blue-500 w-[85%] rounded-full"></div>
                                    </div>
                                    <p className="text-xs text-slate-500">Production Build</p>
                                </div>

                                {/* Current Accuracy */}
                                <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-3 relative overflow-hidden group shadow-sm">
                                    <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <span className="material-symbols-outlined text-6xl text-primary">verified</span>
                                    </div>
                                    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Current Accuracy</p>
                                    <div className="flex items-baseline gap-2">
                                        <p className="text-slate-900 text-3xl font-bold">94.7%</p>
                                        <span className="text-primary text-sm font-bold flex items-center bg-green-50 px-1.5 py-0.5 rounded border border-green-100">
                                            <span className="material-symbols-outlined text-[14px]">trending_up</span>
                                            1.2%
                                        </span>
                                    </div>
                                    <div className="h-1 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
                                        <div className="h-full bg-primary w-[94.7%] rounded-full shadow-[0_0_10px_rgba(16,183,127,0.3)]"></div>
                                    </div>
                                    <p className="text-xs text-slate-500">Target: &gt;95% accuracy</p>
                                </div>

                                {/* Last Training Date */}
                                <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-3 relative overflow-hidden group shadow-sm">
                                    <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <span className="material-symbols-outlined text-6xl text-orange-400">history</span>
                                    </div>
                                    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Last Training Date</p>
                                    <p className="text-slate-900 text-3xl font-bold">Oct 24, 2023</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="flex h-2 w-2 relative">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                                        </span>
                                        <p className="text-xs text-slate-500">14 days since last update</p>
                                    </div>
                                </div>
                            </div>

                            {/* Charts Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Training Performance Chart */}
                                <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                                        <div>
                                            <h3 className="text-slate-900 text-lg font-semibold">Training Performance</h3>
                                            <p className="text-slate-500 text-sm">Accuracy & Loss over Epochs</p>
                                        </div>
                                        <div className="flex gap-4 text-sm">
                                            <div className="flex items-center gap-2">
                                                <div className="w-3 h-3 rounded-full bg-primary"></div>
                                                <span className="text-slate-600">Accuracy</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                                                <span className="text-slate-600">Loss</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="relative w-full h-[300px]">
                                        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 800 300">
                                            <line stroke="#e2e8f0" strokeDasharray="4 4" x1="0" x2="800" y1="250" y2="250" />
                                            <line stroke="#e2e8f0" strokeDasharray="4 4" x1="0" x2="800" y1="175" y2="175" />
                                            <line stroke="#e2e8f0" strokeDasharray="4 4" x1="0" x2="800" y1="100" y2="100" />
                                            <line stroke="#e2e8f0" strokeDasharray="4 4" x1="0" x2="800" y1="25" y2="25" />
                                            <defs>
                                                <linearGradient id="gradientAccuracy" x1="0" x2="0" y1="0" y2="1">
                                                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                                                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                                                </linearGradient>
                                            </defs>
                                            <path d="M0,250 C100,240 150,150 200,120 C300,60 400,80 500,50 C600,20 700,40 800,30" fill="url(#gradientAccuracy)" stroke="none" />
                                            <path d="M0,250 C100,240 150,150 200,120 C300,60 400,80 500,50 C600,20 700,40 800,30" fill="none" stroke="#10b981" strokeLinecap="round" strokeWidth="3" />
                                            <circle cx="500" cy="50" fill="#10b981" r="6" stroke="white" strokeWidth="2" />
                                            <path d="M0,50 C100,80 150,180 200,210 C300,240 400,230 500,260 C600,270 700,280 800,285" fill="none" stroke="#f43f5e" strokeDasharray="5,5" strokeLinecap="round" strokeWidth="3" />
                                        </svg>
                                        <div className="absolute bottom-[-24px] left-0 w-full flex justify-between text-xs text-slate-400 font-medium font-mono">
                                            <span>Epoch 0</span>
                                            <span>Epoch 10</span>
                                            <span>Epoch 20</span>
                                            <span>Epoch 30</span>
                                            <span>Epoch 40</span>
                                            <span>Epoch 50</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className="flex flex-col gap-6">
                                    {/* Total Dataset Images */}
                                    <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-center items-center text-center shadow-sm">
                                        <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">Total Dataset Images</p>
                                        <p className="text-5xl font-black text-slate-900 tracking-tight">12,450</p>
                                        <div className="flex gap-4 mt-4 w-full">
                                            <div className="flex-1 bg-slate-50 rounded-lg p-2 border border-slate-100">
                                                <p className="text-[10px] text-slate-500 uppercase">Organic</p>
                                                <p className="text-slate-800 font-bold">6,105</p>
                                            </div>
                                            <div className="flex-1 bg-slate-50 rounded-lg p-2 border border-slate-100">
                                                <p className="text-[10px] text-slate-500 uppercase">Inorganic</p>
                                                <p className="text-slate-800 font-bold">6,345</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Data Split */}
                                    <div className="bg-white border border-slate-200 rounded-xl p-6 flex-1 flex flex-col shadow-sm">
                                        <h3 className="text-slate-900 text-base font-semibold mb-4">Data Split</h3>
                                        <div className="flex items-center gap-6 flex-1">
                                            <div
                                                className="relative w-32 h-32 rounded-full shrink-0"
                                                style={{ background: 'conic-gradient(#10b981 0% 70%, #f59e0b 70% 85%, #3b82f6 85% 100%)' }}
                                            >
                                                <div className="absolute inset-4 rounded-full bg-white"></div>
                                            </div>
                                            <div className="flex flex-col gap-3 w-full">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-3 h-3 rounded-sm bg-primary"></div>
                                                        <span className="text-sm text-slate-700">Train</span>
                                                    </div>
                                                    <span className="text-xs font-mono text-slate-500">70%</span>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-3 h-3 rounded-sm bg-amber-500"></div>
                                                        <span className="text-sm text-slate-700">Valid</span>
                                                    </div>
                                                    <span className="text-xs font-mono text-slate-500">15%</span>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-3 h-3 rounded-sm bg-blue-500"></div>
                                                        <span className="text-sm text-slate-700">Test</span>
                                                    </div>
                                                    <span className="text-xs font-mono text-slate-500">15%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Class Balance Analysis */}
                            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-slate-900 text-lg font-semibold">Class Balance Analysis</h3>
                                    <button className="text-xs text-primary hover:text-emerald-700 font-medium">View Detailed Report</button>
                                </div>
                                <div className="space-y-6">
                                    {/* Organic */}
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-slate-800 font-medium flex items-center gap-2">
                                                <span className="material-symbols-outlined text-green-600 text-base">eco</span>
                                                Organic
                                            </span>
                                            <span className="text-slate-500">49.1% of Total</span>
                                        </div>
                                        <div className="flex h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                                            <div className="h-full bg-green-500 w-[30%]"></div>
                                            <div className="h-full bg-green-600 w-[25%]"></div>
                                            <div className="h-full bg-green-700 w-[20%]"></div>
                                            <div className="h-full bg-green-800 w-[15%]"></div>
                                            <div className="h-full bg-green-900 w-[10%]"></div>
                                        </div>
                                        <div className="flex justify-between mt-1 text-[10px] text-slate-400 font-mono">
                                            <span>Apple</span>
                                            <span>Banana</span>
                                            <span>Leaf</span>
                                            <span>Orange</span>
                                            <span>Other</span>
                                        </div>
                                    </div>
                                    {/* Inorganic */}
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-slate-800 font-medium flex items-center gap-2">
                                                <span className="material-symbols-outlined text-blue-600 text-base">recycling</span>
                                                Inorganic
                                            </span>
                                            <span className="text-slate-500">50.9% of Total</span>
                                        </div>
                                        <div className="flex h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                                            <div className="h-full bg-blue-500 w-[40%]"></div>
                                            <div className="h-full bg-blue-600 w-[30%]"></div>
                                            <div className="h-full bg-blue-700 w-[20%]"></div>
                                            <div className="h-full bg-blue-800 w-[10%]"></div>
                                        </div>
                                        <div className="flex justify-between mt-1 text-[10px] text-slate-400 font-mono">
                                            <span>Plastic</span>
                                            <span>Metal</span>
                                            <span>Glass</span>
                                            <span>Other</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>

                    {/* Admin Zone Footer */}
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-[600px] z-50 px-4 md:px-0">
                        <div className="bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-2xl p-4 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-full bg-amber-50 text-amber-500 border border-amber-100">
                                    <span className="material-symbols-outlined text-[20px]">admin_panel_settings</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-slate-900 text-sm font-semibold">Admin Zone</span>
                                    <span className="text-slate-500 text-xs">Retraining requires GPU allocation</span>
                                </div>
                            </div>
                            <div className="h-8 w-[1px] bg-slate-200 hidden sm:block"></div>
                            <button className="bg-primary hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded-lg text-sm shadow-lg shadow-green-200 transition-all active:scale-95 flex items-center gap-2 whitespace-nowrap">
                                <span className="material-symbols-outlined text-[18px]">model_training</span>
                                Retrain Model
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DatasetInfoPage;
