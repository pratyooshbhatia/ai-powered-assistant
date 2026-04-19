import React, { useState } from 'react';
import { generateStudyContent } from '../services/aiService';
import { useSubjects } from '../hooks/studyHooks';
import { Sparkles, FileText, HelpCircle, Layout, Key, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';

export default function AITools() {
  const { topics } = useSubjects();
  
  const [apiKey, setApiKey] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [activeMode, setActiveMode] = useState('summary'); // summary, questions, flashcards

  const handleGenerate = async () => {
    if (!selectedTopic) {
      toast.warning('Please select a topic first.');
      return;
    }

    setLoading(true);
    try {
      const data = await generateStudyContent(activeMode, selectedTopic, apiKey);
      setResult(data);
      toast.success(`${activeMode.charAt(0).toUpperCase() + activeMode.slice(1)} generated!`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderResult = () => {
    if (!result) return null;

    if (activeMode === 'summary') {
      return (
        <div className="fade-in glass card" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={20} color="var(--primary)" /> Summary for {selectedTopic}
          </h3>
          <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>{result}</p>
        </div>
      );
    }

    if (activeMode === 'questions') {
      const questions = Array.isArray(result) ? result : [result];
      return (
        <div className="fade-in glass card" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <HelpCircle size={20} color="var(--secondary)" /> Practice Questions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {questions.map((q, i) => (
              <div key={i} style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>
                {q}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeMode === 'flashcards') {
      const flashcards = Array.isArray(result) ? result : [];
      return (
        <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
          {flashcards.map((card, i) => (
            <div key={i} className="glass card glass-hover" style={{ minHeight: '180px', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>FLASHCARD {i+1}</div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{card.front}</div>
              <hr style={{ margin: '1rem auto', width: '50px', borderColor: 'var(--border)' }} />
              <div style={{ color: 'var(--text-secondary)' }}>{card.back}</div>
            </div>
          ))}
        </div>
      );
    }
  };

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Sparkles className="gradient-text" /> AI Study Assistant
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Generate study aids powered by GPT-3.5</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2rem' }}>
        <div className="glass card" style={{ height: 'fit-content' }}>
          <div className="input-group">
            <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Key size={14} /> OpenAI API Key (Optional)
            </label>
            <input 
              type="password" 
              className="input" 
              placeholder="sk-..." 
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
            />
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Leave blank to use **Mock AI** mode for testing.
            </p>
          </div>

          <div className="input-group">
            <label className="label">Select Topic</label>
            <select className="select" value={selectedTopic} onChange={e => setSelectedTopic(e.target.value)}>
              <option value="">Choose a topic...</option>
              {topics.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem' }}>
            <button 
              className={`btn ${activeMode === 'summary' ? 'btn-primary' : 'btn-outline'}`} 
              onClick={() => setActiveMode('summary')}
              style={{ justifyContent: 'flex-start' }}
            >
              <FileText size={18} /> Topic Summary
            </button>
            <button 
              className={`btn ${activeMode === 'questions' ? 'btn-primary' : 'btn-outline'}`} 
              onClick={() => setActiveMode('questions')}
              style={{ justifyContent: 'flex-start' }}
            >
              <HelpCircle size={18} /> Practice Questions
            </button>
            <button 
              className={`btn ${activeMode === 'flashcards' ? 'btn-primary' : 'btn-outline'}`} 
              onClick={() => setActiveMode('flashcards')}
              style={{ justifyContent: 'flex-start' }}
            >
              <Layout size={18} /> Flashcards
            </button>
          </div>

          <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '2rem' }} 
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? <Loader2 className="loader" /> : <><Sparkles size={18} /> Generate Content</>}
          </button>
        </div>

        <div style={{ flex: 1 }}>
          {!result && !loading && (
            <div className="glass card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', textAlign: 'center', padding: '4rem' }}>
              <Sparkles size={48} style={{ marginBottom: '1.5rem', opacity: 0.3 }} />
              <h3>Ready to assist your learning</h3>
              <p style={{ maxWidth: '400px', marginTop: '1rem' }}>Select a topic and tool on the left to generate AI-powered study materials.</p>
            </div>
          )}

          {loading && (
            <div className="glass card" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '4rem' }}>
              <Loader2 className="loader" style={{ width: '48px', height: '48px', color: 'var(--primary)', marginBottom: '1.5rem' }} />
              <h3>AI is processing...</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Crafting high-quality study material just for you.</p>
            </div>
          )}

          {renderResult()}
        </div>
      </div>
    </div>
  );
}
