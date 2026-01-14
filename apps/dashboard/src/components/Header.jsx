const Header = () => {
    return (
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
                <p className="text-sm text-slate-500 mt-1">
                    Real-time waste monitoring and classification metrics.
                </p>
            </div>
            <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                    <span>Oct 24, 2023</span>
                </button>
                <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all">
                    Export Report
                </button>
            </div>
        </header>
    );
};

export default Header;
