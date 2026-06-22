import Cabecalho from './Cabecalho';
import Rodape from './Rodape';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <Cabecalho />
      {/* Aqui dentro vai o conteúdo dinâmico (a Vitrine, no momento) */}
      {children}
      <Rodape />
    </div>
  );
}