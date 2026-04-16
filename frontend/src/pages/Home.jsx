import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Next-Gen Tech. <br /> Premium Experience.
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                Sales Savvy brings you the latest electronics, accessories, and productivity tools with unparalleled service.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/products" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                    Shop Collection
                </Link>
                <Link to="/register" className="btn-primary-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                    Join Now
                </Link>
            </div>

            <div style={{ 
                marginTop: '5rem', 
                height: '400px', 
                background: 'url("https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&q=80") center/cover',
                borderRadius: '24px',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute', inset: 0, 
                    background: 'linear-gradient(to top, rgba(15,23,42,1) 0%, rgba(15,23,42,0) 100%)'
                }}></div>
            </div>
        </div>
    );
};

export default Home;
