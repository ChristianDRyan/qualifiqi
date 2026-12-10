import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import './Form.css';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const resultado = await login(form.email, form.password);
    if (resultado === true) {
      alert('Login realizado com sucesso!');
      navigate('/');
    } else if (resultado === 'senha-errada') {
      setError('Email ou senha incorretos');
    } else {
      setError('Erro de servidor. Por favor, tente novamente.');
    }
  };

  return (
    <div className="form-page">
      <h2>Entrar no QualifiQI</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="email"
          name="email"
          placeholder="Seu email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Senha"
          value={form.password}
          onChange={handleChange}
          required
        />
        {error && <p className="error">{error}</p>}
        <button type="submit" className="submit-btn">Entrar</button>
      </form>
      <p className="form-footer">
        Não tem conta? <a href="/cadastrar-usuario">Cadastre-se aqui</a>
      </p>
    </div>
  );
}