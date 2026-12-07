import { useCallback, useEffect, useState } from "react";
import * as api from "../api.js";
import { AuthContext } from "./authContext.js";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [checking, setChecking] = useState(Boolean(api.getToken()));

    const logout = useCallback(() => {
        api.setToken(null);
        setUser(null);
        setChecking(false);
    }, []);

    useEffect(() => {
        api.setUnauthorizedHandler(logout);

        if (!api.getToken()) {
            return;
        }

        let active = true;

        api.fetchMe()
            .then((currentUser) => {
                if (active) {
                    setUser(currentUser);
                }
            })
            .catch(() => {
                if (active) {
                    logout();
                }
            })
            .finally(() => {
                if (active) {
                    setChecking(false);
                }
            });

        return () => {
            active = false;
        };
    }, [logout]);

    async function login(email, password) {
        const { token, user: currentUser } = await api.login(
            email,
            password
        );

        api.setToken(token);
        setUser(currentUser);
        setChecking(false);
    }

    async function register(name, email, password) {
        const { token, user: currentUser } = await api.register(
            name,
            email,
            password
        );

        api.setToken(token);
        setUser(currentUser);
        setChecking(false);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                checking,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
