import React from 'react';
import { Package, ListTree, ShoppingBag, TrendingUp, Users, ArrowUpRight } from 'lucide-react';
import { useData } from '../../context/DataContext';

const Dashboard = () => {
    const { categories, products } = useData();

    const stats = [
        { title: 'Total Categories', value: categories.length, icon: <ListTree size={20} />, color: '#2563eb', bg: '#eff6ff', trend: '+2 this week' },
        { title: 'Total Products', value: products.length, icon: <ShoppingBag size={20} />, color: '#e11d48', bg: '#fff1f2', trend: '+5 new' },
        { title: 'Active Users', value: '1,284', icon: <Users size={20} />, color: '#10b981', bg: '#f0fdf4', trend: '+12%' },
        { title: 'Gross Volume', value: '$42.5k', icon: <TrendingUp size={20} />, color: '#f59e0b', bg: '#fffbeb', trend: '+8.4%' },
    ];

    return (
        <div className="animate page-wrapper">
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>Overview</h1>
                <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Comprehensive summary of your store performance and inventory.</p>
            </header>

            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stats-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div className="stats-icon-container" style={{ backgroundColor: stat.bg, color: stat.color }}>
                                {stat.icon}
                            </div>
                            <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: '600', display: 'flex', alignItems: 'center' }}>
                                <ArrowUpRight size={12} /> {stat.trend}
                            </span>
                        </div>
                        <div className="stats-info" style={{ marginTop: '0.5rem' }}>
                            <h3>{stat.title}</h3>
                            <p>{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '2.5rem' }} className="data-table-container">
                <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: '600' }}>Recent Inventory Changes</h2>
                    <button style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: '500', background: 'none' }}>View all inventory</button>
                </div>
                <div className="table-responsive">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Product Details</th>
                                <th>Category</th>
                                <th>Unit Price</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.slice(0, 5).map(product => {
                                const category = categories.find(c => c.id === product.categoryId);
                                return (
                                    <tr key={product.id}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                                                <img src={product.image} alt="" style={{ width: '36px', height: '36px', borderRadius: '4px', objectFit: 'cover', border: '1px solid var(--border)' }} />
                                                <span style={{ fontWeight: '500' }}>{product.title}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span className="badge badge-gray">{category ? category.name : 'General'}</span>
                                        </td>
                                        <td style={{ fontWeight: '500' }}>${product.price}</td>
                                        <td><span className="badge badge-success">In Stock</span></td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
