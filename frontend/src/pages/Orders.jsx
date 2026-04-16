import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get('/api/orders');
                setOrders(response.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const getStatusColor = (status) => {
        switch(status) {
            case 'PENDING': return '#f59e0b';
            case 'CONFIRMED': return '#3b82f6';
            case 'SHIPPED': return '#8b5cf6';
            case 'DELIVERED': return '#10b981';
            case 'CANCELLED': return '#ef4444';
            default: return 'white';
        }
    };

    if (loading) return <div className="page-center">Loading orders...</div>;

    if (orders.length === 0) {
        return (
            <div className="page-center">
                <h2>No Orders Yet</h2>
                <p style={{ color: 'var(--text-muted)' }}>When you place an order, it will appear here.</p>
            </div>
        );
    }

    return (
        <div>
            <h2 style={{ marginBottom: '2rem' }}>Order <span className="accent">History</span></h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {orders.map(order => (
                    <div key={order.id} className="glass-panel" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                            <div>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Order #{order.id}</span>
                                <h3 style={{ marginTop: '0.25rem' }}>${order.totalAmount.toFixed(2)}</h3>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ 
                                    padding: '0.25rem 0.75rem', 
                                    borderRadius: '50px', 
                                    fontSize: '0.85rem', 
                                    fontWeight: '600',
                                    backgroundColor: `${getStatusColor(order.status)}20`,
                                    color: getStatusColor(order.status),
                                    border: `1px solid ${getStatusColor(order.status)}40`
                                }}>
                                    {order.status}
                                </span>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                                    {new Date(order.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {order.items.map(item => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                                    <span>{item.quantity}x {item.productName}</span>
                                    <span>${item.subtotal.toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
