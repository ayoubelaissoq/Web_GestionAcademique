import React, { useState } from 'react';
import StagiaireNav from '../../Components/StagiaireNav';
import StagiaireHeader from '../../Components/StagiaireHeader';
import '../Stagaire/Style/Stagaire.css';

const StagiaireDashboard = () => {
  const [filter, setFilter] = useState('');
  const [group, setGroup] = useState('');

  const calendarData = [
    { day: 1, events: ['Premiere formation', 'Back end'] },
    { day: 2, events: ['Pojet de synthésis'] },
    { day: 3, events: ['Epreuve com', 'Communication'] },
    { day: 4, events: ['WS Francais', 'Back end'] },
    { day: 5, events: ['Telephonie', 'Front développeur'] },
    { day: 6, events: ['front forme', 'frontend formation', 'Back end'] },
    { day: 7, events: [] },
    { day: 8, events: [] },
    { day: 9, events: [] },
    { day: 10, events: [] },
    { day: 11, events: [] },
    { day: 12, events: [] },
    { day: 13, events: [] },
    { day: 14, events: [] },
    { day: 15, events: [] },
    { day: 16, events: ['Quotes'] },
    { day: 17, events: [] },
    { day: 18, events: ['Quotes'] },
    { day: 19, events: [] },
    { day: 20, events: ['Quote'] },
    { day: 21, events: [] },
    { day: 22, events: ['Quotes', 'Premiere', 'Back'] },
    { day: 23, events: ['Quotes'] },
    { day: 24, events: ['Quotes'] },
    { day: 25, events: ['Quotes', 'Premiere', 'Back'] },
    { day: 26, events: [] },
    { day: 27, events: ['Quotes', 'Premiere', 'Back'] },
    { day: 28, events: [] },
    { day: 29, events: [] },
    { day: 30, events: [] },
    { day: 31, events: ['Quotes'] },
  ];

  const dayHeaders = ['MON', 'TUE', 'WED', 'THUS', 'FRI', 'SAT', 'SUN'];

  return (
    <div className="dashboard-container">
      <StagiaireNav />
      
      <main className="main-content">
        <StagiaireHeader />

        <div className="filters">
          <div className="filter-group">
            <label>Filière :</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="">Tous les filières</option>
              <option value="informatique">Informatique</option>
              <option value="gestion">Gestion</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Groupe :</label>
            <select
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              className="filter-select"
            >
              <option value="">Tous les groupes</option>
              <option value="g1">Groupe 1</option>
              <option value="g2">Groupe 2</option>
            </select>
          </div>
        </div>

        <section className="calendar-section">
          <h2>Emploi du temps</h2>
          <div className="calendar-header">
            <h3>Avril, 2025</h3>
          </div>

          <div className="calendar">
            <div className="calendar-weekdays">
              {dayHeaders.map((day, index) => (
                <div key={index} className="calendar-day-header">{day}</div>
              ))}
            </div>

            <div className="calendar-grid">
              {calendarData.map((day, index) => (
                <div key={index} className="calendar-cell">
                  <div className="calendar-day">{day.day}</div>
                  {day.events.map((event, i) => (
                    <div key={i} className={`event ${i % 3 === 0 ? 'event-orange' : i % 3 === 1 ? 'event-blue' : 'event-red'}`}>
                      {event}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default StagiaireDashboard;