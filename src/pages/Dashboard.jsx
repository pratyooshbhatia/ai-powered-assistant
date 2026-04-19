import React from 'react';
import { useProgress, useTasks, useSubjects } from '../hooks/studyHooks';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { CheckCircle2, Clock, AlertCircle, BookOpen } from 'lucide-react';

export default function Dashboard() {
  const { getCompletionStats, getSubjectProgress } = useProgress();
  const { tasks } = useTasks();
  const { subjects } = useSubjects();
  
  const stats = getCompletionStats();
  
  const barData = subjects.map(s => ({
    name: s.name,
    progress: getSubjectProgress(s.id),
    color: s.color
  }));

  const pieData = [
    { name: 'Completed', value: stats.completedTasks, fill: '#10b981' },
    { name: 'Pending', value: stats.pendingTasks, fill: '#f59e0b' },
  ];

  const COLORS = ['#8b5cf6', '#06b6d4', '#f43f5e', '#10b981', '#f59e0b'];

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Welcome back! 👋</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Here's how your study progress looks today.</p>
      </header>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass card stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label">Overall Progress</span>
            <CheckCircle2 size={20} color="var(--primary)" />
          </div>
          <span className="stat-value">{stats.percentage}%</span>
          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', marginTop: '4px' }}>
            <div style={{ width: `${stats.percentage}%`, height: '100%', background: 'var(--primary)', borderRadius: '4px' }}></div>
          </div>
        </div>

        <div className="glass card stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label">Completed Tasks</span>
            <CheckCircle2 size={20} color="#10b981" />
          </div>
          <span className="stat-value">{stats.completedTasks}</span>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Way to go!</p>
        </div>

        <div className="glass card stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label">Pending Tasks</span>
            <Clock size={20} color="#f59e0b" />
          </div>
          <span className="stat-value">{stats.pendingTasks}</span>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Focus on these next.</p>
        </div>

        <div className="glass card stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label">Active Subjects</span>
            <BookOpen size={20} color="var(--secondary)" />
          </div>
          <span className="stat-value">{subjects.length}</span>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Across multiple fields.</p>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
        <div className="glass card" style={{ minHeight: '400px' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Progress by Subject (%)</h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Bar dataKey="progress" radius={[6, 6, 0, 0]} barSize={40}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass card" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Task Distribution</h3>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)', borderRadius: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
            {pieData.map(d => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: d.fill }}></div>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{d.name}: {d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="glass card">
        <h3 style={{ marginBottom: '1.5rem' }}>Recent Study Tasks</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {tasks.slice(0, 5).map(task => (
            <div key={task.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <span style={{ fontWeight: 600 }}>{task.title}</span>
                <span style={{ marginLeft: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{task.subject}</span>
              </div>
              <span className={`badge badge-${task.priority.toLowerCase()}`}>{task.priority}</span>
            </div>
          ))}
          {tasks.length === 0 && <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No recent activity.</p>}
        </div>
      </div>
    </div>
  );
}
