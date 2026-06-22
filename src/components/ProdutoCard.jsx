import { Link } from 'react-router-dom';

export default function ProdutoCard({ produto }) {
  const precoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(produto.price);

  return (
    <div className="produto-card">
      <img src={produto.thumbnail} alt={produto.title} />
      <h3>{produto.title}</h3>
      <p>{precoFormatado}</p>
      
      {/* Etapa 3: Mudando de botão com alert para Link de navegação interna */}
      <Link to={`/produto/${produto.id}`} className="botao" style={{ textDecoration: 'none', display: 'block', textAlign: 'center', lineHeight: '2rem' }}>
        Ver Detalhes
      </Link>
    </div>
  );
}