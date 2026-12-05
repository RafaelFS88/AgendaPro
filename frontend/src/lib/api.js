// API Service for AgendaPro Frontend
const API_BASE = __DEV__ ? 'http://localhost:3000/api' : 'https://your-production-api.com/api';

class ApiError extends Error {
    constructor(message, status) {
        super(message);
        this.status = status;
    }
}

async function request(endpoint, options = {}) {
    const token = await getToken();

    const headers = {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options.headers,
    };

    const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new ApiError(data.error || 'Erro na requisição', response.status);
    }

    return data;
}

let tokenCache = null;

export async function getToken() {
    if (tokenCache) return tokenCache;

    // Try to get from AsyncStorage
    try {
        const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
        const session = await AsyncStorage.getItem('agendapro:session');
        if (session) {
            const user = JSON.parse(session);
            tokenCache = user.token;
            return tokenCache;
        }
    } catch (e) {
        // Ignore
    }
    return null;
}

export function setToken(token) {
    tokenCache = token;
}

export function clearToken() {
    tokenCache = null;
}

// Auth API
export const authApi = {
    register: (data) => request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    login: (email, password) => request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    }),
    demo: () => request('/auth/demo', {
        method: 'POST',
    }),
    me: () => request('/auth/me'),
};

// Clients API
export const clientsApi = {
    list: () => request('/clients'),
    get: (id) => request(`/clients/${id}`),
    create: (data) => request('/clients', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id, data) => request(`/clients/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id) => request(`/clients/${id}`, {
        method: 'DELETE',
    }),
};

// Services API
export const servicesApi = {
    list: () => request('/services'),
    get: (id) => request(`/services/${id}`),
    create: (data) => request('/services', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id, data) => request(`/services/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id) => request(`/services/${id}`, {
        method: 'DELETE',
    }),
};

// Appointments API
export const appointmentsApi = {
    list: () => request('/appointments'),
    byDate: (date) => request(`/appointments/date/${date}`),
    upcoming: (days = 2) => request(`/appointments/upcoming?days=${days}`),
    stats: () => request('/appointments/stats'),
    get: (id) => request(`/appointments/${id}`),
    create: (data) => request('/appointments', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id, data) => request(`/appointments/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
    }),
    delete: (id) => request(`/appointments/${id}`, {
        method: 'DELETE',
    }),
};

export { ApiError };