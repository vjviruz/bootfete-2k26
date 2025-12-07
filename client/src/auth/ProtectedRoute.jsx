import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

/**
 * ProtectedRoute - Route guard for admin-only pages
 * Redirects unauthenticated users to Home page
 */
const ProtectedRoute = ({ children }) => {
    const { isAdmin } = useAuth();

    if (!isAdmin) {
        // Redirect to home if not authenticated as admin
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
