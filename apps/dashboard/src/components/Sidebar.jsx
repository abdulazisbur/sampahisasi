import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        { icon: 'dashboard', label: 'Dashboard', path: '/dashboard' },
        { icon: 'visibility', label: 'Live Classification', path: '/live-classification' },
        { icon: 'analytics', label: 'Statistics', path: '/statistics' },
        { icon: 'database', label: 'Dataset Info', path: '/dataset' },
    ];

    return (
        <aside className="flex w-64 flex-col gap-4 border-r border-slate-200 bg-white px-6 py-6 transition-all duration-300 shadow-sm">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-600 shadow-lg shadow-primary/20">
                    <span className="material-symbols-outlined text-white text-[24px]">recycling</span>
                </div>
                <div className="flex flex-col">
                    <h1 className="text-lg font-bold tracking-tight text-slate-800">SampahIsasi</h1>
                    <p className="text-xs font-medium text-slate-500">Admin Dashboard</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex flex-1 flex-col gap-2">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <button
                            key={item.label}
                            onClick={() => navigate(item.path)}
                            className={`group flex items-center gap-3 rounded-lg px-4 py-3 transition-all text-left ${isActive
                                    ? 'bg-primary/10 text-primary ring-1 ring-primary/20 hover:bg-primary/20'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                        >
                            <span className={`material-symbols-outlined ${isActive ? 'filled' : ''}`}>
                                {item.icon}
                            </span>
                            <span className={`text-sm ${isActive ? 'font-semibold' : 'font-medium'}`}>
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </nav>

            {/* User Profile */}
            <div className="mt-auto border-t border-slate-200 pt-4">
                <div className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-slate-50 cursor-pointer">
                    <div
                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-9 w-9 ring-2 ring-slate-200"
                        style={{
                            backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDFcQizLmgBjahPbWo-4zRg4uG2hIyUyWeyrOHtvKoHbQlxBBgTHog2s6j8wNlO3uUy40DC9ca2XH5qqJC0TbXOOwa_Y_XtXS__AciyKYKTXi2-dmtIFjUXgMV0WL4Kncr9zXotoh2UgNEp33jvPY83ZcMmWqvVqJo9hqNf-BCalNcRyBzrRTjWuxKhVTL_I7s3RZLl1h5X-ReWFiT8_aJNda9qStpZ9wolScYWdLN1WAYQI5tMdtKzFfaOypS1TvMyoFzYr0CoSq4")',
                        }}
                    />
                    <div className="flex flex-col overflow-hidden">
                        <p className="truncate text-sm font-medium text-slate-700">Admin User</p>
                        <p className="truncate text-xs text-slate-500">admin@sampahisasi.com</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
