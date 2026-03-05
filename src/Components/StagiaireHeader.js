import React, { useState, useRef, useEffect } from 'react';
import ImgProfile from '../Pages/Stagaire/img/imgProfile.jpeg';

const StagiaireHeader = () => {
  const [userData, setUserData] = useState(null);
  const [imageSrc, setImageSrc] = useState(ImgProfile);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const response = await fetch('http://localhost:8000/api/user/profile', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          setUserData(data.data);
          localStorage.setItem('userData', JSON.stringify(data.data));
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des données utilisateur:', error);
      }
    };

    fetchUserData();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImageSrc(imageUrl);
    }
  };

  const getFullName = () => {
    if (!userData) return 'Stagiaire';
    return `${userData.firstName || ''} ${userData.name || ''}`;
  };

  return (
    <header className="header">
      <h1>Welcome {getFullName()}</h1>
      <div>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
          cursor: 'pointer'
        }}>
          <img
            src={imageSrc}
            alt="Profile"
            onClick={() => fileInputRef.current.click()}
            style={{
              height: '70px',
              width: '70px',
              borderRadius: '50%',
              objectFit: 'cover',
              backgroundColor: '#dfdfdf'
            }}
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            ref={fileInputRef}
            style={{ display: 'none' }}
          />
        </div>
        <span className="profile-text">{userData?.role || 'Stagiaire'}</span>
      </div>
    </header>
  );
};

export default StagiaireHeader; 