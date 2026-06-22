import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

export default function Login() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const { login } = useContext(AuthContext); // Consome o contexto
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const sucesso = login(usuario, senha);
    if (sucesso) {
      navigate('/minha-conta');
    } else {
      alert('Credenciais inválidas! Use aluno / 1234.');
    }
  };

  return (
    <main style={{ padding: '3rem', maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <h2>Login - TADS Store</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
        <input type="text" placeholder="Usuário" value={usuario} onChange={(e) => setUsuario(e.target.value)} style={{ padding: '0.5rem' }} required />
        <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} style={{ padding: '0.5rem' }} required />
        <button type="submit" className="botao">Entrar</button>
      </form>
    </main>
  );
}