import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../Style/Login.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Stocker le token et les informations de l'utilisateur
        localStorage.setItem('token', data.data.token);
        localStorage.setItem('userData', JSON.stringify(data.data.user));
        
        if (rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        }
        
        // Rediriger selon le rôle
        const role = data.data.user.role;
        if (role === 'stagiaire') {
          navigate('/Stagaire', { state: { userData: data.data.user } });
        } else if (role === 'formateur') {
          navigate('/Formateur', { state: { userData: data.data.user } });
        } else if (role === 'admin') {
          navigate('/AdminHome', { state: { userData: data.data.user } });
        } else {
          navigate('/dashboard', { state: { userData: data.data.user } });
        }
      } else {
        setError(data.message || 'Une erreur est survenue');
      }
    } catch (error) {
      setError('Erreur de connexion au serveur');
      console.error('Erreur:', error);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleGoogleLogin = () => {
    // Handle Google login
    console.log('Google login clicked');
  };

  const handleFacebookLogin = () => {
    // Handle Facebook login
    console.log('Facebook login clicked');
  };

  return (
    <div className="login-container">
      {/* Close button */}
      <button className="close-button" title="Close">
        ×
      </button>

      <div className="login-card">
        {/* Left side - Form */}
        <div className="form-container">
          <h2 className="login-title">Log in</h2>
          
          {error && <div className="alert alert-danger">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="input-group mb-3">
              <span className="input-icon">
                <i className="bi bi-envelope-fill"></i>
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group mb-3">
              <span className="input-icon">
                <i className="bi bi-lock-fill"></i>
              </span>
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="••••••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={togglePasswordVisibility}
              >
                <i className={`bi bi-${showPassword ? 'eye-slash-fill' : 'eye-fill'}`}></i>
              </button>
            </div>

            <div className="form-check mb-4">
              <input
                type="checkbox"
                className="form-check-input"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="rememberMe">
                Remember me
              </label>
            </div>

            <button type="submit" className="btn btn-primary login-button mb-4">
              Log in
            </button>

            <p className="text-center">
              Don't you have an Account?<Link to="/FormateurStagaire" className="sign-up-link">Sign Up</Link>
            </p>

            <div className="social-login-container">
              <button
                className="btn social-button google-button"
                onClick={handleGoogleLogin}
              >
                <span className="google-logo">G</span>
                Google Login
              </button>
              <button
                className="btn social-button facebook-button"
                onClick={handleFacebookLogin}
              >
                <i className="bi bi-facebook"></i>
                Facebook Login
              </button>
            </div>
          </form>
        </div>

        {/* Right side - Illustration */}
        <div className="illustration-container">
          <div className="illustration-content">
            <div className="illustration-image">
              <div className="user-with-computer">
                <div className="computer-monitor">
                  <div className="monitor-screen"></div>
                  <div className="monitor-base"></div>
                </div>
                <div className="user-figure">
                  <div className="user-head"></div>
                  <div className="user-body"></div>
                </div>
                <div className="security-elements">
                  <div className="lock-main"></div>
                  <div className="lock-secondary lock-left"></div>
                  <div className="lock-secondary lock-right"></div>
                </div>
              </div>
            </div>
            <h3 className="illustration-title">Lorem Ipsum</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;