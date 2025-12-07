import { createContext, useContext, useState, useEffect } from 'react';

/**
 * AuthContext - Encapsulated Authentication Module
 * 
 * Implements OOP principles:
 * - Encapsulation: Admin state is private, only modifiable via login/logout
 * - Abstraction: Exposes simple isAdmin property without revealing internal logic
 */

// Private credentials (encapsulated)
const ADMIN_EMAIL = 'bootfete2k26@gmail.com';
const ADMIN_PASSWORD = 'BootFete@2K26';
const STORAGE_KEY = 'bootfete_admin_auth';

// Create context (private state container)
const AuthContext = createContext(null);

/**
 * AuthProvider - Wraps app and provides auth state
 * Only this module can modify authentication state (encapsulation)
 */
export const AuthProvider = ({ children }) => {
    const [authState, setAuthState] = useState({
        isAuthenticated: false,
        email: null
    });

    // Restore session on mount
    useEffect(() => {
        const stored = sessionStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (parsed.isAuthenticated && parsed.email === ADMIN_EMAIL) {
                    setAuthState(parsed);
                }
            } catch {
                sessionStorage.removeItem(STORAGE_KEY);
            }
        }
    }, []);

    /**
     * login - Authenticate admin user
     * @param {string} email - Admin email
     * @param {string} password - Admin password
     * @returns {{ success: boolean, error?: string }}
     */
    const login = (email, password) => {
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            const newState = { isAuthenticated: true, email };
            setAuthState(newState);
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
            return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
    };

    /**
     * logout - Clear admin session
     */
    const logout = () => {
        setAuthState({ isAuthenticated: false, email: null });
        sessionStorage.removeItem(STORAGE_KEY);
    };

    // Abstracted interface - exposes only necessary functions
    const value = {
        isAdmin: authState.isAuthenticated,
        email: authState.email,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

/**
 * useAuth - Custom hook for accessing auth state
 * Abstracts away implementation details
 * @returns {{ isAdmin: boolean, email: string|null, login: Function, logout: Function }}
 */
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
