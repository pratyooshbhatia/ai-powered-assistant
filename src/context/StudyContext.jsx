import React, { createContext, useContext, useState, useEffect } from 'react';

const StudyContext = createContext();

export const useStudy = () => {
  const context = useContext(StudyContext);
  if (!context) throw new Error('useStudy must be used within a StudyProvider');
  return context;
};

export const StudyProvider = ({ children }) => {
  // Persistence key
  const STORAGE_KEY = 'ai_study_companion_data';

  // Load initial data
  const loadInitialData = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : null;

    // Force seed if no data or no subjects
    if (!parsed || (parsed.subjects && parsed.subjects.length === 0)) {
      const dsaId = '1';
      const webId = '2';
      const mathId = '3';

      return {
        subjects: [
          { id: dsaId, name: 'Data Structures', description: 'Core algorithms and data organization', color: '#8b5cf6' },
          { id: webId, name: 'Web Development', description: 'Modern full-stack technologies', color: '#06b6d4' },
          { id: mathId, name: 'Mathematics', description: 'Advanced mathematical concepts', color: '#f43f5e' }
        ],
        topics: [
          { id: '101', subjectId: dsaId, name: 'Binary Trees', difficulty: 'Medium', status: 'Completed', notes: '' },
          { id: '102', subjectId: dsaId, name: 'Dynamic Programming', difficulty: 'Hard', status: 'In Progress', notes: '' },
          { id: '201', subjectId: webId, name: 'React Hooks', difficulty: 'Medium', status: 'Completed', notes: '' },
          { id: '202', subjectId: webId, name: 'Glassmorphism Design', difficulty: 'Easy', status: 'In Progress', notes: '' },
          { id: '301', subjectId: mathId, name: 'Linear Algebra', difficulty: 'Hard', status: 'Not Started', notes: '' }
        ],
        tasks: [
          { id: '1001', title: 'Solve 5 Tree Problems', subject: 'Data Structures', topic: 'Binary Trees', deadline: new Date().toISOString(), priority: 'High', status: 'Pending' },
          { id: '1002', title: 'Implement Dark Mode', subject: 'Web Development', topic: 'Glassmorphism Design', deadline: new Date().toISOString(), priority: 'Medium', status: 'Pending' }
        ],
        revisions: []
      };
    }
    
    return parsed;
  };

  const [data, setData] = useState(loadInitialData);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  // --- SUBJECTS ---
  const addSubject = (subject) => {
    setData(prev => ({
      ...prev,
      subjects: [...prev.subjects, { ...subject, id: Date.now().toString() }]
    }));
  };

  const deleteSubject = (id) => {
    setData(prev => ({
      ...prev,
      subjects: prev.subjects.filter(s => s.id !== id),
      topics: prev.topics.filter(t => t.subjectId !== id) // Cascade delete topics
    }));
  };

  // --- TOPICS ---
  const addTopic = (topic) => {
    setData(prev => ({
      ...prev,
      topics: [...prev.topics, { ...topic, id: Date.now().toString() }]
    }));
  };

  const updateTopic = (id, updates) => {
    setData(prev => ({
      ...prev,
      topics: prev.topics.map(t => t.id === id ? { ...t, ...updates } : t)
    }));
  };

  // --- TASKS ---
  const addTask = (task) => {
    setData(prev => ({
      ...prev,
      tasks: [...prev.tasks, { ...task, id: Date.now().toString(), status: 'Pending' }]
    }));
  };

  const updateTask = (id, updates) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === id ? { ...t, ...updates } : t)
    }));
  };

  const deleteTask = (id) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== id)
    }));
  };

  // --- REVISIONS ---
  const addRevision = (revision) => {
    setData(prev => ({
      ...prev,
      revisions: [...prev.revisions, { ...revision, id: Date.now().toString() }]
    }));
  };

  const value = {
    subjects: data.subjects,
    topics: data.topics,
    tasks: data.tasks,
    revisions: data.revisions,
    addSubject,
    deleteSubject,
    addTopic,
    updateTopic,
    addTask,
    updateTask,
    deleteTask,
    addRevision
  };

  return (
    <StudyContext.Provider value={value}>
      {children}
    </StudyContext.Provider>
  );
};
