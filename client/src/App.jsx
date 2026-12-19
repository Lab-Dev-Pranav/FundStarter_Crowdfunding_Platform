import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Hero from './components/HeroPage';
import AuthPage from './pages/AuthPage';
import CreateProject from './pages/CreateProject';
import ProjectList from './components/ProjectList';
import ProjectDetails from './components/ProjectDetails';
import ContributePage from './pages/ContributePage';
import EditProject from './pages/EditProject';
import AllUpdates from './pages/AllUpdates';
import Footer from './pages/Footer';
import './App.css'

function App() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) {
      try { const parsedUser = JSON.parse(userStr); setUser({ token, user: parsedUser }); window.user = parsedUser; }
      catch { setUser(null); window.user = undefined; localStorage.removeItem('token'); localStorage.removeItem('user'); }
    } else { window.user = undefined; }
  }, []);
  const handleLogin = (data) => { setUser(data); if (data && data.user) { localStorage.setItem('user', JSON.stringify(data.user)); window.user = data.user; } };
  const RequireAuth = ({ children }) => { if (!user) return <Navigate to="/" replace />; return children; };
  return (
    <Router>
      <div className="app">
        <header className="site-header"><nav className="navbar">
          <a className="brand" href="/"><span className="brand-mark">F</span>FundStarter</a>
          <div className="nav-group"><a className="nav-link" href="/">Home</a>{user && user.user.role === 'creator' && <a className="nav-link create-project-button" href="/create-project">Create Project</a>}</div>
          <div className="nav-actions">
            {!user && <a className="nav-link button-secondary" href="/auth">Login / Register</a>}
            {user && <div className="nav-user"><span className="nav-avatar">{user.user.name?.[0]?.toUpperCase() || 'U'}</span><span className="nav-user-copy"><span className="nav-user-name">{user.user.name}</span><span className="role-label">{user.user.role === 'creator' ? 'Creator' : 'Contributor'}</span></span><button className="logout-button" aria-label="Log out" title="Log out" onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); }}>↗</button></div>}
          </div>
        </nav></header>
        <main className="app-main"><Routes>
          <Route path="/" element={<><Hero /><ProjectList /></>} />
          <Route path="/create-project" element={<CreateProject />} />
          <Route path="/project/:id" element={<RequireAuth><ProjectDetails /></RequireAuth>} />
          <Route path="/project/:id/contribute" element={<RequireAuth><ContributePage /></RequireAuth>} />
          <Route path="/project/:id/edit" element={<EditProject />} />
          <Route path="/project/:id/updates" element={<RequireAuth><AllUpdates /></RequireAuth>} />
          <Route path="/auth" element={<AuthPage onLogin={handleLogin} />} />
        </Routes></main>
        <Footer />
      </div>
    </Router>
  );
}
export default App
