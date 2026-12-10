import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthProvider } from './context/AuthContext';
import AuthContext from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import CadastrarCurso from './pages/CadastrarCurso';
import CadastrarUsuario from './pages/CadastrarUsuario';
import Salvos from './pages/Salvos';
import CursoDetalhe from './pages/CursoDetalhe';
import Perfil from './pages/Perfil';
import './App.css';

function ProtectedRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) return <div className="loading">Carregando...</div>;
  if (!user) return <Navigate to="/login" replace />;
  
  return children;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/curso/:id" element={<CursoDetalhe />} />
              <Route path="/login" element={<Login />} />
              <Route path="/cadastrar-usuario" element={<CadastrarUsuario />} />
              
              {/* Rotas protegidas (precisa estar logado) */}
              <Route path="/cadastrar-curso" element={
                <ProtectedRoute>
                  <CadastrarCurso />
                </ProtectedRoute>
              } />
              <Route path="/editar-curso/:id" element={
                <ProtectedRoute>
                  <CadastrarCurso />
                </ProtectedRoute>
              } />
              <Route path="/salvos" element={
                <ProtectedRoute>
                  <Salvos />
                </ProtectedRoute>
              } />
              <Route path="/perfil" element={
                <ProtectedRoute>
                  <Perfil />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;