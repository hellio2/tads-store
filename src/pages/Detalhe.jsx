import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function Detalhe() {
  const { id } = useParams(); // Resgata o :id digitado na URL
  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    setCarregando(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Produto não localizado.');
        return res.json();
      })
      .then((dados) => {
        setProduto(dados);
        setCarregando(false);
      })
      .catch((err) => {
        setErro(err.message);
        setCarregando(false);
      });
  }, [id]); // [id] obrigatório para atualizar caso mude de produto

  if (carregando) return <p style={{ textAlign: 'center', padding: '3rem' }}>Carregando detalhes do produto...</p>;
  if (erro) return <p style={{ textAlign: 'center', padding: '3rem', color: 'red' }}>Erro: {erro}</p>;

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/" style={{ color: '#3498db', fontWeight: 'bold', textDecoration: 'none' }}>&larr; Voltar para a loja</Link>
      <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem', flexWrap: 'wrap' }}>
        <img src={produto.thumbnail} alt={produto.title} style={{ maxWidth: '300px', borderRadius: '8px' }} />
        <div style={{ flex: 1 }}>
          <h2>{produto.title}</h2>
          <p style={{ margin: '1rem 0', color: '#27ae60', fontSize: '1.5rem', fontWeight: 'bold' }}>R$ {produto.price.toFixed(2)}</p>
          <p><strong>Descrição:</strong> {produto.description}</p>
          <p style={{ marginTop: '0.5rem' }}><strong>Categoria:</strong> {produto.category}</p>
        </div>
      </div>
    </main>
  );
}