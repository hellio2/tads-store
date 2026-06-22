import { Link } from 'react-router-dom';

export default function NaoEncontrado() {
  return (
    <main style={{ padding: '4rem', textAlign: 'center' }}>
      <h2 style={{ fontSize: '3rem', color: '#e74c3c' }}>404</h2>
      <p style={{ margin: '1rem 0 2rem', color: '#7f8c8d' }}>A página solicitada não existe.</p>
      <Link to="/" className="botao" style={{ textDecoration: 'none', padding: '0.5rem 1rem' }}>Voltar para a Página Inicial</Link>
    </main>
  );
}