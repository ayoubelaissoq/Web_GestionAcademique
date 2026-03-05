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
            '8:30 à 9:30': 'Back-end',
            '9:30 à 10:30': 'Back-end',
            '10:30 à 11:30': 'Back-end',
            '11:30 à 12:30': 'Back-end',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': 'Cloud Native',
            '15:30 à 16:30': 'Cloud Native',
            '16:30 à 17:30': 'Cloud Native',
            '17:30 à 18:30': 'Cloud Native'
        },
        'Mardi': {
            '8:30 à 9:30': '',
            '9:30 à 10:30': '',
            '10:30 à 11:30': '',
            '11:30 à 12:30': '',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': 'Projet de Synthèse',
            '15:30 à 16:30': 'Projet de Synthèse',
            '16:30 à 17:30': 'Projet de Synthèse',
            '17:30 à 18:30': 'Projet de Synthèse'
        },
        'Mercredi': {
            '8:30 à 9:30': 'Entrepreneuriat',
            '9:30 à 10:30': 'Entrepreneuriat',
            '10:30 à 11:30': 'Entrepreneuriat',
            '11:30 à 12:30': 'Entrepreneuriat',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': 'Entrepreneuriat',
            '15:30 à 16:30': 'Entrepreneuriat',
            '16:30 à 17:30': 'Entrepreneuriat',
            '17:30 à 18:30': 'Entrepreneuriat'
        },
        'Jeudi': {
            '8:30 à 9:30': 'Back-end',
            '9:30 à 10:30': 'Back-end',
            '10:30 à 11:30': 'Back-end',
            '11:30 à 12:30': 'Back-end',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': '',
            '15:30 à 16:30': '',
            '16:30 à 17:30': '',
            '17:30 à 18:30': ''
        },
        'vendredi': {
            '8:30 à 9:30': 'Entrepreneuriat',
            '9:30 à 10:30': 'Entrepreneuriat',
            '10:30 à 11:30': 'Cloud Native',
            '11:30 à 12:30': 'Cloud Native',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': 'Projet de Synthèse',
            '15:30 à 16:30': 'Projet de Synthèse',
            '16:30 à 17:30': 'Projet de Synthèse',
            '17:30 à 18:30': 'Projet de Synthèse'
        },
        'Samedi': {
            '8:30 à 9:30': 'Projet de Synthèse/Cloud Native',
            '9:30 à 10:30': 'Projet de Synthèse/Cloud Native',
            '10:30 à 11:30': 'Projet de Synthèse/Cloud Native',
            '11:30 à 12:30': 'Projet de Synthèse/Cloud Native',
            '12:30 à 13:30': '',
            '13:30 à 14:30': '',
            '14:30 à 15:30': 'Entrepreneuriat',
            '15:30 à 16:30': 'Entrepreneuriat',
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
    const handleListST = () => {
        navigate('/AdminManagesST');
    };

    return (
        <div className="dashboard-container">
            <aside className="sidebar">
                <div className="logo">
                    <img src={Logo} width="250" height="125" alt="Logo" />
                </div>

                <nav className="navigation">
                    <Link to="/AdminHome" className="nav-item ">
                        Home
                    </Link>

                    {/* Menu Course avec dropdown */}
                    <button className="nav-link dropdown-toggle" onClick={() => toggleDropdown('course')} >
                        Course
                    </button>
                    {dropdowns.course && (
                        <div className="dropdown-menu show">
                            <Link to="/AdminAddCourse" className="dropdown-item">Update</Link>
                            <Link to="/AdminCourse" className="dropdown-item">Consulter</Link>
                        </div>
                    )}

                    <Link to="/AdminNotes" className="nav-item">
                        Notes
                    </Link>

                    {/* Menu Evaluation avec dropdown */}
                    <button className="nav-link dropdown-toggle" onClick={() => toggleDropdown('evaluation')}>
                        Evaluation
                    </button>
                    {dropdowns.evaluation && (
                        <div className="dropdown-menu show">
                            <Link to="/AdminAddEvaluation" className="dropdown-item">Update</Link>
                            <Link to="/AdminEvaluation" className="dropdown-item">Consulter</Link>
                        </div>
                    )}

                    <Link to="/message" className="nav-item">
                        Message
                    </Link>

                    {/* Menu Absence avec dropdown */}
                    <button className="nav-link dropdown-toggle" onClick={() => toggleDropdown('absence')}>
                        Absence
                    </button>
                    {dropdowns.absence && (
                        <div className="dropdown-menu show">
                            <Link to="/AdminAddAbssence" className="dropdown-item">Update</Link>
                            <Link to="/AdminAbssence" className="dropdown-item">Consulter</Link>
                        </div>
                    )}
                    <button className="nav-link dropdown-toggle" onClick={() => toggleDropdown('manage')} style={{ backgroundColor: 'white', color: '#7AB2B2' }}>
                        Manage
                    </button>
                    {dropdowns.manage && (
                        <div className="dropdown-menu show">
                            <Link to="/AdminManagesST" className="dropdown-item active" style={{ backgroundColor: 'white', color: '#7AB2B2' }}>Stagiaire</Link>
                            <Link to="/AdminManagesFR" className="dropdown-item">Formateur</Link>
                        </div>
                    )}
                </nav>

                <button className="logout-button">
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
              Manages Stagaires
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
                            <button onClick={handleListST} className="btn-list">List of Stagaires</button>
                        </div>
                    </div>

                    <div className="filters-section">
                        <div className="col-md-4 mb-3">
                            <select className="filter-select form-select">
                                <option>filières</option>
                                <option>Informatique</option>
                                <option>Génie Civil</option>
                                <option>Électronique</option>
                            </select>
                        </div>
                        <div className="col-md-4 mb-3">
                            <select className="filter-select form-select">
                                <option>groupes</option>
                                <option>Groupe A</option>
                                <option>Groupe B</option>
                                <option>Groupe C</option>
                            </select>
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