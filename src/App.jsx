import React, { useState } from 'react';

export default function FTPHiringApp() {
  const [user, setUser] = useState(null);

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: 'white', borderRadius: '12px', padding: '40px', maxWidth: '400px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
          <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>FTP Hiring</h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button onClick={() => setUser('candidate')} style={{ padding: '12px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>
              👤 Candidate
            </button>
            <button onClick={() => setUser('hr')} style={{ padding: '12px', background: '#48bb78', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>
              👥 HR Staff
            </button>
            <button onClick={() => setUser('admin')} style={{ padding: '12px', background: '#f6ad55', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>
              📊 Analytics
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ background: 'white', borderRadius: '8px', padding: '20px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>FTP Hiring Platform</h1>
          <button onClick={() => setUser(null)} style={{ padding: '8px 16px', background: '#e53e3e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Logout
          </button>
        </div>

        {user === 'candidate' && <div style={{ background: 'white', borderRadius: '8px', padding: '20px' }}><h2>📋 Your Application</h2><p>Status: Registered</p></div>}
        {user === 'hr' && <div style={{ background: 'white', borderRadius: '8px', padding: '20px' }}><h2>👥 Candidates</h2><p>Total: 45</p></div>}
        {user === 'admin' && <div style={{ background: 'white', borderRadius: '8px', padding: '20px' }}><h2>📊 Analytics</h2><p>Selected: 28</p></div>}
      </div>
    </div>
  );
}