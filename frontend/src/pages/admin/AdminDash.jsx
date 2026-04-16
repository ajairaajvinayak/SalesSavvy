import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';

const AdminDash = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/api/admin/stats');
                setStats(response.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    if (!stats) return <div className="page-center">Loading Admin Dashboard...</div>;

    return (
        <div>
            <h2 style={{ marginBottom: '2rem' }}>Admin <span className="accent">Dashboard</span></h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '0.5rem' }}>Total Revenue</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--success)' }}>
                        ${stats.totalRevenue.toFixed(2)}
                    </div>
                </div>
                
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '0.5rem' }}>Total Orders</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--accent)' }}>
                        {stats.totalOrders}
                    </div>
                </div>
                
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '0.5rem' }}>Registered Users</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--primary)' }}>
                        {stats.totalUsers}
                    </div>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Quick Actions</h3>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-primary" onClick={() => alert('Product management UI would go here')}>Manage Products</button>
                    <button className="btn-primary-outline" onClick={() => alert('Order management UI would go here')}>Manage Orders</button>
                </div>
            </div>
        </div>
    );
};

export default AdminDash;
