import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Card, Button, Nav } from 'react-bootstrap';
import { House, Book, FileEarmark, BarChart, Envelope, Person, Power } from 'react-bootstrap-icons';

function App() {
  // Calendar data for April 2025
  const calendarEvents = [
    { date: 3, title: "Entrepreneuriat", subtitle: "Indépendant" },
    { date: 4, title: "Projet de synthèse", subtitle: "Individuel" },
    { date: 5, title: "Cloud Native", subtitle: "Projet de synthèse" },
    { date: 6, title: "Cloud Native", subtitle: "Architecture", extraInfo: "Boot-end" },
    { date: 9, title: "Quizz", subtitle: "Individuel" },
    { date: 11, title: "Quizz" },
    { date: 13, title: "Quizz" },
    { date: 17, title: "Quizz" },
    { date: 19, title: "Quizz", subtitle: "Individuel", extraInfo: "Test" },
    { date: 25, title: "Quizz", subtitle: "Individuel", extraInfo: "Test" },
    { date: 27, title: "Quizz", subtitle: "Individuel", extraInfo: "Test" },
    { date: 30, title: "Quizz" }
  ];
  
  // Generate calendar days for April 2025
  const generateCalendarDays = () => {
    const totalDays = 30; // April has 30 days
    const days = [];
    
    for (let i = 1; i <= totalDays; i++) {
      days.push(i);
    }
    
    return days;
  };
  
  // Get event for a specific day
  const getEventForDay = (day) => {
    return calendarEvents.find(event => event.date === day);
  };
  
  // Create calendar grid
  const renderCalendarGrid = () => {
    const days = generateCalendarDays();
    const rows = [];
    const daysOfWeek = ['MON', 'TUE', 'WED', 'THUR', 'FRI', 'SAT', 'SUN'];
    
    // Header row
    rows.push(
      <tr key="header">
        {daysOfWeek.map((day, index) => (
          <th key={index} className="text-center py-2">{day}</th>
        ))}
      </tr>
    );
    
    // Calendar rows
    for (let i = 0; i < days.length; i += 7) {
      const week = days.slice(i, i + 7);
      rows.push(
        <tr key={i} style={{ height: '80px' }}>
          {Array(7).fill(null).map((_, index) => {
            const day = i + index + 1;
            const event = getEventForDay(day);
            
            return (
              <td key={index} className="border p-1" style={{ width: '14.28%', verticalAlign: 'top' }}>
                {day <= days.length && (
                  <div>
                    <div className="small fw-bold">{day}</div>
                    {event && (
                      <div className="bg-light p-1 rounded small mt-1">
                        <div className="text-primary">{event.title}</div>
                        {event.subtitle && (
                          <div className="text-warning">{event.subtitle}</div>
                        )}
                        {event.extraInfo && (
                          <div className="text-danger">{event.extraInfo}</div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </td>
            );
          })}
        </tr>
      );
    }
    
    return rows;
  };

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div className="bg-dark text-white d-flex flex-column" style={{ width: '240px', height: '100vh', position: 'fixed' }}>
        <div className="p-4 text-center">
          <img src="/api/placeholder/80/80" alt="Logo" className="img-fluid" style={{ maxWidth: '80px' }} />
        </div>
        
        <Nav className="flex-column mt-4">
          <Nav.Link className="text-white py-3 bg-warning">
            <House className="me-2" size={20} /> Home
          </Nav.Link>
          <Nav.Link className="text-white py-3">
            <Book className="me-2" size={20} /> Course
          </Nav.Link>
          <Nav.Link className="text-white py-3">
            <FileEarmark className="me-2" size={20} /> Notes
          </Nav.Link>
          <Nav.Link className="text-white py-3">
            <BarChart className="me-2" size={20} /> Evaluation
          </Nav.Link>
          <Nav.Link className="text-white py-3">
            <Envelope className="me-2" size={20} /> Message
          </Nav.Link>
          <Nav.Link className="text-white py-3">
            <Person className="me-2" size={20} /> Abssence
          </Nav.Link>
        </Nav>
        
        <div className="mt-auto mb-4 px-2">
          <Button variant="danger" className="w-100 py-2">
            <Power className="me-2" size={18} /> Log Out
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-light" style={{ marginLeft: '240px', width: 'calc(100% - 240px)', minHeight: '100vh' }}>
        <Container fluid className="py-4">
          <Row className="align-items-start">
            <Col>
              <h2 className="fw-bold">Welcome Full Name</h2>
              <Row className="mt-4">
                <Col md={6}>
                  <h5>Filière : </h5>
                </Col>
                <Col md={6}>
                  <h5>Groupe : </h5>
                </Col>
              </Row>
            </Col>
            <Col xs="auto">
              <div className="d-flex align-items-center">
                <div className="text-end me-2">
                  <div className="fw-bold">Stagaire</div>
                </div>
                <img 
                  src="/api/placeholder/60/60" 
                  alt="User Profile" 
                  className="rounded-circle bg-warning"
                  style={{ width: "60px", height: "60px" }}
                />
              </div>
            </Col>
          </Row>

          <Card className="mt-4 border-0 shadow-sm">
            <Card.Body>
              <h4 className="text-center mb-4">Emploi du temps</h4>
              <div className="text-center mb-3">Avril, 2025</div>
              <table className="table table-bordered">
                <thead>
                  {renderCalendarGrid()[0]}
                </thead>
                <tbody>
                  {renderCalendarGrid().slice(1)}
                </tbody>
              </table>
            </Card.Body>
          </Card>
        </Container>
      </div>
    </div>
  );
}

export default App;