import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import './Form.css';

import { API } from '../config';

export default function CadastrarCurso() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const editando = !!id;
  const [form, setForm] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    thumbnail: '',
    address: '',
    city: '',
    state: '',
    online: false,
    link: ''
  });

  useEffect(() => {
    if (!editando) return;
    axios.get(`${API}/courses`)
      .then(res => {
        const achado = res.data.find(c => String(c.courseId) === id);
        if (!achado) { alert('Curso não encontrado'); navigate('/'); return; }
        setForm({
          title: achado.title || '',
          description: achado.description || '',
          startDate: achado.startDate || '',
          endDate: achado.endDate || '',
          thumbnail: achado.thumbnail || '',
          address: achado.address || '',
          city: achado.city || '',
          state: achado.state || '',
          online: achado.isOnline || false,
          link: achado.link || ''
        });
      })
      .catch(() => alert('Não consegui carregar o curso'));
  }, [id, editando, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dados = {
      title: form.title,
      description: form.description,
      startDate: form.startDate,
      endDate: form.endDate,
      thumbnail: form.thumbnail,
      link: form.online ? form.link : null,
      isOnline: form.online,
      address: form.online ? null : form.address,
      city: form.online ? null : form.city,
      state: form.online ? null : form.state,
      userId: user.id
    };

    try {
      if (editando) {
        await axios.put(`${API}/courses/${id}`, dados);
        alert('Curso atualizado com sucesso!');
      } else {
        await axios.post(`${API}/courses`, dados);
        alert('Curso cadastrado com sucesso!');
      }
      navigate('/');
    } catch (err) {
      alert('Erro ao salvar: ' + err.message);
    }
  };

  return (
    <div className="form-page">
      <h2>{editando ? '✏️ Editar Curso' : '📚 Cadastrar Novo Curso'}</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="title"
          placeholder="Título do curso"
          value={form.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Descrição do curso"
          value={form.description}
          onChange={handleChange}
          required
          rows="4"
        />
        <div className="form-row">
          <input
            type="text"
            name="startDate"
            placeholder="Data início (ex: 2026-12-15)"
            value={form.startDate}
            onChange={handleChange}
          />
          <input
            type="text"
            name="endDate"
            placeholder="Data fim (ex: 2026-12-30)"
            value={form.endDate}
            onChange={handleChange}
          />
        </div>
        <input
          type="text"
          name="thumbnail"
          placeholder="URL da imagem (thumbnail)"
          value={form.thumbnail}
          onChange={handleChange}
        />

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="online"
            checked={form.online}
            onChange={handleChange}
          />
          Curso é Online
        </label>

        {/* Endereço só aparece se o curso for presencial */}
        {!form.online && (
          <>
            <div className="form-row">
              <input
                type="text"
                name="city"
                placeholder="Cidade"
                value={form.city}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="state"
                placeholder="Estado (UF)"
                value={form.state}
                onChange={handleChange}
                required
              />
            </div>
            <input
              type="text"
              name="address"
              placeholder="Endereço"
              value={form.address}
              onChange={handleChange}
              required
            />
          </>
        )}

        {/* Link só aparece se o curso for online */}
        {form.online && (
          <input
            type="text"
            name="link"
            placeholder="Link do curso (YouTube, plataforma, etc.)"
            value={form.link}
            onChange={handleChange}
            required
          />
        )}

        <button type="submit" className="submit-btn">{editando ? 'Salvar Alterações' : 'Cadastrar Curso'}</button>
      </form>
    </div>
  );
}