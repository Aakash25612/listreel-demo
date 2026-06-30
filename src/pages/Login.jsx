import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_PASSWORD } from '../data/mockData';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();

  const quickLogin = () => {
    login('alex@hostmail.com', DEMO_PASSWORD);
    navigate('/app');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login('alex@hostmail.com', password)) navigate('/app');
    else setError('Use demo123');
  };

  return (
    <div className="login-page">
      <div className="card login-card">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <Compass size={28} color="#0071e3" />
        </div>
        <h1>Host sign in</h1>
        <p className="sub">Manage your ListReel virtual tours</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Email</label>
            <input type="email" defaultValue="alex@hostmail.com" readOnly />
          </div>
          <div className="field">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="demo123" />
          </div>
          {error && <p style={{ color: '#ff3b30', fontSize: 13, marginBottom: 10 }}>{error}</p>}
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign in</button>
        </form>
        <button type="button" className="btn btn-secondary" style={{ width: '100%', marginTop: 12 }} onClick={quickLogin}>
          Quick login · demo123
        </button>
        <p style={{ textAlign: 'center', marginTop: 18, fontSize: 13 }}>
          <Link to="/">← Back</Link>
        </p>
      </div>
    </div>
  );
}
