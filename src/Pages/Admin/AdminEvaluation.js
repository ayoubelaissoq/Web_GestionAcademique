import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Logo from './img/logo.png';
import ImgProfile from './img/imgProfile.jpeg';
import { Eye, Edit } from 'react-feather';
import '../Admin/Style/AdminHome.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const FormateurDashboard = () => {



  const [evaluations] = useState([
    { id: 1, filiere: 'DD', groupe: '202', date: '01-05-2025', type: 'QCM', module: 'Frontend' },
    { id: 2, filiere: 'DD', groupe: '202', date: '01-05-2025', type: 'QCM', module: 'Frontend' },
    { id: 3, filiere: 'DD', groupe: '202', date: '01-05-2025', type: 'QCM', module: 'Frontend' },
    { id: 4, filiere: 'DD', groupe: '202', date: '01-05-2025', type: 'QCM', module: 'Frontend' },
    { id: 5, filiere: 'DD', groupe: '202', date: '01-05-2025', type: 'QCM', module: 'Frontend' },
    { id: 6, filiere: 'DD', groupe: '202', date: '01-05-2025', type: 'QCM', module: 'Frontend' },
    { id: 7, filiere: 'DD', groupe: '202', date: '01-05-2025', type: 'QCM', module: 'Frontend' },
  ]);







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
              <Link to="/AdminAddEvaluation" className="dropdown-item">Update</Link>
              <Link to="/AdminEvaluation" className="dropdown-item active" style={{ backgroundColor: 'white', color: '#7AB2B2' }}>Consulter</Link>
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
              Evaluation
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


        {/* Search Bar */}
        <div className="search-container my-5">
          <div className="search-wrapper mx-auto" style={{
            maxWidth: '650px',
            padding: '25px 30px',
          }}>
            <div className="input-group">
              <div className="input-group-prepend">
                <span className="input-group-text bg-transparent border-0" style={{ padding: '0 0 0 15px' }}>

                </span>
              </div>
              <input
                type="text"
                className="form-control border-0 bg-white shadow-none"
                placeholder="Search for courses..."
                style={{
                  padding: '0 0 0 15px',
                  height: '54px',
                  fontSize: '16px',
                  color: '#495057',
                  paddingLeft: '5px',
                  borderTopLeftRadius: '27px',
                  borderBottomLeftRadius: '27px'
                }}
              />
              <div className="input-group-append">
                <button
                  className="btn px-4"
                  style={{
                    backgroundColor: '#7AB2B2',
                    color: 'white',
                    height: '54px',
                    minWidth: '120px',
                    fontWeight: '500',
                    fontSize: '16px',
                    borderTopRightRadius: '27px',
                    borderBottomRightRadius: '27px',
                    boxShadow: '0 4px 10px rgba(122, 178, 178, 0.3)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>




        <div className="evaluation-container">
          <div className="card evaluation-card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Liste des Evaluation</h5>
              <button className="btn-modifier d-flex align-items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-pencil-square" viewBox="0 0 16 16">
                  <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                  <path fillRule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z" />
                </svg>
                Modifier
              </button>
            </div>
            <div className="table-responsive">
              <table className="table mb-0">
                <thead>
                  <tr className="header-row">
                    <th>ID</th>
                    <th>Filière</th>
                    <th>Groupe</th>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Module</th>
                    <th>Questions</th>
                    <th>Réponses</th>
                  </tr>
                </thead>
                <tbody>
                  {evaluations.map((evaluation, index) => (
                    <tr key={evaluation.id} className={index % 2 === 0 ? 'table-light' : ''}>
                      <td>{evaluation.id}</td>
                      <td>{evaluation.filiere}</td>
                      <td>{evaluation.groupe}</td>
                      <td>{evaluation.date}</td>
                      <td>{evaluation.type}</td>
                      <td>{evaluation.module}</td>

                      {/* Questions Actions */}
                      <td>
                        <div className="actions-cell">
                          <button className="btn-icon view-btn">
                            <Eye size={18} />
                          </button>
                          <button className="btn-icon edit-btn">
                            <Edit size={18} />
                          </button>
                        </div>
                      </td>

                      {/* Réponses Actions */}
                      <td>
                        <div className="actions-cell">
                          <button className="btn-icon view-btn">
                            <Eye size={18} />
                          </button>
                          <button className="btn-icon edit-btn">
                            <Edit size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

            </div>
          </div>
        </div>


      </main>
    </div>
  );
};

export default FormateurDashboard;   