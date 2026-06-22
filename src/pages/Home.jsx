import { useState, useEffect } from 'react';
import ProdutoCard from '../components/ProdutoCard';

export default function Home() {
  // Estados da aplicação
  const [produtos, setProdutos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  
  // Estados de busca e filtro
  const [busca, setBusca] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('');

  // Busca os dados na API ao montar o componente
  useEffect(() => {
    const buscarDados = async () => {
      try {
        setCarregando(true); // Garante que a mensagem "Carregando..." apareça
        
        // Buscando os produtos da API [cite: 31]
        const resProdutos = await fetch('https://dummyjson.com/products?limit=100');
        if (!resProdutos.ok) throw new Error('Falha ao carregar os produtos.');
        const dadosProdutos = await resProdutos.json();
        setProdutos(dadosProdutos.products); // Atualiza o estado só com setProdutos [cite: 45]

        // Buscando as categorias para alimentar o <select>
        const resCategorias = await fetch('https://dummyjson.com/products/categories');
        if (!resCategorias.ok) throw new Error('Falha ao carregar categorias.');
        const dadosCategorias = await resCategorias.json();
        setCategorias(dadosCategorias);
        
      } catch (err) {
        setErro(err.message); // Define a mensagem de erro amigável [cite: 31, 56]
      } finally {
        setCarregando(false); // Desliga o "Carregando..." independente de sucesso ou erro [cite: 56]
      }
    };

    buscarDados();
  }, []); // [] obrigatório para evitar loop infinito 

  // Lógica de Filtro Local (Busca por texto + Select de Categoria) [cite: 59, 62]
  const produtosFiltrados = produtos.filter((produto) => {
    const bateBusca = produto.title.toLowerCase().includes(busca.toLowerCase());
    const bateCategoria = categoriaSelecionada === '' || produto.category === categoriaSelecionada;
    return bateBusca && bateCategoria;
  });

  // Tratamento Visual: Estado de Erro [cite: 41, 57]
  if (erro) {
    return (
      <main className="vitrine">
        <div style={{ color: '#e74c3c', textAlign: 'center', padding: '2rem' }}>
          <h2>Ops! Algo deu errado.</h2>
          <p>{erro}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="vitrine">
      <h2>Nossos Produtos</h2>

      {/* Controles de Busca e Filtro (Inputs controlados) [cite: 43, 44] */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
        <input
          type="text"
          placeholder="Buscar produto por nome..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', width: '100%', maxWidth: '300px' }}
        />
        
        <select
          value={categoriaSelecionada}
          onChange={(e) => setCategoriaSelecionada(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          <option value="">Todas as Categorias</option>
          {categorias.map((cat, index) => (
            /* A API DummyJSON atualizou e agora retorna objetos com {slug, name} nas categorias */
            <option key={index} value={cat.slug || cat}>
              {cat.name || cat}
            </option>
          ))}
        </select>
      </div>

      {/* Tratamento Visual: Estado de Carregando [cite: 41, 57] */}
      {carregando ? (
        <p style={{ textAlign: 'center', fontSize: '1.2rem', padding: '2rem' }}>Carregando produtos, aguarde...</p>
      ) : (
        <>
          {/* Validação de pesquisa vazia  */}
          {produtosFiltrados.length === 0 ? (
            <p style={{ textAlign: 'center' }}>Nenhum produto encontrado para "{busca}".</p>
          ) : (
            <div className="produtos-grid">
              {/* Note que o map agora acontece na lista FILTRADA [cite: 59, 95] */}
              {produtosFiltrados.map((produto) => (
                <ProdutoCard key={produto.id} produto={produto} />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
