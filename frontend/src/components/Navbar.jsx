import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <div className="nav-brand" onClick={() => navigate('/')}>
                <h2>Sales<span className="accent">Savvy</span></h2>
            </div>
            <div className="nav-links">
                <Link to="/products">Shop</Link>
                {user ? (
                    <>
                        <Link to="/cart" className="cart-link">Cart</Link>
                        <Link to="/orders">Orders</Link>
                        {user.role === 'ADMIN' && (
                            <Link to="/admin" className="admin-link">Dashboard</Link>
                        )}
                        <button onClick={logout} className="btn-logout">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn-link">Login</Link>
                        <Link to="/register" className="btn-primary-outline">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
