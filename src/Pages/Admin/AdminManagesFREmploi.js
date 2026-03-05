import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './img/logo.png';
import ImgProfile from './img/imgProfile.jpeg';
import '../Admin/Style/AdminHome.css';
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

    // Données des horaires
    const timeSlots = [
        '8:30 à 9:30', '9:30 à 10:30', '10:30 à 11:30', '11:30 à 12:30',
        '12:30 à 13:30', '13:30 à 14:30', '14:30 à 15:30', '15:30 à 16:30',
        '16:30 à 17:30', '17:30 à 18:30'
    ];

    // Données du planning - simplifiée pour l'exemple
    const scheduleData = {
        'Lundi': {
            '8:30 à 9:30': 'DD 202',
            '9:30 à 10:30': 'DD 202',
            '10:30 à 11:30': 'DD 202',
            '11:30 à 12:30': 'DD 202',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': 'DD 201',
            '15:30 à 16:30': 'DD 201',
            '16:30 à 17:30': 'DD 201',
            '17:30 à 18:30': 'DD 201'
        },
        'Mardi': {
            '8:30 à 9:30': '',
            '9:30 à 10:30': '',
            '10:30 à 11:30': '',
            '11:30 à 12:30': '',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': 'DD 101',
            '15:30 à 16:30': 'DD 101',
            '16:30 à 17:30': 'DD 101',
            '17:30 à 18:30': 'DD 101'
        },
        'Mercredi': {
            '8:30 à 9:30': 'DD 201',
            '9:30 à 10:30': 'DD 201',
            '10:30 à 11:30': 'DD 201',
            '11:30 à 12:30': 'DD 201',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': 'DD 202',
            '15:30 à 16:30': 'DD 202',
            '16:30 à 17:30': 'DD 202',
            '17:30 à 18:30': 'DD 202'
        },
        'Jeudi': {
            '8:30 à 9:30': 'DD 102',
            '9:30 à 10:30': 'DD 102',
            '10:30 à 11:30': 'DD 101',
            '11:30 à 12:30': 'DD 101',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': '',
            '15:30 à 16:30': '',
            '16:30 à 17:30': '',
            '17:30 à 18:30': ''
        },
        'vendredi': {
            '8:30 à 9:30': 'DD 201',
            '9:30 à 10:30': 'DD 201',
            '10:30 à 11:30': 'DD 202',
            '11:30 à 12:30': 'DD 201',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': 'DD 102',
            '15:30 à 16:30': 'DD 102',
            '16:30 à 17:30': 'DD 102',
            '17:30 à 18:30': 'DD 102'
        },
        'Samedi': {
            '8:30 à 9:30': 'DD 101 / DD 102',
            '9:30 à 10:30': 'DD 101 / DD 102',
            '10:30 à 11:30': 'DD 101 / DD 102',
            '11:30 à 12:30': 'DD 101 / DD 102',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': '',
            '15:30 à 16:30': '',
            '16:30 à 17:30': '',
            '17:30 à 18:30': ''
        }
    };

    // Fonction pour déterminer la classe CSS en fonction du contenu de la cellule
    const getCellClass = (content) => {
        if (!content) return '';

        if (content.includes('Back-end')) return 'backend';
        if (content.includes('Cloud Native')) return 'cloud-native';
        if (content.includes('Projet de Synthèse')) return 'projet-synthese';
        if (content.includes('Entrepreneuriat')) return 'entrepreneuriat';

        return '';
    };




      const navigate = useNavigate();
      const handleListFR = () => {
        navigate('/AdminManagesFR');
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
                        onClick={() => toggleDropdown('manage')} style={{ backgroundColor: 'white', color: '#7AB2B2' }}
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
                            <Link to="/AdminManagesFR" className="dropdown-item active" style={{ backgroundColor: 'white', color: '#7AB2B2' }}>Formateur</Link>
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
              Manages Formateur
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

                <div className="container-fluid stagiaires-container py-4">
                    <div className="header-section">
                        <div className="title-button">
                            <button onClick={handleListFR} className="btn-list">List of Formateur</button>
                        </div>
                    </div>

                    <div className="filters-section">
                        <div className="col-md-4 mb-3">
                            <select className="filter-select form-select">
                                <option>Speciality</option>
                                <option>Informatique</option>
                                <option>Génie Civil</option>
                                <option>Électronique</option>
                            </select>
                        </div>
                        <div className="col-md-4 mb-3">
                            <input
                                type="text"
                                className="filter  form-control" style={{ backgroundColor: '#ffffff' }}
                                placeholder="C.I.N"
                            />
                        </div>
                    </div>

                    <div className="schedule-actions">
                        <h3 className="fw-bold" style={{
                            fontSize: '1.5rem',
                            color: '#2c3e50',
                            position: 'relative',
                            paddingBottom: '8px'
                        }}>
                            <span style={{
                                position: 'absolute',
                                bottom: '0',
                                left: '0',
                                width: '60px',
                                height: '3px',
                                backgroundColor: '#7AB2B2',
                                borderRadius: '2px'
                            }}></span>
                            Schedule
                        </h3>
                        <button className="btn-modifier d-flex align-items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-pencil-square" viewBox="0 0 16 16">
                                <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                                <path fillRule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z" />
                            </svg>
                            Modifier
                        </button>
                    </div>

                    <div className="schedule-table-container">
                        <table className="schedule-table">
                            <thead>
                                <tr>
                                    <th></th>
                                    {timeSlots.map(slot => (
                                        <th key={slot}>{slot}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {Object.keys(scheduleData).map(day => (
                                    <tr key={day}>
                                        <td className="day-column">{day}</td>
                                        {timeSlots.map((slot, index) => {
                                            const cellContent = scheduleData[day][slot];
                                            const prevSlot = index > 0 ? timeSlots[index - 1] : null;

                                            // Skip rendering if this cell should be part of a colspan
                                            if (prevSlot && scheduleData[day][prevSlot] === cellContent && cellContent !== '') {
                                                return null;
                                            }

                                            // Calculate colspan
                                            let colspan = 1;
                                            if (cellContent !== '') {
                                                for (let i = index + 1; i < timeSlots.length; i++) {
                                                    if (scheduleData[day][timeSlots[i]] === cellContent) {
                                                        colspan++;
                                                    } else {
                                                        break;
                                                    }
                                                }
                                            }

                                            return cellContent ? (
                                                <td
                                                    key={`${day}-${slot}`}
                                                    className={getCellClass(cellContent)}
                                                    colSpan={colspan}
                                                >
                                                    {cellContent}
                                                </td>
                                            ) : (
                                                <td key={`${day}-${slot}`}></td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default FormateurDashboard;