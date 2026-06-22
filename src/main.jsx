import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './contexts/AuthContext'; // Importe o Provider
import './index.css'; // ou App.css, dependendo de onde colocou os estilos globais

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider> {/* <-- Adicione o Provider aqui */}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);