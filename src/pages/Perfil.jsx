import { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import './Form.css';

import { API } from '../config';

export default function Perfil() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: ''
  });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API}/users/${user.id}`, form);
      alert('Perfil atualizado! Faça login novamente.');
      logout();
      navigate('/login');
    } catch (err) {
      alert('Erro ao atualizar: ' + err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Excluir sua conta? Isso não tem volta.')) return;
    try {
      await axios.delete(`${API}/users/${user.id}`);
      logout();
      alert('Conta excluída.');
      navigate('/');
    } catch (err) {
      alert('Erro ao excluir: ' + err.message);
    }
  };

  return (
    <div className="form-page">
      <h2>👤 Meu Perfil</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="name"
          placeholder="Seu nome"
          value={form.name}
          onChange={handleChange}
          required
        />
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
          placeholder="Nova senha"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit" className="submit-btn">Salvar Alterações</button>
      </form>
      <button className="save-btn" onClick={handleDelete} style={{ marginTop: '12px' }}>Excluir minha conta</button>
    </div>
  );
}