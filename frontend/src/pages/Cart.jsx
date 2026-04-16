import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchCart = async () => {
        try {
            const response = await api.get('/api/cart');
            setCart(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const updateQty = async (itemId, qty) => {
        if (qty < 1) return;
        try {
            await api.put(`/api/cart/items/${itemId}?quantity=${qty}`);
            fetchCart();
        } catch (err) {
            alert(err.response?.data?.error || "Error updating quantity");
        }
    };

    const removeItem = async (itemId) => {
        try {
            await api.delete(`/api/cart/items/${itemId}`);
            fetchCart();
        } catch (err) {
            console.error(err);
        }
    };

    const handleCheckout = () => {
        if (cart && cart.items.length > 0) {
           navigate('/checkout'); // We'll mock this or create simple prompt
        }
    }

    if (loading) return <div className="page-center">Loading cart...</div>;

    if (!cart || cart.items.length === 0) {
        return (
            <div className="page-center">
                <h2>Your Cart is Empty</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
                <button className="btn-primary" onClick={() => navigate('/products')}>Start Shopping</button>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <h2>Shopping <span className="accent">Cart</span></h2>
            
            <div className="cart-container">
                <div className="cart-items glass-panel">
                    {cart.items.map(item => (
                        <div key={item.cartItemId} className="cart-item">
                            <img src={item.imageUrl || 'https://via.placeholder.com/100'} alt={item.productName} />
                            <div className="item-details">
                                <h3>{item.productName}</h3>
                                <p className="item-price">${item.price.toFixed(2)}</p>
                            </div>
                            <div className="item-actions">
                                <div className="qty-controls">
                                    <button onClick={() => updateQty(item.cartItemId, item.quantity - 1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQty(item.cartItemId, item.quantity + 1)}>+</button>
                                </div>
                                <button className="btn-remove" onClick={() => removeItem(item.cartItemId)}>Remove</button>
                            </div>
                            <div className="item-subtotal">
                                ${item.subtotal.toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-summary glass-panel">
                    <h3>Order Summary</h3>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${cart.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="summary-total">
                        <span>Total</span>
                        <span>${cart.totalAmount.toFixed(2)}</span>
                    </div>
                    <button className="btn-primary" style={{ width: '100%' }} onClick={handleCheckout}>
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
