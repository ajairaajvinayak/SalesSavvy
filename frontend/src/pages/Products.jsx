import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';
import './Products.css';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get('/api/products');
                setProducts(response.data);
            } catch (err) {
                console.error("Error fetching products", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleAddToCart = async (productId) => {
        try {
            await api.post('/api/cart/add', { productId, quantity: 1 });
            alert("Added to cart!"); // Will replace with toast later if needed
        } catch (err) {
            if (err.response?.status === 401) {
                navigate('/login');
            } else {
                alert(err.response?.data?.error || "Error adding to cart");
            }
        }
    };

    if (loading) return <div className="page-center">Loading products...</div>;

    return (
        <div className="products-page">
            <div className="products-header">
                <h2>Our <span className="accent">Collection</span></h2>
                <p>Discover premium tech & accessories.</p>
            </div>

            <div className="product-grid">
                {products.map(product => (
                    <div className="product-card glass-panel" key={product.id}>
                        <div className="img-container">
                            <img src={product.imageUrl || 'https://via.placeholder.com/300?text=No+Image'} alt={product.name} />
                            {product.stock === 0 && <div className="out-of-stock-badge">Out of Stock</div>}
                        </div>
                        <div className="product-info">
                            <span className="category-tag">{product.category}</span>
                            <h3>{product.name}</h3>
                            <p className="price">${product.price.toFixed(2)}</p>
                            <button 
                                className="btn-primary add-to-cart-btn"
                                onClick={() => handleAddToCart(product.id)}
                                disabled={product.stock === 0}
                            >
                                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;
