import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import '../Style/Profile.css';

const Profile = () => {
  const location = useLocation();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Récupérer les données de l'utilisateur depuis le localStorage
    const storedUserData = localStorage.getItem('userData');
    if (storedUserData) {
      setUserData(JSON.parse(storedUserData));
    }
  }, []);

  if (!userData) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <i className="bi bi-person-circle"></i>
          </div>
          <h2>{userData.name || 'Utilisateur'}</h2>
          <p className="role-badge">{userData.role}</p>
        </div>

        <div className="profile-details">
          <div className="detail-item">
            <i className="bi bi-envelope"></i>
            <span>{userData.email}</span>
          </div>
          {userData.phone && (
            <div className="detail-item">
              <i className="bi bi-telephone"></i>
              <span>{userData.phone}</span>
            </div>
          )}
          {userData.address && (
            <div className="detail-item">
              <i className="bi bi-geo-alt"></i>
              <span>{userData.address}</span>
            </div>
          )}
          {userData.department && (
            <div className="detail-item">
              <i className="bi bi-building"></i>
              <span>{userData.department}</span>
            </div>
          )}
        </div>

        <div className="profile-actions">
          <button className="btn btn-primary">
            <i className="bi bi-pencil"></i> Modifier le profil
          </button>
          <button className="btn btn-secondary">
            <i className="bi bi-key"></i> Changer le mot de passe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile; 