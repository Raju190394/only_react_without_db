import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.email || !formData.password) {
            setError('Invalid credentials. Please try again.');
            return;
        }
        login({ email: formData.email, name: formData.email.split('@')[0] });
        navigate('/');
    };

    return (
        <div className="auth-layout">
            <div className="auth-card animate">
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ padding: '0.75rem', borderRadius: '12px', background: '#eff6ff', color: 'var(--primary)' }}>
                        <ShieldCheck size={32} />
                    </div>
                </div>

                <div className="auth-header" style={{ textAlign: 'center' }}>
                    <h1>Sign in</h1>
                    <p>Enter your credentials to access the admin panel</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <div className="input-wrapper">
                            <Mail size={16} />
                            <input
                                type="email"
                                className="input-field"
                                placeholder="admin@nexus.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <label style={{ marginBottom: 0 }}>Password</label>
                            <a href="#" style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Forgot password?</a>
                        </div>
                        <div className="input-wrapper">
                            <Lock size={16} />
                            <input
                                type="password"
                                className="input-field"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    {error && <p style={{ color: '#e11d48', fontSize: '0.75rem', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}

                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem' }}>
                        Sign in to Account
                    </button>
                </form>

                <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: '#64748b' }}>
                    New to Nexus? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Create an account</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
