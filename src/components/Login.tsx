import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      switch (user.role) {
        case 'worker':
          navigate('/worker', { replace: true });
          break;
        case 'municipality':
          navigate('/municipality', { replace: true });
          break;
        case 'commissioner':
          navigate('/commissioner', { replace: true });
          break;
        default:
          navigate('/', { replace: true });
          break;
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const success = await login(username, password);
      if (!success) {
        setError('Invalid username or password');
      } else {
        // Redirect after successful login
        setTimeout(() => {
          if (user) {
            switch (user.role) {
              case 'worker':
                navigate('/worker', { replace: true });
                break;
              case 'municipality':
                navigate('/municipality', { replace: true });
                break;
              case 'commissioner':
                navigate('/commissioner', { replace: true });
                break;
              default:
                navigate('/', { replace: true });
                break;
            }
          }
        }, 100);
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🏛️ Civic Portal</h1>
          <p>Municipal Management System</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" disabled={loading} className="login-button">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        
        <div className="demo-credentials">
          <h3>Demo Credentials:</h3>
          <div className="credential-item">
            <strong>Worker:</strong> worker1 / worker123
          </div>
          <div className="credential-item">
            <strong>Municipality:</strong> municipality / municipality123
          </div>
          <div className="credential-item">
            <strong>Commissioner:</strong> commissioner / commissioner123
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
