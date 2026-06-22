import { createContext, useState, useEffect } from 'react';

// Cria o contexto
export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Verifica se já existe uma sessão salva ao carregar a página
  useEffect(() => {
    const session = localStorage.getItem('usuarioLogado');
    if (session === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Função de login (usando os dados de teste exigidos no README)
  const login = (usuario, senha) => {
    if (usuario === 'aluno' && senha === '1234') {
      localStorage.setItem('usuarioLogado', 'true');
      setIsAuthenticated(true);
      return true; // Sucesso
    }
    return false; // Falha
  };

  // Função de logout
  const logout = () => {
    localStorage.removeItem('usuarioLogado');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}