import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Logo from './img/logo.png';
import ImgProfile from './img/imgProfile.jpeg';
import '../Formateur/Style/Formateur.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const FormateurDashboard = () => {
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
    absence: false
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
          <Link to="/Formateur" className="nav-item active">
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
                <Link to="/FormateurCoursUP" className="dropdown-item">Add</Link>
                <Link to="/FormateurCourse" className="dropdown-item">Consulter</Link>
              </div>
            )}

          <Link to="/FormateurNote" className="nav-item">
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
                <Link to="/FormateurEvaluationUP" className="dropdown-item">Add</Link>
                <Link to="/FormateurEvaluation" className="dropdown-item">Consulter</Link>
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
                <Link to="/FormateurAbssenceUP" className="dropdown-item">Add</Link>
                <Link to="/FormateurAbssence" className="dropdown-item">Consulter</Link>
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
            <span className="profile-text">Formateur</span>
          </div>
        </header>

        <div className="filters">
          <div className="filter-group">
            <label>Specialite :</label>
            <select className="filter-select">
              <option>Toutes les spécialités</option>
              <option>Développement Web</option>
              <option>Data Science</option>
              <option>Cybersecurity</option>
            </select>
          </div>
        </div>

        <section className="calendar-section">
          <h4 className="mb-4">Emploi du temps</h4>
          
          <div className="bg-white rounded p-3 shadow-sm">
            <div className="table-responsive">
              <table className="table table-bordered text-center">
                <thead>
                  <tr>
                    <th style={{ width: '10%' }}></th>
                    <th>8:30-9:30</th>
                    <th>9:30-10:30</th>
                    <th>10:30-11:30</th>
                    <th>11:30-12:30</th>
                    <th>12:30-13:30</th>
                    <th>13:30-14:30</th>
                    <th>14:30-15:30</th>
                    <th>15:30-16:30</th>
                    <th>16:30-17:30</th>
                    <th>17:30-18:30</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Lundi</td>
                    <td colSpan="4" className="bg-light text-center">DD101</td>
                    <td></td>
                    <td></td>
                    <td colSpan="4" className="bg-light text-center">DD103</td>
                  </tr>
                  <tr>
                    <td>Mardi</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td colSpan="4" className="bg-light text-center">DD101</td>
                  </tr>
                  <tr>
                    <td>Mercredi</td>
                    <td colSpan="4" className="bg-light text-center">DD101</td>
                    <td></td>
                    <td></td>
                    <td colSpan="4" className="bg-light text-center">DD103</td>
                  </tr>
                  <tr>
                    <td>Jeudi</td>
                    <td colSpan="2" className="bg-light text-center">DD102</td>
                    <td colSpan="2" className="bg-light text-center">DD103</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>Vendredi</td>
                    <td colSpan="2" className="bg-light text-center">DD101</td>
                    <td colSpan="2" className="bg-light text-center">DD102</td>
                    <td></td>
                    <td></td>
                    <td colSpan="3" className="bg-light text-center">DD102</td>
                  </tr>
                  <tr>
                    <td>Samedi</td>
                    <td colSpan="4" className="bg-light text-center">DD101 / DD102</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default FormateurDashboard;   