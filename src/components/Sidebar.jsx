import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ListTree, ShoppingBag, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { user, logout } = useAuth();

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <ShieldCheck size={28} style={{ color: 'var(--primary)' }} />
                <span>Nexus Admin</span>
            </div>

            <nav style={{ flex: 1 }}>
                <div style={{ padding: '0 0.5rem', marginBottom: '0.5rem', fontSize: '0.75rem', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Navigation
                </div>
                <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <LayoutDashboard size={18} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/master" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <ListTree size={18} />
                    <span>Categories</span>
                </NavLink>

                <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <ShoppingBag size={18} />
                    <span>Products</span>
                </NavLink>
            </nav>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
                <div style={{ padding: '0 0.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '999px', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600', fontSize: '0.875rem' }}>
                        {user?.name?.[0]?.toUpperCase()}
                    </div>
                    <div style={{ overflow: 'hidden' }}>
                        <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Administrator</div>
                    </div>
                </div>
                <button onClick={logout} className="nav-link" style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                    <LogOut size={18} />
                    <span>Sign out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
