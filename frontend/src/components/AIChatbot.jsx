import React, { useState, useRef, useEffect } from 'react';
import { Bot, User, Send, Sparkles, RefreshCw, MessageSquare, Briefcase, DollarSign, HelpCircle } from 'lucide-react';
import { sendAIChat } from '../services/api';

export default function AIChatbot({ parsedResume, apiKey }) {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: `Hello ${parsedResume?.name || 'there'}! 👋 I am **CareerAI**, your personal AI Career Coach. 

I've analyzed your background in **${(parsedResume?.skills || []).slice(0, 4).join(', ') || 'Software Engineering'}**. 

Ask me anything about interview preparation, salary benchmarks, resume improvements, or job strategy!`
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend = null) => {
    const msgText = textToSend || inputMessage;
    if (!msgText.trim() || loading) return;

    const userMsg = { sender: 'user', text: msgText };
    const updatedHistory = [...messages, userMsg];
    
    setMessages(updatedHistory);
    if (!textToSend) setInputMessage('');
    setLoading(true);

    try {
      const res = await sendAIChat(parsedResume, updatedHistory, msgText, apiKey);
      setMessages([...updatedHistory, { sender: 'ai', text: res.reply }]);
    } catch (err) {
      setMessages([
        ...updatedHistory,
        { sender: 'ai', text: 'I ran into an issue connecting: ' + err.message }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '2rem auto', padding: '0 1rem' }}>
      
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <span className="badge badge-indigo" style={{ marginBottom: '0.5rem' }}>
          <Bot size={14} /> Interactive AI Career Assistant
        </span>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 800 }}>
          AI Career Coach & <span className="gradient-text">Interview Prep</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Get instant, tailored advice based on your parsed CV content and skills.
        </p>
      </div>

      {/* Main Chat Interface */}
      <div className="glass-card" style={{ height: '620px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* Chat Header */}
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(0,0,0,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', width: '38px', height: '38px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={20} color="#ffffff" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                CareerAI Coach <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></span>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                Context Active: {parsedResume?.name || 'Resume Profile'}
              </div>
            </div>
          </div>

          <button 
            onClick={() => setMessages([{ sender: 'ai', text: 'Chat reset. How else can I assist you today?' }])} 
            className="btn-secondary"
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
          >
            Clear History
          </button>
        </div>

        {/* Messages Body */}
        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {messages.map((msg, index) => (
            <div key={index} style={{ display: 'flex', gap: '0.75rem', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
              {msg.sender === 'ai' && (
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8', flexShrink: 0 }}>
                  <Bot size={16} />
                </div>
              )}

              <div style={{
                maxWidth: '75%',
                padding: '1rem 1.25rem',
                borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: msg.sender === 'user' 
                  ? 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' 
                  : 'rgba(255, 255, 255, 0.05)',
                border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                color: '#ffffff',
                fontSize: '0.95rem',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap'
              }}>
                {msg.text}
              </div>

              {msg.sender === 'user' && (
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', flexShrink: 0 }}>
                  <User size={16} />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8' }}>
                <Bot size={16} />
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem 1.25rem', borderRadius: '16px', color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <RefreshCw size={14} className="pulse-glow" style={{ animation: 'spin 1.5s linear infinite' }} />
                CareerAI is thinking...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggested Prompt Chips */}
        <div style={{ padding: '0.75rem 1.5rem', borderTop: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.15)', display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
          <button 
            className="btn-secondary" 
            style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem', whiteSpace: 'nowrap', borderRadius: '12px' }}
            onClick={() => handleSend('What technical interview questions will I be asked for my skill profile?')}
          >
            <HelpCircle size={13} color="#818cf8" /> Mock Technical Interview Qs
          </button>
          <button 
            className="btn-secondary" 
            style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem', whiteSpace: 'nowrap', borderRadius: '12px' }}
            onClick={() => handleSend('What target salary range should I expect for my years of experience?')}
          >
            <DollarSign size={13} color="#10b981" /> Salary Expectations
          </button>
          <button 
            className="btn-secondary" 
            style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem', whiteSpace: 'nowrap', borderRadius: '12px' }}
            onClick={() => handleSend('What 3 specific bullet point edits will boost my ATS score most?')}
          >
            <Briefcase size={13} color="#f59e0b" /> Key ATS Improvements
          </button>
        </div>

        {/* Chat Input Bar */}
        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.75rem', background: 'rgba(0,0,0,0.3)' }}>
          <input
            type="text"
            placeholder="Ask CareerAI a question about your resume, interview strategy, or skills..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            style={{
              flex: 1,
              padding: '0.85rem 1.2rem',
              borderRadius: '14px',
              border: '1px solid var(--border-color)',
              background: 'rgba(0, 0, 0, 0.4)',
              color: 'var(--text-main)',
              fontSize: '0.95rem',
              outline: 'none'
            }}
          />
          <button type="submit" className="btn-primary" disabled={loading || !inputMessage.trim()}>
            <Send size={18} />
          </button>
        </form>

      </div>

    </div>
  );
}
