const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

async function fetchAPI(endpoint, options = {}) {
    // Get token from storage
    const token = localStorage.getItem('token');

    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (response.status === 401) {
        // Clear token on unauthorized access
        localStorage.removeItem('token');
        // Optional: window.location.href = '/login';
    }

    return response.json();
}

export const api = {
    // Auth
    login: (email, password) => fetchAPI('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    }),
    register: (name, email, password) => fetchAPI('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
    }),
    getMe: () => fetchAPI('/api/auth/me'),

    // Classifications
    getClassifications: (limit = 10) => fetchAPI(`/api/classifications?limit=${limit}`),

    // Statistics
    getSummary: () => fetchAPI('/api/statistics/summary'),
    getWeeklyTrend: () => fetchAPI('/api/statistics/weekly'),

    // System
    getSystemStatus: () => fetchAPI('/api/system/status'),
    getActiveModel: () => fetchAPI('/api/system/model'),
};
