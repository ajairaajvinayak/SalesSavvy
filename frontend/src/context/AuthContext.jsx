import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(localStorage.getItem('token') || null);

    useEffect(() => {
        if (token) {
            try {
                // Decode token to get username and role manually or trust localStorage
                // Simple implementation: assume role and username are already stored or decoded
                const storedUser = localStorage.getItem('user');
                if (storedUser) {
                     setUser(JSON.parse(storedUser));
                }
            } catch (error) {
                console.error("Invalid user data in storage");
                logout();
            }
        }
        setLoading(false);
    }, [token]);

    const login = (data) => {
        setToken(data.token);
        const userData = { username: data.username, role: data.role, id: data.userId };
        setUser(userData);
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
