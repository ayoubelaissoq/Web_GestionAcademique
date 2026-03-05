import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faBook, faStickyNote, faClipboardCheck, faEnvelope, faUserClock, faPowerOff } from '@fortawesome/free-solid-svg-icons';

const CalendarPage = () => {
  // Generate calendar days for April 2025
  const generateCalendarDays = () => {
    const days = [];
    const daysInMonth = 30; // April has 30 days
    
    const weekDays = ['MON', 'TUE', 'WED', 'THUR', 'FRI', 'SAT', 'SUN'];
    
    // Create header row with weekdays
    const headerRow = (
      <div className="row border-bottom" key="header">
        {weekDays.map((day, index) => (
          <div className="col border-start p-2 text-center" key={`header-${index}`}>
            {day}
          </div>
        ))}
      </div>
    );
    days.push(headerRow);
    
    // Create calendar rows
    let currentRow = [];
    for (let i = 1; i <= daysInMonth; i++) {
      currentRow.push(
        <div className="col border-start p-0" key={`day-${i}`}>
          <div className="p-1 border-bottom">{i}</div>
          <div className="p-2" style={{ height: "80px" }}></div>
        </div>
      );
      
      if (currentRow.length === 7 || i === daysInMonth) {
        // Fill remaining cells if needed
        while (currentRow.length < 7) {
          currentRow.push(<div className="col border-start p-2" key={`empty-${currentRow.length}`}></div>);
        }
        
        days.push(
          <div className="row border-bottom" key={`row-${Math.ceil(i/7)}`}>
            {currentRow}
          </div>
        );
        currentRow = [];
      }
    }
    
    return days;
  };

  return (
    <div className="container-fluid p-0">
      <div className="row g-0">
        {/* Sidebar */}
        <div className="col-2 text-white" style={{ backgroundColor: '#121C40', minHeight: '100vh' }}>
          <div className="p-3 text-center">
            <img src="/api/placeholder/100/50" alt="Logo" className="img-fluid mb-4" />
            
            <div className="list-group mt-4">
              <a href="#" className="list-group-item list-group-item-action border-0 mb-1" style={{ backgroundColor: '#FFD54F' }}>
                <FontAwesomeIcon icon={faHome} className="me-2" /> Home
              </a>
              
              <a href="#" className="list-group-item list-group-item-action border-0 text-white mb-1" style={{ backgroundColor: 'transparent' }}>
                <FontAwesomeIcon icon={faBook} className="me-2" /> Course
                <span className="float-end">&#9662;</span>
              </a>
              
              <a href="#" className="list-group-item list-group-item-action border-0 text-white mb-1" style={{ backgroundColor: 'transparent' }}>
                <FontAwesomeIcon icon={faStickyNote} className="me-2" /> Notes
              </a>
              
              <a href="#" className="list-group-item list-group-item-action border-0 text-white mb-1" style={{ backgroundColor: 'transparent' }}>
                <FontAwesomeIcon icon={faClipboardCheck} className="me-2" /> Evaluation
                <span className="float-end">&#9662;</span>
              </a>
              
              <a href="#" className="list-group-item list-group-item-action border-0 text-white mb-1" style={{ backgroundColor: 'transparent' }}>
                <FontAwesomeIcon icon={faEnvelope} className="me-2" /> Message
              </a>
              
              <a href="#" className="list-group-item list-group-item-action border-0 text-white mb-1" style={{ backgroundColor: 'transparent' }}>
                <FontAwesomeIcon icon={faUserClock} className="me-2" /> Absence
                <span className="float-end">&#9662;</span>
              </a>
            </div>
            
            <div className="mt-3 ms-4 text-start">
              <div className="mb-1">
                <a href="#" className="text-white text-decoration-none">Saisir</a>
              </div>
              <div>
                <a href="#" className="text-white text-decoration-none">Consulter</a>
              </div>
            </div>
            
            <div className="mt-5">
              <button className="btn btn-danger w-100">
                <FontAwesomeIcon icon={faPowerOff} className="me-2" /> Log Out
              </button>
            </div>
            
            <div className="mt-4">
              <div className="d-flex justify-content-center">
                <div className="rounded-circle me-1" style={{ backgroundColor: '#FFC107', width: '20px', height: '20px' }}></div>
                <div className="rounded-circle me-1" style={{ backgroundColor: '#3F51B5', width: '20px', height: '20px' }}></div>
                <div className="rounded-circle me-1" style={{ backgroundColor: '#00BCD4', width: '20px', height: '20px' }}></div>
                <div className="rounded-circle" style={{ backgroundColor: '#F44336', width: '20px', height: '20px' }}></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="col-10" style={{ backgroundColor: '#E3EBF5' }}>
          <div className="p-4">
            <div className="d-flex justify-content-between align-items-center">
              <h2>Welcome Full Name</h2>
              <div className="text-center">
                <div className="rounded-circle mb-2 mx-auto" style={{ backgroundColor: '#FFC107', width: '50px', height: '50px', overflow: 'hidden' }}>
                  <img src="/api/placeholder/50/50" alt="User profile" className="img-fluid" />
                </div>
                <span>Formateur</span>
              </div>
            </div>
            
            <div className="mt-4">
              <h5>Formateur de :</h5>
            </div>
            
            <div className="mt-5">
              <h3 className="text-center mb-4">Emploi du temps</h3>
              <div className="mb-2">Avril, 2025</div>
              
              <div className="calendar bg-white border">
                {generateCalendarDays()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;