import { useNavigate } from 'react-router-dom';

const StatisticsPage = () => {
    const navigate = useNavigate();

    const statCards = [
        { icon: 'scale', label: 'Total Waste', value: '1,240', unit: 'kg', change: '+5%', positive: true },
        { icon: 'qr_code_scanner', label: 'Items Scanned', value: '8,532', unit: '', change: '+12%', positive: true },
        { icon: 'recycling', label: 'Plastic Ratio', value: '42%', unit: '', change: '+8%', positive: false, alert: true },
        { icon: 'speed', label: 'Efficiency', value: '98.5%', unit: '', change: '+2%', positive: true },
    ];

    const weekDays = [
        { day: 'Mon', value: 25, alert: false },
        { day: 'Tue', value: 32, alert: false },
        { day: 'Wed', value: 28, alert: false },
        { day: 'Thu', value: 38, alert: false },
        { day: 'Fri', value: 42, alert: true },
        { day: 'Sat', value: 35, alert: false },
        { day: 'Sun', value: 30, alert: false },
    ];

    return (
        <div className="bg-slate-50 text-slate-600 font-display min-h-screen flex flex-col overflow-x-hidden">
            {/* Header */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 px-4 md:px-10 py-3 bg-white sticky top-0 z-50 shadow-sm">
                <div className="flex items-center gap-4">
                    {/* Back Button */}
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-100 transition-colors text-slate-600 hover:text-primary"
                    >
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <div className="size-8 text-primary">
                        <span className="material-symbols-outlined !text-3xl">recycling</span>
                    </div>
                    <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-[-0.015em]">SampahIsasi</h2>
                </div>
                <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
                    <div className="flex items-center gap-9">
                        <a onClick={() => navigate('/dashboard')} className="text-slate-500 text-sm font-medium hover:text-primary transition-colors cursor-pointer">Dashboard</a>
                        <span className="text-primary text-sm font-bold">Analytics</span>
                        <a className="text-slate-500 text-sm font-medium hover:text-primary transition-colors cursor-pointer">Settings</a>
                    </div>
                    <button onClick={() => navigate('/')} className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-slate-100 text-slate-900 hover:bg-slate-200 text-sm font-bold transition-colors">
                        <span className="truncate">Log Out</span>
                    </button>
                    <div
                        className="bg-center bg-no-repeat bg-cover rounded-full size-10 border-2 border-emerald-100"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDq2w-Ll54OvynTfJAa1D4XCuEAh3lywYR-HJiTZQVsrIXhOdhZ74OHljInMEZvUIMYNFiUxT0FvF3nCTTh4qRBhkAIlvgoOsPv0Fu_tTppJLllIgzoZKqojzDRs41KOY7IlLWuvGtR14BZGHFLya24oyCqKSeVyl_6Bp2jwfphAJIrXUodlCzxdHIvIZjSrGrzKCH6vKv8am2oG52BsO1C9Tf2Fqugqe-x-Y58Tr_kuSltjrPTewWVQgSdVubZDD_T8uNP1RezxWE")' }}
                    />
                </div>
            </header>

            <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-8 py-8 flex flex-col gap-8">
                {/* Breadcrumb */}
                <div className="flex flex-wrap gap-2 items-center text-sm">
                    <a onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-primary transition-colors font-medium cursor-pointer">Dashboard</a>
                    <span className="text-slate-500 font-medium material-symbols-outlined text-[16px]">chevron_right</span>
                    <span className="text-slate-900 font-semibold">Statistics</span>
                </div>

                {/* Title & Actions */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-slate-900 text-3xl md:text-4xl font-black leading-tight tracking-tight">Waste Analytics</h1>
                        <p className="text-slate-500 text-lg font-normal">Real-time statistics on organic vs inorganic waste classification.</p>
                    </div>
                    <div className="flex flex-wrap items-end gap-3 w-full md:w-auto">
                        <div className="flex flex-col gap-1 w-full sm:w-auto">
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Date Range</label>
                            <div className="flex items-center bg-white border border-slate-200 rounded-lg h-10 px-3 w-full sm:w-64 shadow-sm hover:border-primary transition-colors">
                                <span className="material-symbols-outlined text-slate-500 mr-2 text-[20px]">calendar_month</span>
                                <select className="bg-transparent border-none text-slate-900 text-sm focus:ring-0 w-full p-0 cursor-pointer font-medium outline-none">
                                    <option>Oct 24 - Oct 30, 2023</option>
                                    <option>Last 30 Days</option>
                                    <option>Last 3 Months</option>
                                </select>
                            </div>
                        </div>
                        <button className="h-10 px-6 bg-primary hover:bg-emerald-700 text-white font-bold text-sm rounded-lg flex items-center gap-2 transition-colors w-full sm:w-auto justify-center shadow-sm shadow-primary/30">
                            <span className="material-symbols-outlined text-[20px]">download</span>
                            Export Data
                        </button>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {statCards.map((card) => (
                        <div
                            key={card.label}
                            className={`bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow ${card.alert ? 'border-red-100' : 'border-slate-100'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-xl ${card.alert ? 'bg-red-50' : 'bg-emerald-50'}`}>
                                    <span className={`material-symbols-outlined text-[24px] ${card.alert ? 'text-red-700' : 'text-primary'}`}>
                                        {card.icon}
                                    </span>
                                </div>
                                <span className={`flex items-center text-xs font-bold px-2.5 py-1 rounded-full border ${card.positive && !card.alert
                                        ? 'text-emerald-600 bg-emerald-50 border-emerald-100'
                                        : 'text-red-700 bg-red-50 border-red-100'
                                    }`}>
                                    {card.change}
                                </span>
                            </div>
                            <p className="text-slate-500 text-sm font-semibold uppercase tracking-wide">{card.label}</p>
                            <div className="flex items-baseline gap-2 mt-1">
                                <p className="text-slate-900 text-3xl font-bold">{card.value}</p>
                                {card.unit && <span className="text-lg font-medium text-slate-500">{card.unit}</span>}
                                {card.alert && <span className="text-xs font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded">High</span>}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Waste Composition Donut */}
                    <div className="bg-white border border-slate-100 rounded-xl p-6 flex flex-col shadow-sm h-[420px]">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-slate-900 text-lg font-bold">Waste Composition</h3>
                            <button className="text-slate-500 hover:text-primary p-1 rounded-full hover:bg-slate-50 transition-colors">
                                <span className="material-symbols-outlined">more_horiz</span>
                            </button>
                        </div>
                        <div className="flex-1 flex items-center justify-center relative">
                            <div
                                className="relative w-56 h-56 rounded-full shadow-inner"
                                style={{ background: 'conic-gradient(#10b981 0% 58%, #cbd5e1 58% 100%)' }}
                            >
                                <div className="absolute inset-0 m-auto w-36 h-36 bg-white rounded-full flex flex-col items-center justify-center z-10 shadow-sm">
                                    <span className="text-3xl font-bold text-slate-900 tracking-tight">1,240</span>
                                    <span className="text-xs text-slate-500 uppercase font-bold tracking-wide mt-1">Total Kg</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-center gap-8 mt-6">
                            <div className="flex items-center gap-3">
                                <span className="w-3 h-3 rounded-full bg-primary shadow-sm ring-2 ring-emerald-50"></span>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">Organic</p>
                                    <p className="text-xs text-slate-500">58%</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-3 h-3 rounded-full bg-slate-300 shadow-sm ring-2 ring-slate-50"></span>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">Inorganic</p>
                                    <p className="text-xs text-slate-500">42%</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Plastic Usage Monitor Bar Chart */}
                    <div className="bg-white border border-slate-100 rounded-xl p-6 flex flex-col lg:col-span-2 shadow-sm relative overflow-hidden h-[420px]">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-slate-900 text-lg font-bold">Plastic Usage Monitor</h3>
                                <p className="text-sm text-slate-500 mt-1">Daily percentage of inorganic waste vs total</p>
                            </div>
                            <div className="flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100">
                                <span className="w-2 h-2 rounded-full bg-red-700 animate-pulse"></span>
                                <span className="text-xs text-red-700 font-bold uppercase tracking-wide">Limit: 40%</span>
                            </div>
                        </div>
                        <div className="flex-1 relative flex items-end justify-between gap-3 sm:gap-6 px-4 pt-4 pb-2 w-full">
                            {/* Threshold Line */}
                            <div className="absolute left-0 right-0 bottom-[40%] h-[1px] border-t border-dashed border-red-300 z-0 w-full pointer-events-none flex items-center justify-end">
                                <span className="text-[10px] text-red-400 font-bold bg-white px-1 -mt-2 mr-2">Threshold</span>
                            </div>
                            {weekDays.map((item) => (
                                <div key={item.day} className="flex flex-col items-center gap-3 flex-1 h-full justify-end group">
                                    <div
                                        className={`w-full max-w-[48px] rounded-t-lg relative transition-all duration-300 ${item.alert
                                                ? 'bg-red-50 border border-red-200 hover:bg-red-100 shadow-[0_0_15px_rgba(254,202,202,0.6)]'
                                                : 'bg-slate-100 hover:bg-emerald-100'
                                            }`}
                                        style={{ height: `${item.value}%` }}
                                    >
                                        <div className={`opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 text-white text-xs font-bold py-1.5 px-3 rounded shadow-lg transition-opacity duration-200 ${item.alert ? 'bg-red-700' : 'bg-slate-900'
                                            }`}>
                                            {item.value}%
                                        </div>
                                    </div>
                                    <span className={`text-xs font-semibold ${item.alert ? 'text-red-700' : 'text-slate-500'}`}>
                                        {item.day}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 7-Day Waste Trend */}
                <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm mb-20">
                    <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                        <div>
                            <h3 className="text-slate-900 text-lg font-bold">7-Day Waste Trend</h3>
                            <p className="text-sm text-slate-500 mt-1">Daily volume trend by waste type (kg)</p>
                        </div>
                        <div className="flex gap-6">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-sm bg-primary opacity-80 ring-1 ring-offset-1 ring-primary/30"></span>
                                <span className="text-sm font-medium text-slate-600">Organic</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-sm bg-slate-400 opacity-80 ring-1 ring-offset-1 ring-slate-400/30"></span>
                                <span className="text-sm font-medium text-slate-600">Inorganic</span>
                            </div>
                        </div>
                    </div>
                    <div className="w-full h-[280px] relative mt-4 select-none">
                        {/* Y-Axis Labels */}
                        <div className="absolute inset-0 flex flex-col justify-between text-xs text-slate-500 font-medium pointer-events-none z-10 pl-8">
                            {[250, 200, 150, 100, 50, 0].map((val) => (
                                <div key={val} className="border-b border-slate-100 w-full h-0 flex items-center relative">
                                    <span className="absolute -left-8 text-right w-6">{val}</span>
                                </div>
                            ))}
                        </div>
                        {/* Area Chart */}
                        <div className="absolute inset-0 z-20 flex items-end ml-8 mb-6">
                            {/* Inorganic Area */}
                            <div
                                className="absolute inset-0 h-full w-full opacity-60"
                                style={{
                                    background: 'linear-gradient(180deg, #94a3b8 0%, rgba(226, 232, 240, 0) 100%)',
                                    clipPath: 'polygon(0% 100%, 0% 70%, 16% 65%, 32% 75%, 48% 60%, 64% 50%, 80% 65%, 100% 55%, 100% 100%)',
                                }}
                            ></div>
                            {/* Organic Area */}
                            <div
                                className="absolute inset-0 h-full w-full opacity-40"
                                style={{
                                    background: 'linear-gradient(180deg, #10b981 0%, rgba(16, 185, 127, 0) 100%)',
                                    clipPath: 'polygon(0% 100%, 0% 40%, 16% 35%, 32% 45%, 48% 30%, 64% 25%, 80% 38%, 100% 30%, 100% 100%)',
                                }}
                            ></div>
                        </div>
                        {/* X-Axis Labels */}
                        <div className="absolute bottom-0 left-0 right-0 flex justify-between ml-8 text-xs text-slate-500 font-semibold">
                            {['Oct 24', 'Oct 25', 'Oct 26', 'Oct 27', 'Oct 28', 'Oct 29', 'Oct 30'].map((date) => (
                                <span key={date}>{date}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            {/* Alert Banner */}
            <div className="fixed bottom-6 left-0 right-0 mx-auto max-w-[900px] w-[95%] z-40">
                <div className="bg-red-50 text-red-700 rounded-xl px-6 py-4 shadow-lg border border-red-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-4">
                        <div className="bg-white p-2 rounded-full shadow-sm">
                            <span className="material-symbols-outlined text-[24px]">warning</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-base leading-tight">Alert: Plastic usage exceeds 40% threshold!</h4>
                            <p className="text-sm font-medium opacity-90 leading-tight mt-1">Immediate action recommended to reduce inorganic waste output.</p>
                        </div>
                    </div>
                    <button className="w-full sm:w-auto bg-white text-red-700 border border-red-200 px-5 py-2.5 rounded-lg font-bold text-sm whitespace-nowrap hover:bg-red-50 transition-colors shadow-sm">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StatisticsPage;
