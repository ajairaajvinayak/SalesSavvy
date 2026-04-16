import { useState } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/api/orders', { shippingAddress: address });
            alert('Order placed successfully!');
            navigate('/orders');
        } catch (err) {
            alert(err.response?.data?.error || "Error placing order");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-center">
            <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2.5rem', textAlign: 'left' }}>
                <h2 style={{ marginBottom: '2rem' }}>Checkout</h2>
                <form onSubmit={handlePlaceOrder}>
                    <div className="form-group">
                        <label>Shipping Address</label>
                        <textarea 
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            required
                            rows="4"
                            style={{
                                width: '100%', padding: '1rem', borderRadius: '8px', 
                                background: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--border-color)',
                                color: 'white', fontFamily: 'inherit', resize: 'vertical'
                            }}
                            placeholder="Enter your full shipping address..."
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                        {loading ? 'Processing...' : 'Place Order'}
                    </button>
                    <button type="button" className="btn-link" style={{ width: '100%', marginTop: '1rem' }} onClick={() => navigate('/cart')}>
                        Back to Cart
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
