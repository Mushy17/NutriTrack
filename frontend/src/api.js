export const API_URL =
    import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const TOKEN_KEY = "nutritrack_token";

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
    if (token) {
        localStorage.setItem(TOKEN_KEY, token);
    } else {
        localStorage.removeItem(TOKEN_KEY);
    }
}

let onUnauthorized = () => {};

export function setUnauthorizedHandler(handler) {
    onUnauthorized = handler;
}

async function request(path, options = {}) {
    const token = getToken();

    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers
        }
    });

    if (!res.ok) {
        const body = await res.json().catch(() => ({}));

        if (
            res.status === 401 &&
            token &&
            !path.startsWith("/auth/")
        ) {
            onUnauthorized();
        }

        throw new Error(
            body.error || `Server error: ${res.status}`
        );
    }

    return res.status === 204 ? null : res.json();
}

export function login(email, parola) {
    return request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, parola })
    });
}

export function register(nume, email, parola) {
    return request("/auth/register", {
        method: "POST",
        body: JSON.stringify({ nume, email, parola })
    });
}

export function fetchMe() {
    return request("/auth/me");
}

export function fetchEntries() {
    return request("/entries");
}

export function fetchEntry(id) {
    return request(`/entries/${id}`);
}

export function createEntry(entry) {
    return request("/entries", {
        method: "POST",
        body: JSON.stringify(entry)
    });
}

export function updateEntry(id, changes) {
    return request(`/entries/${id}`, {
        method: "PATCH",
        body: JSON.stringify(changes)
    });
}

export function deleteEntry(id) {
    return request(`/entries/${id}`, {
        method: "DELETE"
    });
}

export function fetchCategories() {
    return request("/categories");
}
