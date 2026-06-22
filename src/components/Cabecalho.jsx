import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export default function Cabecalho() {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="cabecalho">
      <h1>TADS Store</h1>
      <nav style={{ marginTop: '1rem', display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
        <Link to="/minha-conta" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Minha Conta</Link>
        {isAuthenticated ? (
          <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#ff7675', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}>Sair</button>
        ) : (
          <Link to="/login" style={{ color: '#55efc4', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
        )}
      </nav>
    </header>
  );
}