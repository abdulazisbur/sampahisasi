import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.login(email, password);

            if (response.success) {
                // Store token and user info
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));

                // Navigate to dashboard
                navigate('/dashboard');
            } else {
                setError(response.error || 'Login failed');
            }
        } catch (err) {
            setError('Failed to connect to server');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="font-display bg-background-light text-text-dark min-h-screen selection:bg-primary selection:text-white overflow-hidden">
            {/* Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-white">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.12)_0%,rgba(255,255,255,0)_60%),radial-gradient(circle_at_85%_90%,rgba(16,185,129,0.08)_0%,rgba(255,255,255,0)_50%)]"></div>
                <div className="absolute top-[-5%] left-[5%] w-[400px] h-[400px] bg-emerald-100/40 rounded-full blur-[80px] animate-[float_8s_ease-in-out_infinite]"></div>
                <div className="absolute bottom-[-5%] right-[5%] w-[500px] h-[500px] bg-green-50/60 rounded-full blur-[80px] animate-[float_10s_ease-in-out_infinite_reverse]"></div>
            </div>

            <div className="relative z-10 flex flex-col min-h-screen">
                {/* Header */}
                <div className="w-full px-8 py-6 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
                            <span className="material-symbols-outlined text-xl">eco</span>
                        </div>
                        <span className="font-bold text-lg tracking-tight text-slate-800">SampahIsasi</span>
                    </div>
                    <div className="text-xs text-slate-400 font-mono tracking-wider">v1.2.0-beta</div>
                </div>

                {/* Login Card */}
                <div className="flex-1 flex items-center justify-center p-4">
                    <div className="w-full max-w-[440px] bg-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-slate-100 rounded-3xl p-8 sm:p-10 transition-all duration-300">
                        {/* Logo & Title */}
                        <div className="flex flex-col items-center text-center mb-8 gap-3">
                            <div className="relative group">
                                <div className="absolute -inset-2 bg-gradient-to-tr from-primary/20 to-emerald-200/20 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-500"></div>
                                <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 text-primary border border-emerald-100 shadow-sm">
                                    <span className="material-symbols-outlined text-4xl">potted_plant</span>
                                </div>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Welcome Back</h1>
                                <p className="text-slate-500 text-sm mt-1">Sign in to access your dashboard</p>
                            </div>
                        </div>

                        {error && (
                            <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-sm text-center">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin} className="flex flex-col gap-5">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">mail</span>
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-sm font-medium"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">lock</span>
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        className="w-full pl-11 pr-11 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-sm font-medium"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                                    >
                                        <span className="material-symbols-outlined text-[20px]">
                                            {showPassword ? 'visibility_off' : 'visibility'}
                                        </span>
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-xs mt-1">
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <div className="relative flex items-center">
                                        <input type="checkbox" className="peer sr-only" />
                                        <div className="w-4 h-4 border-2 border-slate-300 rounded peer-checked:bg-primary peer-checked:border-primary transition-all"></div>
                                        <span className="material-symbols-outlined absolute text-white text-[10px] left-[2px] opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
                                    </div>
                                    <span className="text-slate-500 font-medium group-hover:text-slate-700 transition-colors">Remember me</span>
                                </label>
                                <a href="#" className="font-semibold text-primary hover:text-emerald-600 transition-colors">Forgot Password?</a>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="mt-2 w-full bg-primary hover:bg-emerald-600 active:scale-[0.98] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <span className="material-symbols-outlined animate-spin text-lg">sync</span>
                                        <span>Signing in...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Sign In</span>
                                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
