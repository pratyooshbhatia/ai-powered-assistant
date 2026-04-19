import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { format, isSameDay, parseISO, addDays } from 'date-fns';
import { BookOpen, Calendar as CalendarIcon, Clock, Bell } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Revision() {
  const { topics, revisions, addRevision } = useStudy();
  const [date, setDate] = useState(new Date());
  const [showAddRevision, setShowAddRevision] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState('');

  const handleAddRevision = () => {
    if (!selectedTopicId) return;
    const topic = topics.find(t => t.id === selectedTopicId);
    
    // Default revision is 3 days after today (as per PRD example)
    const revisionDate = addDays(new Date(), 3).toISOString();
    
    addRevision({
      topicId: selectedTopicId,
      topicName: topic.name,
      date: revisionDate,
      status: 'Scheduled'
    });
    
    setShowAddRevision(false);
    setSelectedTopicId('');
    toast.success('Revision scheduled for 3 days from now!');
  };

  const activeRevisions = revisions.filter(rev => 
    isSameDay(parseISO(rev.date), date)
  );

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem' }}>Revision Planner</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Schedule and track your revision cycles</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
        {/* Calendar Side */}
        <div className="glass card" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CalendarIcon size={20} color="var(--primary)" /> Revision Calendar
          </h3>
          <div className="custom-calendar-wrapper">
            <Calendar 
              onChange={setDate} 
              value={date} 
              className="glass"
              tileContent={({ date, view }) => {
                if (view === 'month') {
                  const hasRevision = revisions.some(rev => isSameDay(parseISO(rev.date), date));
                  return hasRevision ? <div style={{ height: '4px', width: '4px', borderRadius: '50%', background: 'var(--primary)', margin: '4px auto' }}></div> : null;
                }
              }}
            />
          </div>
          
          <div style={{ marginTop: '2rem' }}>
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setShowAddRevision(true)}>
              <Clock size={18} /> Quick Schedule Revision
            </button>
          </div>
        </div>

        {/* Schedule List Side */}
        <div className="glass card">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={20} color="var(--secondary)" /> 
            {format(date, 'MMMM dd, yyyy')}
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {activeRevisions.map(rev => (
              <div key={rev.id} className="glass card glass-hover" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem' }}>
                <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.1)', color: 'var(--primary)' }}>
                  <BookOpen size={20} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 600 }}>{rev.topicName}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status: {rev.status}</p>
                </div>
              </div>
            ))}

            {activeRevisions.length === 0 && (
              <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>
                <p>No revisions scheduled for this day.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Add Modal */}
      {showAddRevision && (
        <div className="glass" style={{ position: 'fixed', inset: 0, zindex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="card glass" style={{ maxWidth: '500px', width: '100%', border: '1px solid var(--border)' }}>
            <h2 style={{ marginBottom: '1rem' }}>Schedule Revision</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Select a topic to schedule a revision session for 3 days from today.</p>
            
            <div className="input-group">
              <label className="label">Topic to Revise</label>
              <select className="select" value={selectedTopicId} onChange={e => setSelectedTopicId(e.target.value)}>
                <option value="">Select Topic</option>
                {topics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button type="button" className="btn btn-outline" onClick={() => setShowAddRevision(false)}>Cancel</button>
              <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={handleAddRevision}>Confirm Schedule</button>
            </div>
          </div>
        </div>
      )}

      {/* Calendar Overrides */}
      <style>{`
        .react-calendar {
          background: transparent !important;
          border: none !important;
          color: var(--text-primary) !important;
          width: 100% !important;
        }
        .react-calendar__navigation button {
          color: var(--text-primary) !important;
          font-weight: 700;
        }
        .react-calendar__tile {
          color: var(--text-secondary) !important;
          padding: 1rem 0.5rem !important;
        }
        .react-calendar__tile--now {
          background: rgba(255,255,255,0.05) !important;
          border-radius: var(--radius-sm);
        }
        .react-calendar__tile--active {
          background: var(--primary) !important;
          color: white !important;
          border-radius: var(--radius-sm);
        }
        .react-calendar__tile:hover {
          background: rgba(255,255,255,0.03) !important;
          border-radius: var(--radius-sm);
        }
        .react-calendar__month-view__weekdays__weekday {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
        }
      `}</style>
    </div>
  );
}
