import React, { useState } from 'react';
import { useSubjects } from '../hooks/studyHooks';
import { Plus, Trash2, Book, ChevronRight, BookOpen } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Subjects() {
  const { subjects, addSubject, deleteSubject, topics, addTopic, updateTopic } = useSubjects();
  
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubject, setNewSubject] = useState({ name: '', description: '', color: '#8b5cf6' });
  
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [showAddTopic, setShowAddTopic] = useState(false);
  const [newTopic, setNewTopic] = useState({ name: '', difficulty: 'Medium', status: 'Not Started', notes: '' });

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!newSubject.name) return;
    addSubject(newSubject);
    setNewSubject({ name: '', description: '', color: '#8b5cf6' });
    setShowAddSubject(false);
    toast.success('Subject added successfully');
  };

  const handleAddTopic = (e) => {
    e.preventDefault();
    if (!newTopic.name || !selectedSubject) return;
    addTopic({ ...newTopic, subjectId: selectedSubject.id });
    setNewTopic({ name: '', difficulty: 'Medium', status: 'Not Started', notes: '' });
    setShowAddTopic(false);
    toast.success('Topic added successfully');
  };

  const subjectTopics = topics.filter(t => t.subjectId === selectedSubject?.id);

  return (
    <div className="fade-in">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Subjects & Topics</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Organize your study material by area</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddSubject(true)}>
          <Plus size={20} /> New Subject
        </button>
      </header>

      {/* Subject Modal */}
      {showAddSubject && (
        <div className="glass" style={{ position: 'fixed', inset: 0, zindex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="card glass" style={{ maxWidth: '500px', width: '100%', border: '1px solid var(--border)' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Add New Subject</h2>
            <form onSubmit={handleAddSubject}>
              <div className="input-group">
                <label className="label">Subject Name</label>
                <input 
                  className="input" 
                  value={newSubject.name} 
                  onChange={e => setNewSubject({...newSubject, name: e.target.value})}
                  placeholder="e.g. Computer Science"
                  required
                />
              </div>
              <div className="input-group">
                <label className="label">Description</label>
                <textarea 
                  className="textarea" 
                  value={newSubject.description} 
                  onChange={e => setNewSubject({...newSubject, description: e.target.value})}
                  placeholder="Brief overview..."
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowAddSubject(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Create Subject</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2rem' }}>
        {/* Subjects List */}
        <div className="glass card" style={{ height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Your Subjects</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {subjects.map(s => (
              <div 
                key={s.id} 
                onClick={() => setSelectedSubject(s)}
                className={`glass card glass-hover`} 
                style={{ 
                  cursor: 'pointer', 
                  padding: '1rem',
                  borderColor: selectedSubject?.id === s.id ? 'var(--primary)' : 'var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '4px', height: '24px', background: s.color, borderRadius: '4px' }}></div>
                  <span style={{ fontWeight: 600 }}>{s.name}</span>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); deleteSubject(s.id); }}
                  className="btn" style={{ padding: '4px', color: 'var(--accent)', background: 'transparent' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            {subjects.length === 0 && (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>No subjects yet.</p>
            )}
          </div>
        </div>

        {/* Topics View */}
        <div className="glass card">
          {selectedSubject ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.75rem' }}>{selectedSubject.name}</h2>
                  <p style={{ color: 'var(--text-secondary)' }}>{selectedSubject.description || 'No description provided.'}</p>
                </div>
                <button className="btn btn-outline" onClick={() => setShowAddTopic(true)}>
                  <Plus size={18} /> Add Topic
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {subjectTopics.map(t => (
                  <div key={t.id} className="glass card glass-hover" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ fontSize: '1.1rem' }}>{t.name}</h4>
                      <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                        <span className={`badge badge-${t.difficulty.toLowerCase()}`}>{t.difficulty}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          <span className="status-dot" style={{ background: t.status === 'Completed' ? '#10b981' : '#f59e0b' }}></span>
                          {t.status}
                        </span>
                      </div>
                    </div>
                    <select 
                      className="select" 
                      style={{ width: 'auto', padding: '0.4rem 0.8rem' }}
                      value={t.status}
                      onChange={(e) => updateTopic(t.id, { status: e.target.value })}
                    >
                      <option value="Not Started">Not Started</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="Needs Revision">Needs Revision</option>
                    </select>
                  </div>
                ))}
                {subjectTopics.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                    <BookOpen size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
                    <p style={{ color: 'var(--text-muted)' }}>No topics added to this subject yet.</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '8rem 0' }}>
              <Book size={64} style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', opacity: 0.5 }} />
              <h3 style={{ color: 'var(--text-secondary)' }}>Select a subject to view topics</h3>
            </div>
          )}
        </div>
      </div>

      {/* Topic Modal */}
      {showAddTopic && (
        <div className="glass" style={{ position: 'fixed', inset: 0, zindex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="card glass" style={{ maxWidth: '500px', width: '100%', border: '1px solid var(--border)' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Add New Topic to {selectedSubject.name}</h2>
            <form onSubmit={handleAddTopic}>
              <div className="input-group">
                <label className="label">Topic Name</label>
                <input 
                  className="input" 
                  value={newTopic.name} 
                  onChange={e => setNewTopic({...newTopic, name: e.target.value})}
                  placeholder="e.g. Quantum Mechanics"
                  required
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label className="label">Difficulty</label>
                  <select className="select" value={newTopic.difficulty} onChange={e => setNewTopic({...newTopic, difficulty: e.target.value})}>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                <div className="input-group">
                  <label className="label">Initial Status</label>
                  <select className="select" value={newTopic.status} onChange={e => setNewTopic({...newTopic, status: e.target.value})}>
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowAddTopic(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Create Topic</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
