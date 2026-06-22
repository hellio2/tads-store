import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Detalhe from './pages/Detalhe';
import Login from './pages/Login';
import MinhaConta from './pages/MinhaConta';
import NaoEncontrado from './pages/NaoEncontrado';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

export default function App() {
  return (
    <Layout>
      <Routes>
        {/* Etapa 3: Rotas Públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/produto/:id" element={<Detalhe />} />
        
        {/* Etapa 4: Autenticação */}
        <Route path="/login" element={<Login />} />
        <Route 
          path="/minha-conta" 
          element={
            <ProtectedRoute>
              <MinhaConta />
            </ProtectedRoute>
          } 
        />
        
        {/* Etapa 3: Página 404 (Sempre por último) */}
        <Route path="*" element={<NaoEncontrado />} />
      </Routes>
    </Layout>
  );
}