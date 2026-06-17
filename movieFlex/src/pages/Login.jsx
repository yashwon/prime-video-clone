import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulate a backend call with hardcoded credentials
        setTimeout(() => {
            if (email === 'user@movie.com' && password === 'password123') {
                // Save user info
                localStorage.setItem('user', JSON.stringify({ email, name: 'Test User' }));
                
                // Redirect to home
                navigate('/');
            } else {
                setError('Invalid credentials. Use user@movie.com / password123');
            }
            setIsLoading(false);
        }, 800);
    };

    return (
        <div className="login-container">
            <div className="login-background">
                <div className="login-gradient-overlay"></div>
            </div>
            
            <div className="login-content">
                <div className="login-logo-container">
                    {/* Prime Video Logo */}
                    <Link to="/" className="login-logo">
                        <span className="logo-movie">prime</span><span className="logo-flex"> video</span>
                    </Link>
                </div>
                
                <div className="login-card">
                    <h1 className="login-title">Sign in</h1>
                    
                    {error && <div className="login-error">{error}</div>}
                    
                    <form onSubmit={handleLogin} className="login-form">
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="test@example.com"
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="password123"
                            />
                        </div>
                        
                        <button 
                            type="submit" 
                            className="login-button"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </form>
                    
                    <div className="login-divider">
                        <span>New to Prime Video?</span>
                    </div>
                    
                    <button className="create-account-button">
                        Create your Prime Video account
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
