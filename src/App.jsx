import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Icons
import { 
  LayoutDashboard, 
  BookOpen, 
  CheckSquare, 
  Calendar, 
  Sparkles 
} from 'lucide-react';

// Pages
import Dashboard from './pages/Dashboard';
import Subjects from './pages/Subjects';
import Tasks from './pages/Tasks';
import Revision from './pages/Revision';
import AITools from './pages/AITools';

const Sidebar = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/subjects', label: 'Subjects', icon: BookOpen },
    { path: '/tasks', label: 'Tasks', icon: CheckSquare },
    { path: '/revision', label: 'Revision', icon: Calendar },
    { path: '/ai-tools', label: 'AI Tools', icon: Sparkles },
  ];

  return (
    <aside className="glass" style={{ width: '280px', height: '100vh', padding: '2rem 1rem', position: 'sticky', top: 0 }}>
      <div style={{ padding: '0 1rem', marginBottom: '3rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800 }}>StudyCompanion</h1>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>AI-Powered Learning</p>
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`btn ${isActive ? 'btn-primary' : 'btn-ghost'}`}
              style={{ 
                justifyContent: 'flex-start', 
                width: '100%',
                background: isActive ? 'var(--primary)' : 'transparent',
                color: isActive ? 'white' : 'var(--text-secondary)'
              }}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

function App() {
  return (
    <StudyProvider>
      <Router>
        <div className="app-wrapper">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/subjects" element={<Subjects />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/revision" element={<Revision />} />
              <Route path="/ai-tools" element={<AITools />} />
            </Routes>
          </main>
        </div>
        <ToastContainer position="bottom-right" theme="dark" />
      </Router>
    </StudyProvider>
  );
}

export default App;
