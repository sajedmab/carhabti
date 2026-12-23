import { t } from '../i18n';
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';
import './Navbar.css';

const Navbar = ({ lang, mode, onLang, onMode }) => {
    const navigate = useNavigate();
    const location = useLocation();
    // Read stored user directly during render synchronized with route location
    const user = React.useMemo(() => {
        try {
            return JSON.parse(localStorage.getItem('user'));
        } catch {
            return null;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.key]);

    const [mobileOpen, setMobileOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        if (user?.id && user.role !== 'ADMIN') {
            api.get(`/customer/notifications/${user.id}/unread-count`)
                .then(res => setUnreadCount(res.data || 0))
                .catch(() => {});
        }
    }, [user?.id, user?.role]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    const handleLogoClick = (e) => {
        e.preventDefault();
        if (user?.role === 'ADMIN') navigate('/admin/dashboard');
        else if (user) navigate('/customer/dashboard');
        else navigate('/');
    };

    const links = !user
        ? [['/', 'Home'], ['/login', 'Login'], ['/signup', 'Sign up']]
        : user.role === 'ADMIN'
            ? [['/admin/dashboard', 'Fleet'], ['/admin/bookings', 'Bookings'], ['/admin/users', 'Users'], ['/admin/add-car', 'Add car']]
            : [['/customer/dashboard', 'Browse cars'], ['/customer/bookings', 'My bookings'], ['/customer/notifications', 'Notifications'], ['/customer/profile', 'My profile']];
    const item = ([to, label]) => (
        <NavLink key={to} to={to} end className="side-link">
            {t(label)}
            {label === 'Notifications' && unreadCount > 0 && <span className="side-badge">{unreadCount}</span>}
        </NavLink>
    );

    return (
        <>
            <header className="side-top">
                <button aria-label="Toggle menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>☰</button>
                <Link to="/" onClick={handleLogoClick} className="side-logo">Karh<span>abti</span></Link>
            </header>
            {mobileOpen && <div className="side-backdrop" onClick={() => setMobileOpen(false)} />}
            <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(false)}>
                <a href="/" onClick={handleLogoClick} className="side-logo">Karh<span>abti</span></a>
                <nav>
                    {links.map(item)}
                    <p>{t('Vehicle tools')}</p>
                    {[['/models', 'Car models'], ['/diagnostic', 'Diagnostic'], ['/diagrams', 'Diagrammes techniques']].map(item)}
                </nav>
                <div className="side-prefs" onClick={e => e.stopPropagation()}>
                    <select value={lang} onChange={e => onLang(e.target.value)} aria-label="Language">
                        <option value="ar">العربية</option>
                        <option value="fr">Français</option>
                        <option value="en">English</option>
                    </select>
                    <button onClick={onMode}>{t(mode === 'dark' ? 'Light mode' : 'Dark mode')}</button>
                </div>
                {user && (
                    <div className="side-user">
                        <strong>{user.name}</strong>
                        <small>{t(user.role === 'ADMIN' ? 'Administrator' : 'Customer')}</small>
                        <button onClick={handleLogout}>{t('Sign out')}</button>
                    </div>
                )}
            </aside>
        </>
    );
};

export default Navbar;
