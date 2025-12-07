import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const { isAdmin } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [location]);

    const isActive = (path) => {
        return location.pathname === path;
    };

    const toggleMobile = () => {
        setMobileOpen(!mobileOpen);
    };

    return (
        <nav className={`navbar glass-navbar ${scrolled ? 'scrolled' : ''}`}>
            {/* Left: BootFete Logo */}
            <Link to="/" className="navbar__logo-left">
                <img
                    src="/bootfete-logo.png"
                    alt="BootFete 2K26"
                    className="navbar__logo-img navbar__logo-img--bootfete"
                />
                <div className="navbar__brand">
                    <span className="navbar__logo-text">BOOTFETE 2K26</span>
                    <span className="navbar__logo-sub">QUANTEK</span>
                </div>
            </Link>

            {/* Mobile Menu Toggle */}
            <button className="navbar__mobile-toggle" onClick={toggleMobile} aria-label="Toggle menu">
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Center: Navigation Links */}
            <div className={`navbar__nav ${mobileOpen ? 'navbar__nav--open' : ''}`}>
                <Link
                    to="/"
                    className={`navbar__link ${isActive('/') ? 'active' : ''}`}
                >
                    Home
                </Link>
                <Link
                    to="/events"
                    className={`navbar__link ${isActive('/events') ? 'active' : ''}`}
                >
                    Events
                </Link>
                <Link
                    to="/about"
                    className={`navbar__link ${isActive('/about') ? 'active' : ''}`}
                >
                    About
                </Link>
                {isAdmin && (
                    <Link
                        to="/admin"
                        className={`navbar__link ${isActive('/admin') ? 'active' : ''}`}
                    >
                        Admin
                    </Link>
                )}
            </div>

            {/* Right: College Logo and Name */}
            <div className="navbar__logo-right">
                <div className="navbar__college-info">
                    <span className="navbar__college-name">BISHOP HEBER COLLEGE (AUTONOMOUS)</span>
                    <span className="navbar__college-location">Tiruchirappalli, Tamil Nadu, India</span>
                </div>
                <img
                    src="/assets/college-logo.png"
                    alt="Bishop Heber College"
                    className="navbar__logo-img navbar__logo-img--college"
                />
            </div>
        </nav>
    );
};

export default Navbar;
