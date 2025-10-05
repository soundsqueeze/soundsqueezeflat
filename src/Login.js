import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      // Simulate login
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', email);
      navigate('/dashboard');
    } else {
      alert('Please enter both email and password');
    }
  };

  const handleSocialLogin = (provider) => {
    // Simulate social login
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userEmail', `user@${provider}.com`);
    navigate('/dashboard');
  };

  return (
    <div className="container">
      <div className="content-area">
        <div className="header">
          <h1 className="brand">Sound Squeeze</h1>
        </div>

        <div className="login-form-container">
          <div className="login-form">
            <h2 className="welcome-title">Welcome back!</h2>
            <p className="welcome-subtitle">Please sign in to your account</p>
            

            <form className="form" onSubmit={handleEmailLogin}>
              <div className="input-group">
                <label className="input-label">Email Address</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label className="input-label">Password</label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="signin-btn">
                Sign In
              </button>
            </form>

            <div className="separator">
              <span className="separator-text">Or continue with</span>
            </div>

            <div className="social-login">
              <button 
                className="social-btn"
                onClick={() => handleSocialLogin('google')}
              >
                Google
              </button>
              <button 
                className="social-btn"
                onClick={() => handleSocialLogin('apple')}
              >
                Apple
              </button>
            </div>

            <div className="signup-link">
              <span className="signup-text">Don't have an account?</span>
              <a href="/signup" className="signup-link-text" style={{ color: '#FFD700', textDecoration: 'none' }}>Sign up</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
