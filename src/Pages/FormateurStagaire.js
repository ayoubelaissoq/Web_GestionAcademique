import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../Style/FormateurStagaire.css';

const UserSelection = () => {

  const navigate = useNavigate();

  const SelectFormateur = () => {
    navigate('/SignUpForma');
  };
  const SelectStagaire = () => {
    navigate('/SignUpStagai');
  };
  return (
    <div className="selection-container">
      <div className="selection-cards">
        {/* Carte Stagiaire */}
        <div className="selection-card" onClick={SelectStagaire}>
          <div className="icon-circle stagiaire">
            <svg width="70" height="50" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 15C18.3137 15 21 12.3137 21 9C21 5.68629 18.3137 3 15 3C11.6863 3 9 5.68629 9 9C9 12.3137 11.6863 15 15 15Z" fill="white"/>
              <path d="M15 18C8.92487 18 4 21.9249 4 26.7C4 27.4179 4.58208 28 5.3 28H24.7C25.4179 28 26 27.4179 26 26.7C26 21.9249 21.0751 18 15 18Z" fill="white"/>
            </svg>
          </div>
          <h3 className="card-title stagiaire-text">Stagiaire</h3>
          <p className="card-description">
            Inscrivez votre enfant ou créez un compte<br />
            parent pour suivre sa progression
          </p>
        </div>

        {/* Carte Formateur */}
        <div className="selection-card" onClick={SelectFormateur}>
          <div className="icon-circle formateur">
            <svg width="70" height="50" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 6H23C24.11 6 25 6.89 25 8V22C25 23.11 24.11 24 23 24H7C5.89 24 5 23.11 5 22V8C5 6.89 5.89 6 7 6H9" fill="white"/>
              <path d="M20 4H10C9.45 4 9 4.45 9 5V8C9 8.55 9.45 9 10 9H20C20.55 9 21 8.55 21 8V5C21 4.45 20.55 4 20 4Z" fill="white"/>
              <path d="M15 20V13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M11 17L15 13L19 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3 className="card-title formateur-text">Formateur</h3>
          <p className="card-description">
            Créez un compte enseignant pour gérer vos<br />
            classes et suivre vos élèves
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserSelection;