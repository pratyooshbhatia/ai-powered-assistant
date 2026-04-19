import React, { useState } from 'react';
import { useTasks, useSubjects } from '../hooks/studyHooks';
import { Plus, Search, Filter, Calendar as CalendarIcon, Trash2, CheckCircle2, Clock } from 'lucide-react';
import { format, isPast, parseISO } from 'date-fns';
import { toast } from 'react-toastify';

export default function Tasks() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const { subjects, topics } = useSubjects();
  
  const [activeTab, setActiveTab] = useState('All Tasks');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('deadline');
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTask, setNewTask] = useState({ 
    title: '', 
    subjectId: '', 
    topicId: '', 
    deadline: format(new Date(), 'yyyy-MM-dd'), 
    priority: 'Medium' 
  });

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.title || !newTask.subjectId) return;
    
    const subject = subjects.find(s => s.id === newTask.subjectId)?.name;
    const topic = topics.find(t => t.id === newTask.topicId)?.name;
    
    addTask({ ...newTask, subject, topic });
    setShowAddModal(false);
    setNewTask({ title: '', subjectId: '', topicId: '', deadline: format(new Date(), 'yyyy-MM-dd'), priority: 'Medium' });
    toast.success('Task created successfully');
  };

  const filteredTasks = tasks.filter(task => {
    // Tab Filter
    if (activeTab === 'Pending' && task.status !== 'Pending') return false;
    if (activeTab === 'Completed' && task.status !== 'Completed') return false;
    if (activeTab === 'Overdue' && (task.status === 'Completed' || !isPast(parseISO(task.deadline)))) return false;
    
    // Search Filter
    if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    
    return true;
  }).sort((a, b) => {
    if (sortBy === 'deadline') return new Date(a.deadline) - new Date(b.deadline);
    if (sortBy === 'priority') {
      const p = { High: 3, Medium: 2, Low: 1 };
      return p[b.priority] - p[a.priority];
    }
    return 0;
  });

  const tabs = ['All Tasks', 'Pending', 'Completed', 'Overdue'];

  return (
    <div className="fade-in">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Study Tasks</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your daily study goals</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={20} /> New Task
        </button>
      </header>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div className="glass card" style={{ flex: 1, padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Search size={18} color="var(--text-muted)" />
          <input 
            className="input" 
            style={{ border: 'none', background: 'transparent', padding: '0.5rem' }} 
            placeholder="Search tasks..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="glass card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 1rem' }}>
          <Filter size={18} color="var(--text-muted)" />
          <select className="select" style={{ border: 'none', background: 'transparent' }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="deadline">Sort by Date</option>
            <option value="priority">Sort by Priority</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {tabs.map(tab => (
          <div key={tab} className={`tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
            {tab}
          </div>
        ))}
      </div>

      {/* Task List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredTasks.map(task => {
          const isTaskOverdue = task.status !== 'Completed' && isPast(parseISO(task.deadline));
          return (
            <div key={task.id} className="glass card glass-hover" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <button 
                onClick={() => updateTask(task.id, { status: task.status === 'Completed' ? 'Pending' : 'Completed' })}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: task.status === 'Completed' ? 'var(--primary)' : 'var(--text-muted)' }}
              >
                <CheckCircle2 size={24} />
              </button>
              
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '1.1rem', textDecoration: task.status === 'Completed' ? 'line-through' : 'none', color: task.status === 'Completed' ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                  {task.title}
                </h4>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <CalendarIcon size={14} /> {format(parseISO(task.deadline), 'MMM dd, yyyy')}
                    {isTaskOverdue && <span style={{ color: 'var(--accent)', marginLeft: '8px', fontWeight: 700 }}>OVERDUE</span>}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>•</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{task.subject}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>•</span>
                  <span className={`badge badge-${task.priority.toLowerCase()}`}>{task.priority}</span>
                </div>
              </div>

              <button className="btn btn-ghost" style={{ color: 'var(--accent)' }} onClick={() => deleteTask(task.id)}>
                <Trash2 size={18} />
              </button>
            </div>
          );
        })}

        {filteredTasks.length === 0 && (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <Clock size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }} />
            <p style={{ color: 'var(--text-muted)' }}>No tasks found in this category.</p>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="glass" style={{ position: 'fixed', inset: 0, zindex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="card glass" style={{ maxWidth: '500px', width: '100%', border: '1px solid var(--border)' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Create Study Task</h2>
            <form onSubmit={handleAddTask}>
              <div className="input-group">
                <label className="label">Task Title</label>
                <input className="input" required value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} placeholder="e.g. Solve 10 Calculus problems" />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label className="label">Subject</label>
                  <select className="select" required value={newTask.subjectId} onChange={e => setNewTask({...newTask, subjectId: e.target.value, topicId: ''})}>
                    <option value="">Select Subject</option>
                    {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div className="input-group">
                  <label className="label">Topic</label>
                  <select className="select" value={newTask.topicId} onChange={e => setNewTask({...newTask, topicId: e.target.value})}>
                    <option value="">Select Topic</option>
                    {topics.filter(t => t.subjectId === newTask.subjectId).map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label className="label">Deadline</label>
                  <input type="date" className="input" value={newTask.deadline} onChange={e => setNewTask({...newTask, deadline: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="label">Priority</label>
                  <select className="select" value={newTask.priority} onChange={e => setNewTask({...newTask, priority: e.target.value})}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Add Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
