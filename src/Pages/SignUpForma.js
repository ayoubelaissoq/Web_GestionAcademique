import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../Style/SignUpForma.css';

const FormateurRegistration = () => {
  const [formData, setFormData] = useState({
    cin: '',
    name: '',
    firstName: '',
    tel: '',
    address: '',
    birthDate: '',
    email: '',
    password: '',
    specialite: '',
    sexe: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});
    setSuccessMessage('');

    try {
      const response = await fetch('http://localhost:8000/api/register/formateur', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          ...formData,
          role: 'formateur'
        })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Store the token
        localStorage.setItem('token', data.data.token);
        setSuccessMessage('Registration successful! Redirecting...');
        // Redirect to formateur dashboard
        window.location.href = '/Formateur';
      } else {
        // Handle validation errors
        if (response.status === 422 && data.errors) {
          setErrors(data.errors);
        } else {
          setErrors({ submit: data.message || 'Registration failed. Please try again.' });
        }
      }
    } catch (error) {
      setErrors({ submit: 'Network error. Please check your connection.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="registration-modal">
        <button className="close-button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6 6L18 18" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <h2 className="modal-title">Create your account Formateur</h2>

        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        {errors.submit && (
          <div className="error-message">
            {errors.submit}
          </div>
        )}

        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="cin">C.I.N</label>
              <input
                type="text"
                id="cin"
                name="cin"
                placeholder="C.I.N"
                value={formData.cin}
                onChange={handleChange}
                className={errors.cin ? 'error' : ''}
              />
              {errors.cin && <span className="error-text">{errors.cin[0]}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-text">{errors.name[0]}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className={errors.firstName ? 'error' : ''}
              />
              {errors.firstName && <span className="error-text">{errors.firstName[0]}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="tel">Tel</label>
              <input
                type="tel"
                id="tel"
                name="tel"
                placeholder="Tel"
                value={formData.tel}
                onChange={handleChange}
                className={errors.tel ? 'error' : ''}
              />
              {errors.tel && <span className="error-text">{errors.tel[0]}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="address">Adresse</label>
              <input
                type="text"
                id="address"
                name="address"
                placeholder="Adresse"
                value={formData.address}
                onChange={handleChange}
                className={errors.address ? 'error' : ''}
              />
              {errors.address && <span className="error-text">{errors.address[0]}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="birthDate">Date of Birth</label>
              <input
                type="date"
                id="birthDate"
                name="birthDate"
                placeholder="DD/MM/YYYY"
                value={formData.birthDate}
                onChange={handleChange}
                className={errors.birthDate ? 'error' : ''}
              />
              {errors.birthDate && <span className="error-text">{errors.birthDate[0]}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-text">{errors.email[0]}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-text">{errors.password[0]}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="specialite">Specialite</label>
              <select
                id="specialite"
                name="specialite"
                value={formData.specialite}
                onChange={handleChange}
                className={errors.specialite ? 'error' : ''}
              >
                <option value="">Specialite</option>
                <option value="math">Mathematics</option>
                <option value="physics">Physics</option>
                <option value="chemistry">Chemistry</option>
                <option value="biology">Biology</option>
                <option value="computer-science">Computer Science</option>
              </select>
              {errors.specialite && <span className="error-text">{errors.specialite[0]}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="sexe">Sexe</label>
              <select
                id="sexe"
                name="sexe"
                value={formData.sexe}
                onChange={handleChange}
                className={errors.sexe ? 'error' : ''}
              >
                <option value="">Sexe</option>
                <option value="homme">Homme</option>
                <option value="femme">Femme</option>
              </select>
              {errors.sexe && <span className="error-text">{errors.sexe[0]}</span>}
            </div>
          </div>

          <button type="submit" className="submit-button" disabled={isLoading}>
            {isLoading ? 'Signing Up...' : 'Sign Up'}
          </button>

          <div className="login-link">
            Have a account? <Link to="/Login">Log In</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormateurRegistration;