import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BsCheckCircleFill, BsXCircleFill, BsInfoCircleFill } from 'react-icons/bs';
import Logo from './img/logo.png';
import ImgProfile from './img/imgProfile.jpeg';
import '../Admin/Style/AdminHome.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const FormateurDashboard = () => {
  const [imageSrc, setImageSrc] = useState(ImgProfile);
  const fileInputRef = useRef(null);
  const [stagiaires, setStagiaires] = useState([]);
  const [selectedStagiaire, setSelectedStagiaire] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedStagiaire, setEditedStagiaire] = useState(null);

  useEffect(() => {
    fetchStagiaires();
  }, []);

  const fetchStagiaires = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/stagiaires');
      const data = await response.json();
      if (data.status === 'success') {
        setStagiaires(data.data);
      }
    } catch (error) {
      console.error('Error fetching stagiaires:', error);
    }
  };

  const handleDetails = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/stagiaires/${id}`);
      const data = await response.json();
      if (data.status === 'success') {
        setSelectedStagiaire(data.data);
        setShowDetails(true);
      }
    } catch (error) {
      console.error('Error fetching stagiaire details:', error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImageSrc(imageUrl);
    }
  };

  const [dropdowns, setDropdowns] = useState({
    course: false,
    evaluation: false,
    absence: false,
    manage: false
  });

  const toggleDropdown = (menu) => {
    setDropdowns(prev => ({
      ...Object.keys(prev).reduce((acc, key) => {
        acc[key] = key === menu ? !prev[key] : false;
        return acc;
      }, {})
    }));
  };

  const navigate = useNavigate();
  const RegistrantsStagiaire = () => {
    navigate('/AdminRegistrantsStagiaire');
  };
  const RegistrantsFormateur = () => {
    navigate('/AdminRegistrantsFormateur');
  };

  const handleEdit = () => {
    setEditedStagiaire({...selectedStagiaire});
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedStagiaire(null);
  };

  const handleSave = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/stagiaires/${selectedStagiaire.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editedStagiaire)
      });

      const data = await response.json();

      if (data.status === 'success') {
        // Show success message
        alert('Stagiaire mis à jour avec succès!');
        setIsEditing(false);
        setShowDetails(false);
        fetchStagiaires(); // Refresh the list
      } else {
        // Show error message
        alert(data.message || 'Erreur lors de la mise à jour du stagiaire');
      }
    } catch (error) {
      console.error('Error updating stagiaire:', error);
      alert('Erreur lors de la mise à jour du stagiaire');
    }
  };

  const handleApprove = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/api/stagiaires/${id}/approve`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      const data = await response.json();
      if (data.status === 'success') {
        alert('Stagiaire approuvé avec succès');
        fetchStagiaires(); // Rafraîchir la liste
      } else {
        alert(data.message || 'Erreur lors de l\'approbation du stagiaire');
      }
    } catch (error) {
      console.error('Error approving stagiaire:', error);
      alert('Erreur lors de l\'approbation du stagiaire');
    }
  };

  const handleReject = async (id) => {
    try {
      console.log('Tentative de suppression du stagiaire ID:', id);
      
      const response = await fetch(`http://localhost:8000/api/stagiaires/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include'
      });

      console.log('Réponse du serveur:', response.status, response.statusText);

      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        throw new Error('La réponse du serveur n\'est pas au format JSON');
      }

      if (!response.ok) {
        throw new Error(data.message || `Erreur serveur: ${response.status}`);
      }

      if (data.status === 'success') {
        console.log('Stagiaire supprimé avec succès');
        alert('Stagiaire supprimé avec succès');
        fetchStagiaires(); // Rafraîchir la liste
      } else {
        throw new Error(data.message || 'Erreur lors de la suppression du stagiaire');
      }
    } catch (error) {
      console.error('Erreur détaillée:', error);
      alert(error.message || 'Erreur lors de la suppression du stagiaire');
    }
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="logo">
          <img src={Logo} width="250" height="125" alt="Logo" />
        </div>

        <nav className="navigation">
          <Link to="/AdminHome" className="nav-item active">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            Home
          </Link>

          {/* Menu Course avec dropdown */}
          <button
            className="nav-link dropdown-toggle"
            onClick={() => toggleDropdown('course')}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.969 7.969 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
            </svg>
            Course
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
            </svg>

          </button>
          {dropdowns.course && (
            <div className="dropdown-menu show">
              <Link to="/AdminAddCourse" className="dropdown-item">Update</Link>
              <Link to="/AdminCourse" className="dropdown-item">Consulter</Link>
            </div>
          )}

          <Link to="/AdminNotes" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
            </svg>
            Notes
          </Link>

          {/* Menu Evaluation avec dropdown */}

          <button
            className="nav-link dropdown-toggle"
            onClick={() => toggleDropdown('evaluation')}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
              <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h8a2 2 0 00-2-2H5z" />
            </svg>
            Evaluation
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
            </svg>
          </button>
          {dropdowns.evaluation && (
            <div className="dropdown-menu show">
              <Link to="/AdminAddEvaluation" className="dropdown-item">Update</Link>
              <Link to="/AdminEvaluation" className="dropdown-item">Consulter</Link>
            </div>
          )}

          <Link to="/message" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            Message
          </Link>

          {/* Menu Absence avec dropdown */}

          <button
            className="nav-link dropdown-toggle"
            onClick={() => toggleDropdown('absence')}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            Absence
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
            </svg>
          </button>
          {dropdowns.absence && (
            <div className="dropdown-menu show">
              <Link to="/AdminAddAbssence" className="dropdown-item">Update</Link>
              <Link to="/AdminAbssence" className="dropdown-item">Consulter</Link>
            </div>
          )}
          <button
            className="nav-link dropdown-toggle"
            onClick={() => toggleDropdown('manage')}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Manage
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
            </svg>
          </button>
          {dropdowns.manage && (
            <div className="dropdown-menu show">
              <Link to="/AdminManagesST" className="dropdown-item">Stagiaire</Link>
              <Link to="/AdminManagesFR" className="dropdown-item">Formateur</Link>
            </div>
          )}
        </nav>

        <button className="logout-button">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
          </svg>
          Log Out
        </button>
      </aside>

      <main className="main-content">
        <header className="header">
          <h1>Welcome Full Name</h1>
          <div>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer'
            }}>
              <img
                src={imageSrc} // Utilise directement imageSrc qui contient ImgProfile par défaut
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
            <span className="profile-text">Admin</span>
          </div>
        </header>
        <div className="content px-4 py-3">
          {/* Buttons */}
          <div className="d-flex justify-content-center mb-4 registrant-buttons">
            <button className="btn registrant-btn me-4" onClick={RegistrantsStagiaire}>List of registrants Stagiaire</button>
            <button className="btn registrant-btn" onClick={RegistrantsFormateur}>List of registrants Formateur</button>
          </div>

          <div className="registrants-table-container">
            <h2 className="registrants-table-title">List of registrants Stagaire</h2>
            
            <div className="registrants-table">
              <table>
                <thead>
                  <tr>
                    <th>C.I.N</th>
                    <th>Nom et Prenom</th>
                    <th>Date de naissance</th>
                    <th>Email</th>
                    <th>Groupe</th>
                    <th>Filière</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                
                <tbody>
                  {stagiaires.map((stagiaire) => (
                    <tr key={stagiaire.id}>
                      <td>{stagiaire.cin}</td>
                      <td>{`${stagiaire.name} ${stagiaire.firstName}`}</td>
                      <td>{new Date(stagiaire.birthDate).toLocaleDateString()}</td>
                      <td>{stagiaire.email}</td>
                      <td>{stagiaire.groupe}</td>
                      <td>{stagiaire.sector}</td>
                      <td className="actions-cell">
                        <button 
                          className="action-button details" 
                          onClick={() => handleDetails(stagiaire.id)}
                        >
                          <BsInfoCircleFill />
                        </button>
                        <button 
                          className="action-button approve" 
                          onClick={() => handleApprove(stagiaire.id)}
                        >
                          <BsCheckCircleFill />
                        </button>
                        <button 
                          className="action-button reject" 
                          onClick={() => handleReject(stagiaire.id)}
                        >
                          <BsXCircleFill />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Details Modal */}
          {showDetails && selectedStagiaire && (
            <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header bg-info text-white">
                    <h5 className="modal-title">Stagiaire Details</h5>
                    <button 
                      type="button" 
                      className="btn-close btn-close-white" 
                      onClick={() => {
                        setShowDetails(false);
                        setIsEditing(false);
                      }}
                    ></button>
                  </div>
                  <div className="modal-body">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">C.I.N:</label>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-control"
                            value={editedStagiaire.cin}
                            onChange={(e) => setEditedStagiaire({...editedStagiaire, cin: e.target.value})}
                          />
                        ) : (
                          <p>{selectedStagiaire.cin}</p>
                        )}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Nom:</label>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-control"
                            value={editedStagiaire.name}
                            onChange={(e) => setEditedStagiaire({...editedStagiaire, name: e.target.value})}
                          />
                        ) : (
                          <p>{selectedStagiaire.name}</p>
                        )}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Prénom:</label>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-control"
                            value={editedStagiaire.firstName}
                            onChange={(e) => setEditedStagiaire({...editedStagiaire, firstName: e.target.value})}
                          />
                        ) : (
                          <p>{selectedStagiaire.firstName}</p>
                        )}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Date de naissance:</label>
                        {isEditing ? (
                          <input
                            type="date"
                            className="form-control"
                            value={editedStagiaire.birthDate.split('T')[0]}
                            onChange={(e) => setEditedStagiaire({...editedStagiaire, birthDate: e.target.value})}
                          />
                        ) : (
                          <p>{new Date(selectedStagiaire.birthDate).toLocaleDateString()}</p>
                        )}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Email:</label>
                        {isEditing ? (
                          <input
                            type="email"
                            className="form-control"
                            value={editedStagiaire.email}
                            onChange={(e) => setEditedStagiaire({...editedStagiaire, email: e.target.value})}
                          />
                        ) : (
                          <p>{selectedStagiaire.email}</p>
                        )}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Téléphone:</label>
                        {isEditing ? (
                          <input
                            type="tel"
                            className="form-control"
                            value={editedStagiaire.tel}
                            onChange={(e) => setEditedStagiaire({...editedStagiaire, tel: e.target.value})}
                          />
                        ) : (
                          <p>{selectedStagiaire.tel}</p>
                        )}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Adresse:</label>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-control"
                            value={editedStagiaire.address}
                            onChange={(e) => setEditedStagiaire({...editedStagiaire, address: e.target.value})}
                          />
                        ) : (
                          <p>{selectedStagiaire.address}</p>
                        )}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Groupe:</label>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-control"
                            value={editedStagiaire.groupe}
                            onChange={(e) => setEditedStagiaire({...editedStagiaire, groupe: e.target.value})}
                          />
                        ) : (
                          <p>{selectedStagiaire.groupe}</p>
                        )}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Filière:</label>
                        {isEditing ? (
                          <select
                            className="form-select"
                            value={editedStagiaire.sector}
                            onChange={(e) => setEditedStagiaire({...editedStagiaire, sector: e.target.value})}
                          >
                            <option value="tdi">TDI</option>
                            <option value="tri">TRI</option>
                            <option value="dev">DEV</option>
                            <option value="multimedia">Multimedia</option>
                          </select>
                        ) : (
                          <p>{selectedStagiaire.sector}</p>
                        )}
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Sexe:</label>
                        {isEditing ? (
                          <select
                            className="form-select"
                            value={editedStagiaire.sexe}
                            onChange={(e) => setEditedStagiaire({...editedStagiaire, sexe: e.target.value})}
                          >
                            <option value="homme">Homme</option>
                            <option value="femme">Femme</option>
                          </select>
                        ) : (
                          <p>{selectedStagiaire.sexe}</p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer">
                    {isEditing ? (
                      <>
                        <button 
                          type="button" 
                          className="btn btn-secondary" 
                          onClick={handleCancel}
                        >
                          Annuler
                        </button>
                        <button 
                          type="button" 
                          className="btn btn-success" 
                          onClick={handleSave}
                        >
                          Enregistrer
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          type="button" 
                          className="btn btn-secondary" 
                          onClick={() => setShowDetails(false)}
                        >
                          Fermer
                        </button>
                        <button 
                          type="button" 
                          className="btn btn-primary" 
                          onClick={handleEdit}
                        >
                          Modifier
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default FormateurDashboard;   