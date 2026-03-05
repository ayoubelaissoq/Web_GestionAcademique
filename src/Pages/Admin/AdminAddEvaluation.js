import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Logo from './img/logo.png';
import ImgProfile from './img/imgProfile.jpeg';
import '../Admin/Style/AdminHome.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const FormateurDashboard = () => {


    const [formData, setFormData] = useState({
      id: '',
      filiere: '',
      date: '',
      groupe: '',
      module: '',
      type: '',
      questions: '',
      reponses: ''
    });
  
    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData({
        ...formData,
        [name]: value
      });
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Données du formulaire soumises:', formData);
      // Ici vous pourriez envoyer les données à une API
    };
  
    const handleReset = () => {
      setFormData({
        id: '',
        filiere: '',
        date: '',
        groupe: '',
        module: '',
        type: '',
        questions: '',
        reponses: ''
      });
    };
  




  const [imageSrc, setImageSrc] = useState(ImgProfile);
  const fileInputRef = useRef(null);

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


  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="logo">
          <img src={Logo} width="250" height="125" alt="Logo" />
        </div>

        <nav className="navigation">
          <Link to="/AdminHome" className="nav-item ">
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
            onClick={() => toggleDropdown('evaluation')} style={{ backgroundColor: 'white', color: '#7AB2B2' }}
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
              <Link to="/AdminAddEvaluation" className="dropdown-item active" style={{ backgroundColor: 'white', color: '#7AB2B2' }}>Update</Link>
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
      <header className="header d-flex justify-content-between align-items-center" style={{ position: 'relative' }}>
          {/* Centered Course Title */}
          <div style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)'
          }}>
            <h2 style={{
              color: '#7AB2B2',
              fontSize: '2rem',
              fontWeight: '500',
              whiteSpace: 'nowrap',
              margin: 0
            }}>
              <span style={{ margin: '0 10px' }}>—</span>
              Add Evaluation
              <span style={{ margin: '0 10px' }}>—</span>
            </h2>
          </div>

          <div style={{ marginLeft: 'auto' }}>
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
            <span className="profile-text">Admin</span>
          </div>
        </header>




        <div className="course-container">
      <h2 className="course-title">Ajouter des Evaluations</h2>
      <div className="course-card">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="id" className="form-label">ID :</label>
              <input
                type="text"
                className="form-control custom-input"
                id="id"
                name="id"
                value={formData.id}
                onChange={handleChange}
                placeholder="ID"
              />
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="Filière" className="form-label">Filière :</label>
              <input
                type="text"
                className="form-control custom-input"
                id="Filière"
                name="Filière"
                value={formData.filiere}
                onChange={handleChange}
                placeholder="Filière"
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="Date" className="form-label">Date :</label>
              <input
                type="Date"
                className="form-control custom-input"
                id="Date"
                name="Date"
                value={formData.date}
                onChange={handleChange}
                placeholder="Date"
              />
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="Groupe" className="form-label">Groupe :</label>
              <input
                type="text"
                className="form-control custom-input"
                id="Groupe"
                name="Groupe"
                value={formData.groupe}
                onChange={handleChange}
                placeholder="Groupe"
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="Module" className="form-label">Module :</label>
              <input
                type="text"
                className="form-control custom-input"
                id="Module"
                name="Module"
                value={formData.module}
                onChange={handleChange}
                placeholder="Module"                               
              />
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="Type" className="form-label">Type :</label>
              <input
                type="text"
                className="form-control custom-input"
                id="Type"
                name="Type"
                value={formData.type}
                onChange={handleChange}
                placeholder="Type"
              />
            </div>
          </div>
          <div className="row">
          <div className="col-md-6 mb-3">
              <label htmlFor="Qestions" className="form-label">Qestions :</label>
              <textarea
                className="form-control custom-textarea"
                id="Qestions"
                name="Qestions"
                value={formData.questions}
                onChange={handleChange}
                rows="3"
                placeholder="Qestions"
              ></textarea>
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="Réponses" className="form-label">Réponses :</label>
              <textarea
                className="form-control custom-textarea"
                id="Réponses"
                name="Réponses"
                value={formData.reponses}
                onChange={handleChange}
                rows="3"
                placeholder="Réponses"
              ></textarea>
            </div>
          </div>

          <div className="form-buttons">
            <button 
              type="button" 
              className="btn-cancel"
              onClick={handleReset}
            >
              Annuler
            </button>
            <button 
              type="submit" 
              className="btn-update"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>

      </main>
    </div>
  );
};

export default FormateurDashboard;   